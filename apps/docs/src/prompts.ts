/**
 * Prompts a visitor copies into their own coding agent (Claude Code, Codex,
 * OpenCode, Cursor...). The agent reads the docs through the `.md` routes
 * from starlight-dot-md, so each prompt links the plain-Markdown pages.
 *
 * Keep the commands in sync with reference/cli.mdx.
 */

const SITE = "https://gambi.sh";

const setupPromptEn = `Help me set up Gambi on this machine. Gambi is a hub that lets several people share their AI models and coding agents (Claude Code, Codex, OpenCode) on a trusted local network.

Read these pages first. They are plain Markdown:
- ${SITE}/start/introduction.md
- ${SITE}/start/installation.md
- ${SITE}/start/quickstart.md
- ${SITE}/guides/bring-your-harness.md (only if I share Claude Code, Codex, or OpenCode)

Then guide me one step at a time, and ask before installing anything, sharing a workspace, starting a long-running process or using credits:

1. Run \`gambi --version\`. If the CLI is missing, install it with the method for this OS from the installation page.
2. Ask whether I want to try it here, host others or join an existing hub. Pass the chosen URL as \`--hub <hub-url>\` on room and participant commands.
   - Just this machine: start \`gambi hub serve --host 127.0.0.1\` in its own terminal and use http://127.0.0.1:3000.
   - Host others on a trusted network: start \`gambi hub serve\` in its own terminal, then tell me the URL other machines should use (this machine's LAN IP and port 3000).
   - Joins: ask me for the hub URL and pass it as \`--hub\` from now on. This CLI must be on the same minor version as the hub (0.8.x with 0.8.x); if the join fails with \`VersionMismatch\`, install the version the error names.
3. If I don't have a room code yet, create a room with \`gambi room create --name "<name>" --no-interactive\` and show me the code.
4. Ask me what I want to share:
   - A model: look for an OpenAI-compatible server already running (Ollama on localhost:11434, LM Studio on localhost:1234, vLLM on localhost:8000), list its models, and join with \`gambi participant join --room <code> --participant-id <id> --model <model> --endpoint <url>\`.
   - A harness: agree on a new, empty workspace. Check that Claude Code, Codex, or OpenCode is installed and logged in, as the bring-your-harness page describes, then join with \`gambi participant join --room <code> --participant-id <id> --harness <claude-code|codex|opencode> --workspace <folder>\`.
   \`participant join\` stays in the foreground, so run it in its own terminal.
5. Prove it works:
   - \`curl <hub-url>/rooms/<code>/v1/models\` lists the model participants of the room that are connected.
   - For a model, send \`curl -X POST <hub-url>/rooms/<code>/v1/responses -H "Content-Type: application/json" -d '{"model":"<id>","input":"Say hello in one sentence."}'\` and show me the answer.
   - For a harness, follow the gambi-sdk example in the harness guide. Open a fresh session, attach, wait for harness.connected and send one harmless request for a short greeting. Show the actual reply for that session, then close the session and stop listening. Report a timeout instead of assuming success.

Rules:
- Never type, print, or store my API keys. If a provider needs one, ask me to set an environment variable myself (its value is \`Bearer <key>\`), then pass \`--header-env Authorization=<VARIABLE_NAME>\`.
- The hub has no authentication. Keep it on a network I trust and never expose it to the internet.
- If a step fails, read ${SITE}/troubleshooting/common-issues.md before trying something else.`;

const setupPromptPt = `Me ajude a configurar o Gambi nesta máquina. O Gambi é um hub que permite que várias pessoas compartilhem seus modelos de IA e agentes de código (Claude Code, Codex, OpenCode) em uma rede local confiável. Responda em português.

Leia estas páginas primeiro. Elas estão em Markdown puro:
- ${SITE}/pt-br/start/introduction.md
- ${SITE}/pt-br/start/installation.md
- ${SITE}/pt-br/start/quickstart.md
- ${SITE}/pt-br/guides/bring-your-harness.md (só se eu for compartilhar Claude Code, Codex ou OpenCode)

Depois me guie um passo de cada vez, e pergunte antes de instalar algo, compartilhar uma pasta, iniciar um processo que fica rodando ou consumir créditos:

1. Rode \`gambi --version\`. Se a CLI não estiver instalada, instale com o método deste sistema operacional descrito na página de instalação.
2. Pergunte se quero testar aqui, receber outras pessoas ou entrar em um hub existente. Passe a URL escolhida com \`--hub <url-do-hub>\` nos comandos de sala e participante.
   - Só nesta máquina: inicie \`gambi hub serve --host 127.0.0.1\` em um terminal próprio e use http://127.0.0.1:3000.
   - Para receber outras pessoas em uma rede confiável: inicie \`gambi hub serve\` em um terminal próprio e me diga a URL que as outras máquinas devem usar (o IP desta máquina na rede local e a porta 3000).
   - Vai entrar: peça a URL do hub e passe com \`--hub\` daqui em diante. Esta CLI precisa estar na mesma minor do hub (0.8.x com 0.8.x); se o join falhar com \`VersionMismatch\`, instale a versão que o erro indica.
3. Se eu ainda não tiver um código de sala, crie uma sala com \`gambi room create --name "<nome>" --no-interactive\` e me mostre o código.
4. Pergunte o que eu quero compartilhar:
   - Um modelo: procure um servidor compatível com OpenAI já rodando (Ollama em localhost:11434, LM Studio em localhost:1234, vLLM em localhost:8000), liste os modelos dele e entre com \`gambi participant join --room <código> --participant-id <id> --model <modelo> --endpoint <url>\`.
   - Um harness: combine comigo uma nova pasta vazia. Confira se Claude Code, Codex ou OpenCode está instalado e logado, como descreve a página "Traga seu harness", e entre com \`gambi participant join --room <código> --participant-id <id> --harness <claude-code|codex|opencode> --workspace <pasta>\`.
   O \`participant join\` fica em primeiro plano, então rode-o em um terminal próprio.
5. Prove que funciona:
   - \`curl <url-do-hub>/rooms/<código>/v1/models\` lista os participantes de modelo da sala que estão conectados.
   - Para um modelo, envie \`curl -X POST <url-do-hub>/rooms/<código>/v1/responses -H "Content-Type: application/json" -d '{"model":"<id>","input":"Diga olá em uma frase."}'\` e me mostre a resposta.
   - Para um harness, siga o exemplo do gambi-sdk no guia do harness. Abra uma nova sessão, conecte-se a ela, aguarde harness.connected e peça uma saudação curta. Mostre a resposta dessa sessão, feche-a e pare de escutar. Se não houver resposta a tempo, informe isso.

Regras:
- Nunca digite, mostre ou guarde minhas chaves de API. Se um provedor precisar de uma, peça para eu mesmo definir uma variável de ambiente (o valor é \`Bearer <chave>\`) e passe \`--header-env Authorization=<NOME_DA_VARIAVEL>\`.
- O hub não tem autenticação. Mantenha-o em uma rede em que eu confio e nunca o exponha à internet.
- Se um passo falhar, leia ${SITE}/pt-br/troubleshooting/common-issues.md antes de tentar outra coisa.`;

/** The setup prompt in the page's language. `locale` is Starlight's route locale. */
export const setupPrompt = (locale: string | undefined): string =>
  locale === "pt-br" ? setupPromptPt : setupPromptEn;

export const integrationPrompt = (locale: string | undefined): string =>
  locale === "pt-br"
    ? `Ajude-me a integrar o Gambi a este projeto existente. Responda em português.
Leia ${SITE}/pt-br/reference/sdk.md, ${SITE}/pt-br/guides/bring-your-harness.md e ${SITE}/pt-br/start/quickstart.md.
Examine o projeto e encontre o ponto mais simples para conectar um modelo ou agente. Explique o que o app vai enviar e o que vai receber. Pergunte qual ferramenta quero usar e proponha a menor alteração possível antes de editar. Preserve a estrutura do projeto.
Use apenas uma rede confiável. Não exponha o Gambi à internet. Não leia nem copie segredos. Confirme comigo antes de instalar dependências, iniciar processos, compartilhar arquivos ou consumir créditos. Se eu conectar um agente, use uma pasta separada sem dados privados.
Use a API da versão instalada. Faça um pedido pequeno com dados fictícios a partir do app, mostre a resposta ou o arquivo recebido e rode os testes pertinentes. Se faltar uma ferramenta ou conexão, diga o que faltou e como testar depois. Mostre o que mudou.`
    : `Help me integrate Gambi into this existing project.
Read ${SITE}/reference/sdk.md, ${SITE}/guides/bring-your-harness.md and ${SITE}/start/quickstart.md.
Inspect the project for the simplest place to connect a model or agent. Explain what the app will send and receive. Ask which tool I want to use and propose a minimal change before editing. Preserve the project structure.
Use a trusted network only. Never expose Gambi to the internet. Do not read or copy secrets. Ask before installing dependencies, starting processes, sharing files or spending credits. Use a separate folder without private data if I connect an agent.
Follow the installed version's API. Make one small request with sample data from the app, show the reply or file received and run the relevant tests. If a tool or connection is missing, explain what is missing and how to test later. Show what changed.`;
