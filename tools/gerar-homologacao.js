// Gera homologacao.html a partir do index.html (mesmo código, backend de teste).
// Uso: node tools/gerar-homologacao.js   (rodar sempre que o index.html mudar)
const fs = require('fs');
const PROD = 'AKfycbxLvpvrmDgtd2VZU4e0NTaIBwFTRMTIECRAHh8W-l31D4S1sPkP0bD8dNy5wASW41P0cA';
const HOMOLOG = 'AKfycbzClWQYx6BMOA2zvfZ4LxRybfg-Hn5AhbitRUIMdFlLqFqkGQ6ysgMBv_gXKV4dU6yZ';
let h = fs.readFileSync('index.html', 'utf8');
const trocas = [
  ['<title>Dashboard Operacional</title>', '<title>HOMOLOGACAO - Painel</title>'],
  ['<body>', '<body><div style="background:#b3261e;color:#fff;text-align:center;padding:6px;font-weight:700">HOMOLOGAÇÃO — dados de teste</div>'],
  [PROD, HOMOLOG],
  ["localStorage.getItem('apps-script-url') || DEFAULT_APPS_SCRIPT_URL", 'null || DEFAULT_APPS_SCRIPT_URL'],
  ["localStorage.getItem('session')", "localStorage.getItem('session-homolog')"],
  ["localStorage.setItem('session', raw)", "localStorage.setItem('session-homolog', raw)"],
  ["localStorage.removeItem('session')", "localStorage.removeItem('session-homolog')"],
];
for (const [de, para] of trocas) {
  if (!h.includes(de)) throw new Error('Trecho não encontrado no index.html: ' + de);
  h = h.split(de).join(para);
}
if (h.includes(PROD)) throw new Error('URL de produção sobrou na homologação');
fs.writeFileSync('homologacao.html', h);
console.log('homologacao.html gerado a partir do index.html');
