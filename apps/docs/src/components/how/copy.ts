/** Words drawn inside the wiring diagram. Prose lives in the MDX pages. */
const en = {
  address: "a single address:",
  answer: "Plug Night",
  answerLabel: "answer",
  app: "Your app",
  arthurKeeps: ["Codex and its login", "original files"],
  arthurSends: ["messages and", "copies of files"],
  bibiKeeps: ["Ollama and Qwen", "saved credentials"],
  bibiSends: ["questions", "and answers"],
  emptyFolder: "empty folder",
  fileLabel: "copy of the file",
  openedByArthur: "opened by Arthur",
  openedByBibi: "opened by Bibi",
  ownLogin: "own login",
  question: "What do we call it?",
  questionLabel: "question",
  room: "room ABC123",
  staysHere: "stays here",
  taskLabel: "task",
  tunnel: "tunnel",
  viaOllama: "in Ollama",
};

const pt: typeof en = {
  address: "um só endereço:",
  answer: "Plug Night",
  answerLabel: "resposta",
  app: "Seu app",
  arthurKeeps: ["Codex e o login", "arquivos originais"],
  arthurSends: ["mensagens e", "cópias da pasta"],
  bibiKeeps: ["Ollama e Qwen", "credenciais salvas"],
  bibiSends: ["perguntas", "e respostas"],
  emptyFolder: "pasta vazia",
  fileLabel: "cópia do arquivo",
  openedByArthur: "aberto pelo Arthur",
  openedByBibi: "aberto pela Bibi",
  ownLogin: "login próprio",
  question: "Que nome damos?",
  questionLabel: "pergunta",
  room: "sala ABC123",
  staysHere: "fica aqui",
  taskLabel: "tarefa",
  tunnel: "túnel",
  viaOllama: "no Ollama",
};

export const copy = { en, pt };
export type Lang = keyof typeof copy;
