/**
 * Prompts a visitor copies into their own coding agent (Claude Code, Codex,
 * OpenCode, Cursor...). One per situation: setting Gambi up, joining a room
 * someone else runs, and adding Gambi to a project. Each names the plain
 * Markdown pages to read (src/pages/[...slug].md.ts) and how to prove it works.
 *
 * Keep the commands in sync with reference/cli.mdx.
 */

export type AgentTask = "integrate" | "join" | "setup";

const SITE = "https://gambi.sh";

const rulesEn = `Rules:
- Read the output of each command before the next one. If a step fails, look for the exact error in ${SITE}/troubleshooting/common-issues.md first.
- \`gambi hub serve\` and \`gambi participant join\` keep running. Start each in its own terminal or background process, and tell me how to stop it.
- Ask before installing anything, sharing a folder, using a paid account, or leaving something running.
- Never type, print, or store my API keys. If a provider needs one, ask me to set an environment variable with the value \`Bearer <key>\`, and pass \`--header-env Authorization=<VARIABLE_NAME>\`.
- The hub has no authentication. Keep it on a network I trust and never expose it to the internet.
- For any other page, start from the index at ${SITE}/llms.txt.`;

const rulesPt = `Regras:
- Leia a saída de cada comando antes de passar para o próximo. Se um passo falhar, procure o erro exato primeiro em ${SITE}/pt-br/troubleshooting/common-issues.md.
- \`gambi hub serve\` e \`gambi participant join\` ficam rodando. Inicie cada um em um terminal próprio ou em segundo plano, e me diga como parar.
- Pergunte antes de instalar algo, compartilhar uma pasta, usar uma conta paga ou deixar algo rodando.
- Nunca digite, mostre ou guarde minhas chaves de API. Se um provedor precisar de uma, peça para eu definir uma variável de ambiente com o valor \`Bearer <chave>\` e passe \`--header-env Authorization=<NOME_DA_VARIAVEL>\`.
- O hub não tem autenticação. Mantenha-o em uma rede em que eu confio e nunca o exponha à internet.
- Para qualquer outra página, comece pelo índice em ${SITE}/llms.txt.`;

const shareEn = `   - A model: look for an OpenAI-compatible server already running (Ollama on localhost:11434, LM Studio on localhost:1234, vLLM on localhost:8000), list its models, and join with \`gambi participant join --hub <hub-url> --room <code> --participant-id <id> --model <exact-name> --endpoint <url> --no-specs\`. Details: ${SITE}/guides/share-a-model.md
   - A coding agent (Claude Code, Codex, or OpenCode): agree with me on a new, empty folder, check that the tool is installed and logged in, and join with \`mkdir <folder> && gambi participant join --hub <hub-url> --room <code> --participant-id <id> --harness <claude-code|codex|opencode> --workspace <folder> --no-specs\`. If the folder already exists, stop and ask me. Gambi sends copies of the files in that folder to the hub. Apps in the room can approve what the agent asks to do, on its owner's computer and outside that folder too, so tell the owner before joining. Details: ${SITE}/guides/bring-your-harness.md`;

const sharePt = `   - Um modelo: procure um servidor compatível com a API da OpenAI já rodando (Ollama em localhost:11434, LM Studio em localhost:1234, vLLM em localhost:8000), liste os modelos dele e entre com \`gambi participant join --hub <url-do-hub> --room <código> --participant-id <id> --model <nome-exato> --endpoint <url> --no-specs\`. Detalhes: ${SITE}/pt-br/guides/share-a-model.md
   - Um agente de código (Claude Code, Codex ou OpenCode): combine comigo uma pasta nova e vazia, confira se a ferramenta está instalada e logada e entre com \`mkdir <pasta> && gambi participant join --hub <url-do-hub> --room <código> --participant-id <id> --harness <claude-code|codex|opencode> --workspace <pasta> --no-specs\`. Se a pasta já existir, pare e me pergunte. O Gambi envia ao hub cópias dos arquivos dessa pasta. Os apps da sala podem aprovar o que o agente pede para fazer, no computador do dono e também fora dessa pasta, então avise o dono antes de entrar. Detalhes: ${SITE}/pt-br/guides/bring-your-harness.md`;

const setupEn = `Help me set up Gambi on this machine and get one real answer through it. Gambi is a small hub on a trusted local network: people connect the AI models and coding agents on their own computers, and an app sends requests to them through the hub.

Read these pages first. They are plain Markdown:
- ${SITE}/start/quickstart.md
- ${SITE}/start/installation.md

Then go one step at a time:

1. Run \`gambi --version\`. If it is missing, install it with the method for this system from the installation page.
2. Ask whether I am trying it alone or other people on my network will connect.
   - Alone: start \`gambi hub serve --host 127.0.0.1\`. The hub URL is http://127.0.0.1:3000.
   - With others: start \`gambi hub serve\`. The hub URL is http://<this machine's LAN IP>:3000.
3. Create a room with \`gambi room create --hub <hub-url> --name "<name>" --no-interactive\` and keep its code.
4. Ask what I want to share, then connect it:
${shareEn}
5. Prove it works:
   - A model: \`curl <hub-url>/rooms/<code>/v1/models\` lists it. Then \`curl -X POST <hub-url>/rooms/<code>/v1/responses -H "Content-Type: application/json" -d '{"model":"<id>","input":"Say hello in one sentence."}'\`. Show me the answer.
   - A coding agent: run the program in ${SITE}/guides/work-with-agents.md with one harmless request, and show me what came back. It asks at the terminal before the agent uses a tool and refuses when nobody can answer, so tell me where to answer. Report a timeout instead of assuming it worked.
6. If other people will connect, write the message I should send them: the hub URL, the room code, and the link ${SITE}/start/with-your-agent/#join-someones-room

${rulesEn}`;

const setupPt = `Me ajude a configurar o Gambi nesta máquina e a receber uma resposta de verdade por ele. O Gambi é um pequeno hub em uma rede local de confiança: as pessoas conectam os modelos de IA e os agentes de código dos próprios computadores, e um app envia pedidos a eles pelo hub. Responda em português.

Leia estas páginas primeiro. Elas estão em Markdown puro:
- ${SITE}/pt-br/start/quickstart.md
- ${SITE}/pt-br/start/installation.md

Depois siga um passo de cada vez:

1. Rode \`gambi --version\`. Se não estiver instalado, instale com o método deste sistema descrito na página de instalação.
2. Pergunte se vou testar sozinho ou se outras pessoas da minha rede vão se conectar.
   - Sozinho: inicie \`gambi hub serve --host 127.0.0.1\`. A URL do hub é http://127.0.0.1:3000.
   - Com outras pessoas: inicie \`gambi hub serve\`. A URL do hub é http://<IP desta máquina na rede local>:3000.
3. Crie uma sala com \`gambi room create --hub <url-do-hub> --name "<nome>" --no-interactive\` e guarde o código.
4. Pergunte o que eu quero compartilhar e conecte:
${sharePt}
5. Prove que funciona:
   - Um modelo: \`curl <url-do-hub>/rooms/<código>/v1/models\` mostra que ele está lá. Depois, \`curl -X POST <url-do-hub>/rooms/<código>/v1/responses -H "Content-Type: application/json" -d '{"model":"<id>","input":"Diga olá em uma frase."}'\`. Mostre a resposta.
   - Um agente de código: rode o programa de ${SITE}/pt-br/guides/work-with-agents.md com um pedido inofensivo e mostre o que voltou. Ele pergunta no terminal antes de o agente usar uma ferramenta e recusa quando ninguém responde, então me diga onde responder. Se o tempo acabar, diga isso em vez de supor que funcionou.
6. Se outras pessoas forem se conectar, escreva a mensagem que devo enviar a elas: a URL do hub, o código da sala e o link ${SITE}/pt-br/start/with-your-agent/#entre-na-sala-de-alguém

${rulesPt}`;

const joinEn = `Someone runs a Gambi room on our local network and invited me. Help me connect an AI from this computer to it. Gambi is a small hub: their app sends requests, and the AI I connect answers from here.

Hub URL: <paste it here>
Room code: <paste it here>
Room password, if there is one: <paste it here>

If any of these is missing, ask me. Then go one step at a time:

1. Run \`curl <hub-url>/v1/health\` to check that this computer reaches the hub.
2. Run \`gambi --version\`. If it is missing, install it as described in ${SITE}/start/installation.md. If joining later fails with \`VersionMismatch\`, install the version the error names.
3. Tell me what sharing means before we do it: requests from anyone who can reach the hub will use this computer or my paid account, and the person running the app sees the answers.
4. Ask what I want to share, then connect it. Add \`--password <password>\` if the room has one.
${shareEn}
5. Check that the room sees it: \`curl <hub-url>/v1/rooms/<code>/participants\` lists my ID with the status \`online\`.
6. Tell me my ID, so I can give it to the person building the app, and how to leave: Ctrl+C in the process that is running.

${rulesEn}`;

const joinPt = `Uma pessoa mantém uma sala do Gambi na nossa rede local e me convidou. Me ajude a conectar uma IA deste computador a ela. O Gambi é um pequeno hub: o app dessa pessoa envia pedidos, e a IA que eu conectar responde daqui. Responda em português.

URL do hub: <cole aqui>
Código da sala: <cole aqui>
Senha da sala, se houver: <cole aqui>

Se faltar algum desses dados, me pergunte. Depois siga um passo de cada vez:

1. Rode \`curl <url-do-hub>/v1/health\` para conferir se este computador alcança o hub.
2. Rode \`gambi --version\`. Se não estiver instalado, instale como descreve ${SITE}/pt-br/start/installation.md. Se a entrada falhar com \`VersionMismatch\`, instale a versão que o erro indica.
3. Antes de conectar, me explique o que compartilhar significa: os pedidos de qualquer pessoa que alcance o hub vão usar este computador ou a minha conta paga, e quem mantém o app vê as respostas.
4. Pergunte o que eu quero compartilhar e conecte. Acrescente \`--password <senha>\` se a sala tiver senha.
${sharePt}
5. Confira se a sala enxerga a conexão: \`curl <url-do-hub>/v1/rooms/<código>/participants\` lista meu ID com o status \`online\`.
6. Me diga qual é o meu ID, para eu passar a quem está criando o app, e como sair: Ctrl+C no processo que está rodando.

${rulesPt}`;

const integrateEn = `Help me add Gambi to this project, so it can use AI that other people connect from their own computers. Gambi is a hub on a trusted local network: my code sends a request to a room, and a model or coding agent someone shared answers.

Read what applies. The pages are plain Markdown:
- ${SITE}/guides/call-models.md to ask models, through an OpenAI-compatible API
- ${SITE}/guides/work-with-agents.md to give tasks to coding agents and receive files
- ${SITE}/guides/patterns.md for several AIs together: arena, jury, debate
- ${SITE}/reference/sdk.md for the exact API

Then:

1. Read this project and tell me in a few lines what it does and where an answer from someone else's AI would be useful. Ask me which idea to follow.
2. Ask for the hub URL and the room code, and keep them in this project's configuration, not in the code. If I have no room yet, set one up first with the instructions at ${SITE}/start/with-your-agent.md.
3. Propose the smallest change. If the project already uses the OpenAI SDK or the AI SDK, create a separate client for \`<hub-url>/rooms/<code>/v1\` with \`apiKey: "gambi"\` (any placeholder), or use \`createGambi()\`, instead of adding a layer. Always set the placeholder yourself: without it the library picks up a real key from the environment and sends it to the hub over HTTP. Never reuse a client that holds a real key. Wait for my OK before editing.
4. Handle the cases Gambi leaves to the app: nobody connected, the person is busy, the request takes too long. Show a clear message to the user in each one.
5. Send one small request with sample data from the project itself, show me the real answer or file, and run the project's tests. If nobody is connected, say so and tell me how to test later.
6. List the files you changed.

${rulesEn}`;

const integratePt = `Me ajude a colocar o Gambi neste projeto, para ele usar IAs que outras pessoas conectam dos próprios computadores. O Gambi é um hub em uma rede local de confiança: meu código envia um pedido a uma sala, e um modelo ou agente de código que alguém compartilhou responde. Responda em português.

Leia o que se aplicar. As páginas estão em Markdown puro:
- ${SITE}/pt-br/guides/call-models.md para fazer perguntas a modelos, por uma API compatível com a da OpenAI
- ${SITE}/pt-br/guides/work-with-agents.md para passar tarefas a agentes de código e receber arquivos
- ${SITE}/pt-br/guides/patterns.md para várias IAs juntas: arena, júri, debate
- ${SITE}/pt-br/reference/sdk.md para a API exata

Depois:

1. Leia este projeto e me diga em poucas linhas o que ele faz e onde a resposta da IA de outra pessoa seria útil. Pergunte qual ideia seguir.
2. Peça a URL do hub e o código da sala e guarde os dois na configuração deste projeto, fora do código. Se eu ainda não tiver uma sala, configure uma primeiro com as instruções de ${SITE}/pt-br/start/with-your-agent.md.
3. Proponha a menor mudança possível. Se o projeto já usa o SDK da OpenAI ou o AI SDK, crie um cliente separado para \`<url-do-hub>/rooms/<código>/v1\` com \`apiKey: "gambi"\` (qualquer chave fictícia) ou use \`createGambi()\`, sem criar outra camada. Sempre defina a chave fictícia: sem ela, a biblioteca pega uma chave de verdade do ambiente e a envia ao hub por HTTP. Nunca reaproveite um cliente que tenha uma chave de verdade. Espere meu OK antes de editar.
4. Trate os casos que o Gambi deixa para o app: ninguém conectado, a pessoa ocupada, o pedido demorando demais. Mostre uma mensagem clara a quem usa o app em cada um.
5. Envie um pedido pequeno com dados de exemplo a partir do próprio projeto, me mostre a resposta ou o arquivo de verdade e rode os testes do projeto. Se ninguém estiver conectado, diga isso e como testar depois.
6. Liste os arquivos que você mudou.

${rulesPt}`;

const prompts = {
  integrate: { en: integrateEn, pt: integratePt },
  join: { en: joinEn, pt: joinPt },
  setup: { en: setupEn, pt: setupPt },
};

/** The prompt for a task, in the page's language (Starlight's route locale). */
export const agentPrompt = (
  task: AgentTask,
  locale: string | undefined
): string => prompts[task][locale === "pt-br" ? "pt" : "en"];
