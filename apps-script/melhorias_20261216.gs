/* melhorias_20261216.gs — itens 2, 6 e 11 do diagnóstico de 11/12/2026.
 * Arquivo separado: não substitui nada; cada uso entra por um gancho de 1 linha
 * (ver apps-script/LEIA-ME.md). Aplicar e implantar só depois da auditoria. */

/* ---- Item 2: lista inteira não pode apagar linhas que o navegador não conhece ----
 * Gancho em gravarAbaSegura_ (gravacao_segura.gs), logo depois da trava de 50%:
 *   var remErr = segConferirRemocoes_(sheet, arr); if (remErr) return remErr;
 */
var SEG_MAX_REMOCOES_LISTA = 1;
function segConferirRemocoes_(sheet, arr) {
  var lastR = sheet.getLastRow(), lastC = sheet.getLastColumn();
  if (lastR < 2 || !lastC) return null;
  var headers = sheet.getRange(1, 1, 1, lastC).getValues()[0].map(String);
  var iId = headers.indexOf('id');
  if (iId === -1) return null;
  var enviados = {};
  arr.forEach(function (o) {
    if (o && o.id !== undefined && o.id !== null && o.id !== '') enviados[String(o.id)] = true;
  });
  var faltam = sheet.getRange(2, iId + 1, lastR - 1, 1).getValues()
    .map(function (r) { return String(r[0]); })
    .filter(function (id) { return id !== '' && !enviados[id]; });
  if (faltam.length > SEG_MAX_REMOCOES_LISTA) {
    return 'Gravação recusada por segurança: ' + faltam.length + ' linha(s) da planilha não estão no envio ' +
      '(cópia desatualizada no navegador). Recarregue o painel e refaça a alteração.';
  }
  return null;
}

/* ---- Item 6: sincronização do formulário só acrescenta as linhas novas ----
 * Em sincronizarFaunaPendentes_ (Código.gs), trocar
 *   writeSheet(nomeReg, registros)
 * por
 *   faunaAcrescentarLinhas_(nomeReg, registros.slice(-novos))
 * Antes: sheet.clear() + regravação das ~14,5 mil linhas a cada resposta.
 */
function faunaAcrescentarLinhas_(sheetName, novos) {
  if (!novos || !novos.length) return;
  var sheet = getSheet_(sheetName, true);
  var lastC = sheet.getLastColumn();
  var headers = (sheet.getLastRow() >= 1 && lastC) ? sheet.getRange(1, 1, 1, lastC).getValues()[0].map(String) : [];
  while (headers.length && headers[headers.length - 1] === '') headers.pop();
  var novasColunas = [];
  novos.forEach(function (o) {
    Object.keys(o).forEach(function (k) {
      if (headers.indexOf(k) === -1) { headers.push(k); novasColunas.push(k); }
    });
  });
  if (novasColunas.length) {
    sheet.getRange(1, headers.length - novasColunas.length + 1, 1, novasColunas.length)
      .setNumberFormat('@').setValues([novasColunas]);
  }
  var linhas = novos.map(function (o) {
    return headers.map(function (h) { return (o[h] !== undefined && o[h] !== null) ? o[h] : ''; });
  });
  var r = sheet.getLastRow() + 1;
  sheet.getRange(r, 1, linhas.length, headers.length).setNumberFormat('@').setValues(linhas);
}

/* ---- Item 11: excluir ou rebaixar usuário derruba as sessões abertas ----
 * Ganchos (Código.gs):
 *   handleLogin_: no objeto da sessão, acrescentar  iat: Date.now()
 *   getSession_: antes do return da sessão lida do cache:
 *       if (sessaoRevogada_(s)) return null;
 *   handleDeleteUser_ e handleUpdateUser_: depois de gravar a alteração:
 *       revogarSessoes_(email);
 */
function revogarSessoes_(email) {
  PropertiesService.getScriptProperties()
    .setProperty('SESSAO_MIN_' + String(email || '').trim().toLowerCase(), String(Date.now()));
}
function sessaoRevogada_(s) {
  if (!s || !s.email) return false;
  var t = PropertiesService.getScriptProperties()
    .getProperty('SESSAO_MIN_' + String(s.email).trim().toLowerCase());
  return !!t && Number(s.iat || 0) < Number(t);
}
