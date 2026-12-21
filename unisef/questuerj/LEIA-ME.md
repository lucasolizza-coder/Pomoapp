# QUESTUERJ (banco de questões discursivas da UERJ)

Projeto independente, guardado dentro da pasta da UNISEF só por organização. Ele não usa nenhum arquivo da UNISEF. Do Vinco, usa só o `firebase-config.js`, para o login Google.

## O que tem

| Arquivo | Para que serve |
|---|---|
| `index.html` | o app inteiro: 160 questões de Biologia e Química (2014 a 2020 e 2024), figuras, filtros, "já estudei", correção por checklist e rodada de estudos |

## Como abrir

- **Online:** `https://lucasolizza-coder.github.io/Pomoapp/unisef/questuerj/`, ou pelo quadradinho no departamento Introdução Básica da UNISEF.
- **No computador:** dois cliques em `index.html`. Aberto assim, o login Google não funciona e o progresso fica só neste navegador.

## Onde fica o progresso

- **Com login Google** (botão "Entrar com Google", na versão online): no Firebase do Vinco, em `users/{seu uid}/questuerj`, separado dos dados do Vinco e da UNISEF. Sincroniza entre notebook e celular.
- **Sem login:** só no navegador. Ao entrar pela primeira vez, o botão **Guardar na conta o progresso deste navegador** leva o que já estava ali para a conta.
- **Versão no Claude** (https://claude.ai/artifact/HbbZ3KLPda7BKAf2BKCVyL): salva na conta do Claude e não sincroniza com esta. Para levar o progresso de uma para a outra, use **Exportar backup** numa e **Importar backup** na outra.

## Para tirar da UNISEF

1. Mova a pasta `questuerj/` para onde quiser (ou para um repositório próprio no GitHub Pages).
2. Copie junto o `firebase-config.js` do Vinco para dentro dela e, no `index.html`, troque `../../firebase-config.js` por `firebase-config.js`.
3. Se o endereço do site mudar, adicione o novo domínio no Firebase, em Authentication → Domínios autorizados.
4. Na UNISEF, apague a linha do QUESTUERJ na lista `ATALHOS` do `unisef/index.html`.

Os dados continuam onde estão.
