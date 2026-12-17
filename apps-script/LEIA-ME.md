# Backend (Apps Script) — mudanças preparadas para 16/12/2026

O projeto Apps Script fica vinculado à planilha e ainda não está versionado aqui.
Aplicado em 16/12/2026 como versão 72 (reverter = versão 71). O conteúdo de `melhorias_20261216.gs` foi colado no fim de `gravacao_segura.gs` no projeto, e não em um arquivo separado. Os ganchos abaixo estão marcados com o comentário `// 16/12/2026`.

1. Criar o arquivo `melhorias_20261216.gs` no projeto com o conteúdo desta pasta.
2. Ganchos de 1 linha (descritos nos comentários do arquivo):
   - `gravacao_segura.gs` → `gravarAbaSegura_`: `segConferirRemocoes_` logo após a trava de 50%.
   - `Código.gs` → `sincronizarFaunaPendentes_`: `writeSheet(nomeReg, registros)` vira `faunaAcrescentarLinhas_(nomeReg, registros.slice(-novos))`.
   - `Código.gs` → `handleLogin_` (`iat`), `getSession_` (`sessaoRevogada_`), `handleDeleteUser_` e `handleUpdateUser_` (`revogarSessoes_`).
3. Testar e implantar como nova versão. Reversão: voltar a implantação para a versão anterior.

Publicado em 14/12/2026: versão 71 (`getTabIdForKey_`: chaves `log-reconhecimento-*` pertencem à aba `reconhecimento`). Reversão: versão 70.
