# Gambi · Produto e pesquisa

**Para retomar**, abra a [direção da landing](./landing.md) e as [perguntas em aberto](./landing.md#perguntas-em-aberto). A questão agora é se a demonstração deixa claro o que passa pelo Gambi e o que muda no app.

## Oportunidades em discussão

Este mapa aponta para a fonte de cada assunto. Acompanhe a execução nas [issues abertas](https://github.com/arthurbm/gambi/issues), sem manter uma segunda lista de tarefas aqui.

| Pergunta | Onde continuar |
| --- | --- |
| Como explicar o Gambi e mostrar o que ele entrega hoje? | [#133 · revisão e correções da landing](https://github.com/arthurbm/gambi/issues/133) e [#57 · posicionamento](https://github.com/arthurbm/gambi/issues/57). O [mapa anterior #58](https://github.com/arthurbm/gambi/issues/58) contém escolhas visuais de outra iteração. |
| Como experimentar sozinho e integrar ao próprio app? | [#56 · primeiro uso](https://github.com/arthurbm/gambi/issues/56). Conferir o que o SDK atual já permite antes de planejar novos recursos. |
| Quando testar uma integração ou criar uma interface própria? | [Ordem de exploração](./vision.md#order-of-exploration) e [aplicação de referência](./landing.md#aplicação-de-referência). |
| O que cada pessoa permite ao conectar seu agente? | [Consentimento e isolamento](./vision.md#where-the-application-takes-over). A durabilidade também está em aberto. [#132](https://github.com/arthurbm/gambi/issues/132) trata da reconexão do participante após reinício do hub, um problema mais restrito. |
| Quem propõe, quem autoriza e quem decide? | [Hipótese e experimento do TCC](./research-direction.md#representacao). |

## Onde registrar

| Se a pergunta é… | Escreva em… |
| --- | --- |
| O que queremos explicar a quem chega? | [Landing](./landing.md) |
| O que vale explorar no produto, e em que ordem? | [Visão](./vision.md#order-of-exploration) |
| O que queremos descobrir sobre pessoas e agentes? | [Direção do TCC](./research-direction.md) |
| O que uma leitura, ferramenta ou estudo já mostrou? | [Notas de pesquisa](../research/), incluindo o [mapa de mercado](../research/managed-agents-landscape.md) |
| O que aconteceu em um experimento? | [Gambiarra Lab](https://github.com/arthurbm/gambiarra-lab), junto do experimento |

Registre cada ideia uma vez e use links quando ela tocar outro assunto. Para retomar uma nota, bastam a pergunta, o que já sabemos com a fonte e a próxima decisão ou teste. Diferencie uma hipótese de um acordo e date mudanças de rumo.

O [glossário](../../GLOSSARY.md) guarda os termos do domínio. [ADRs](../adr/) registram decisões de arquitetura com alternativas e consequências duradouras. [Issues](../agents/issue-tracker.md) acompanham entregas.

## Se a conversa continuar em outra thread

Comece pela [direção da landing](./landing.md) e pela [ordem de exploração](./vision.md#order-of-exploration). Confira o código atual antes de seguir uma issue antiga. Registre no documento de origem o que mudou e a próxima dúvida a resolver. O roteiro abaixo é uma sugestão de continuidade, sem tarefas abertas automaticamente.

| Frente | Por onde começar | Primeiro resultado útil |
| --- | --- | --- |
| Documentação pública | Seguir os dois caminhos da landing em português e inglês, desde as [instruções para o agente](../../apps/docs/src/prompts.ts) até a primeira resposta ou arquivo recebido. | Identificar onde cada caminho falha e propor correções verificáveis. O guia precisa distinguir configurar um agente de disponibilizá-lo ao grupo. |
| Roadmap | Comparar as issues do mapa acima com o que já foi entregue. As propostas visuais antigas e o escopo da versão atual podem divergir. | Sugerir o que manter, consolidar ou encerrar, com justificativas. Separar entregas de experimentos antes de mudar o GitHub. |
| Pesquisa e notas pessoais | Retomar a [pergunta de representação](./research-direction.md#representacao) e localizar as evidências do Lab. | Testar se é possível recuperar uma hipótese, a fonte e o próximo experimento partindo deste índice. Avaliar um vault só depois de identificar o que ainda falta. |
