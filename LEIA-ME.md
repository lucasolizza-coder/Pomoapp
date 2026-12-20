# Vinco (antigo PomoApp): como publicar

O app funciona em 3 etapas. Já na etapa 1 ele abre, salvando só no aparelho. As etapas 2 e 3 ligam a sincronização entre notebook e celular.

## 1. Subir no GitHub Pages

1. No repositório `pomoapp`, clique em **uploading an existing file**. Se o repositório já tiver algum arquivo, use **Add file → Upload files**.
2. Descompacte o .zip no computador e arraste **o conteúdo** da pasta: os arquivos e as pastas `capas` e `icons`. A pasta `pomoapp-site` em si não entra.
3. Clique em **Commit changes**.
4. Vá em **Settings → Pages**. Em *Branch*, escolha `main` e a pasta `/ (root)` e clique em **Save**.
5. Em 1 ou 2 minutos aparece o endereço: `https://SEU-USUARIO.github.io/pomoapp/`.

## 2. Criar o banco no Firebase

1. Entre em console.firebase.google.com e abra o projeto `pomoapp`.
2. **Criação → Authentication → Vamos começar → Google**: ative, escolha seu e-mail de suporte e salve.
3. Ainda em Authentication: **Configurações → Domínios autorizados → Adicionar domínio** e coloque `SEU-USUARIO.github.io`.
4. **Criação → Firestore Database → Criar banco de dados**. Escolha a região `southamerica-east1 (São Paulo)` e o **modo de produção**.
5. Na aba **Regras** do Firestore, apague o que estiver lá, cole o conteúdo do arquivo `firestore.rules` e clique em **Publicar**. Essas regras fazem com que só você leia e escreva os seus dados.
6. Na engrenagem **Configurações do projeto → Seus apps**, clique no ícone **</>** (Web). Dê o nome `pomoapp` e registre, sem marcar o Hosting.
7. O Firebase mostra um bloco `const firebaseConfig = { ... }`. Copie só o que está entre as chaves.

## 3. Ligar o app ao Firebase

1. No GitHub, abra o arquivo `firebase-config.js` e clique no lápis para editar.
2. Troque `window.FIREBASE_CONFIG = null;` por `window.FIREBASE_CONFIG = { ...o que você copiou... };`.
3. Clique em **Commit changes** e espere 1 minuto.
4. Abra o app, clique em **Entrar com Google** e faça o mesmo no celular.

A `apiKey` do Firebase pode ficar pública. Quem protege os seus dados são as regras do passo 2.5 e o login.

## Trazer os dados da versão no Claude

1. Na versão do Claude: aba **Capa → Backup dos dados → Copiar**.
2. Na versão nova, já logada: **Capa → Backup dos dados**. Apague o texto, cole o backup, toque em **Importar** e depois em **Substituir tudo?**.

## Instalar como app

- **Celular Android (Chrome):** menu ⋮ → **Instalar app** / **Adicionar à tela inicial**.
- **iPhone (Safari):** Compartilhar → **Adicionar à Tela de Início**.
- **Notebook (Chrome/Edge):** ícone de instalar na barra de endereço.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | o app inteiro |
| `firebase-config.js` | a ligação com o seu Firebase |
| `firestore.rules` | regras de segurança (cole no Firebase, não precisa estar no site) |
| `manifest.webmanifest`, `sw.js`, `icons/` | deixam o app instalável e funcionando offline |
| `capas/` | as capas dos temas |

Para mudar alguma coisa no app depois, edite e faça commit no GitHub. O celular pega a versão nova na próxima vez que abrir com internet.

## UNISEF (aba dentro do Vinco)

A UNISEF mora na pasta `unisef/`, separada do resto do Vinco. A aba **UNISEF** só abre essa pasta, e o login Google é o mesmo.

- **Dados:** ficam no Firebase em `users/{seu uid}/unisef`, separados dos dados do Vinco (`users/{seu uid}/pomo`). As regras do `firestore.rules` já cobrem essa pasta.
- **Departamentos:** nomes, siglas, subtítulos, ícones e capas dos departamentos ficam nos seus dados (documento `cfg` em `users/{seu uid}/unisef`). Para mudar, abra o departamento e toque em **Editar departamento**.
- **Privacidade:** o repositório é público. Nada pessoal vai no código (nomes, e-mails, projetos, rotinas, treinos, figuras): tudo isso fica só no Firebase.
- **Backup:** no rodapé da UNISEF, **Baixar meus dados (.json)**.
- **Abrir sozinha:** `https://lucasolizza-coder.github.io/Pomoapp/unisef/`

### Para separar a UNISEF do Vinco no futuro
1. Copie a pasta `unisef/` e o arquivo `firebase-config.js` para um repositório novo e ative o GitHub Pages nele.
2. No novo `unisef/index.html`, troque `../firebase-config.js` por `firebase-config.js`.
3. No Firebase, em Authentication → Domínios autorizados, adicione o novo endereço, se for diferente.
4. No Vinco, apague o bloco marcado com `ABA UNISEF`, o botão `data-tab="unisef"` e `'unisef'` na lista `TABS`.
Os dados continuam onde estão.
