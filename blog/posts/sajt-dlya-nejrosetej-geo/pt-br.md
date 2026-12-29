---
title: Como preparar o site para buscas com IA e rastrear a fonte de uma resposta
description: Revise uma página, procure informações contraditórias, confira o acesso dos robôs e os dados estruturados e avalie se um arquivo llms.txt ajudaria os leitores.
tags: SEO, Busca com IA, GEO
---
Imagine que alguém pergunte se pode retirar um pedido na sua oficina no domingo. Um assistente de IA responde que sim e indica seu site. Você abre a página e lê em letras grandes “Fechado aos domingos”. Por onde começar a procurar o erro?

Salve a resposta completa e abra todos os links abaixo dela. Procure uma frase em que o assistente possa ter confiado. Em nosso exemplo fictício, a página de contato lista as horas de oficina, uma notícia antiga descreve uma feira de domingo e a página de entrega ainda diz "Retirada disponível diariamente". A página de entrega precisa de atenção primeiro.

:::note O que significa GEO
GEO significa Generative Engine Optimization. Refere-se ao trabalho na visibilidade de um site em respostas de sistemas generativos. Os proprietários do site podem tornar as informações acessíveis, precisas e fáceis de verificar. Cada serviço ainda escolhe suas fontes e como expressar sua resposta.
:::

## Como distinguir um erro do site de um erro no resumo

Comece com uma pergunta que um cliente realmente perguntou a um membro da equipe. Salve a redação, data do teste, idioma e região. Grave o nome do serviço e se a pesquisa na web estava ligada. Uma resposta em uma longa conversa pode depender de qual cidade ou filial surgiu mais cedo. Salve essa parte do contexto separadamente depois de remover detalhes pessoais.

Escreva a resposta correta ao lado dele em um único parágrafo. Identifique a fonte que um funcionário pode usar para verificá-la. Nossa oficina tem dois locais. Os clientes recolhem encomendas na Lesnaya Street de terça a sábado. A filial da Rechnaya Street tem aulas de domingo e nunca recebe pedidos acabadas. Agora temos algo contra o qual verificar cada reclamação.

![Horários semanais de retirada e aulas](/assets/blog/sajt-dlya-nejrosetej-geo/example.webp "A semana começa na segunda-feira. A marca de domingo indica as aulas. Os pedidos podem ser retirados de terça a sábado.")

| O que o revisor vê | O que verificar a seguir |
| --- | --- |
| O assistente cita um horário antigo | A data do evento e um link para o horário atual |
| O assistente confunde duas unidades | Se cada horário tem um endereço ao lado dele |
| O link vai para a homepage | Se o calendário tem seu próprio URL |
| A fonte certa é citada com o dia errado | A próxima frase do dia da semana |
| A resposta não dá fontes | Se o erro é repetido com a pesquisa na web habilitada |

Essa última linha é especialmente importante. Sem links é difícil estabelecer se o serviço viu sua página. Mesmo quando há um link, você não pode atribuir com confiança um parágrafo inteiro a ele. Verifique cada parte da frase contra a fonte. O endereço pode corresponder, as horas podem pertencer a outro local e o documento pode não dizer nada sobre a coleta.

## Como encontrar uma contradição que passou pela revisão

Colete uma lista de páginas que mencionam o serviço. Para um site pequeno, uma pesquisa de texto no sistema de gerenciamento de conteúdo servirá. Tente variações como "coletar", "pegar", "armazenar a coleta" e "ponto de coleta". Pesquise separadamente pelos nomes das ruas. Isso pode pegar um anúncio antigo sobre um movimento que usou um nome diferente para o serviço.

Abra as páginas em uma tela estreita. Em um computador, duas colunas de horas podem ficar sob grandes nomes de filiais. Em um telefone, um arranjo pobre de blocos pode mostrar os dois endereços primeiro e os dois horários depois. Copie o texto em um documento vazio. Uma vez que as bordas e as etiquetas coloridas desaparecem, você ainda pode combinar cada conjunto de horas com sua localização?

Vamos reescrever a parte que causa problemas. Troque o título genérico “Nossos horários” e os dois quadros com dias da semana por “Onde retirar seu pedido”. Abaixo, escreva “Retire seu pedido na rua Lesnaya, 8, de terça a sábado, das 10 da manhã às 6 da tarde. O balcão de retirada fecha aos domingos e às segundas”. Dê ao segundo endereço um título próprio, “Onde acontecem as aulas”.

Agora considere a velha notícia sobre a feira. Contém fotografias, resenhas e um link para o programa, para que os leitores tenham uma razão para retornar. Mantenha a história, adicione o ano do evento ao título e link para os arranjos atuais de coleta no topo. O problema veio da palavra "Domingo" sem uma data. Excluindo toda a história sobre uma palavra custaria aos leitores material útil.

:::tip Teste a resposta fora da página
Envie um parágrafo a um colega sem o título e pergunte onde e quando eles iriam retirar um pedido. Se eles precisarem de um parágrafo vizinho, mova o detalhe crucial para o primeiro. Para um horário que é o endereço. Para um preço pode ser a unidade que você está cobrando.
:::

## O que conferir se a página certa nunca aparece nas fontes

Busca tradicional e respostas baseadas em busca na web compartilham alguns requisitos técnicos. Em seu [guia para recursos de pesquisa gerativa](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [Google](../../logos/search/google/) explica que ele usa seu índice de pesquisa. Verifique como o motor de busca vê a URL que você precisa. Estar no índice ainda deixa em aberto se a página aparecerá para sua consulta.

Abra o link exato em uma nova janela enquanto estiver conectado. Em um site com um seletor de cidade, as preferências salvas podem trazer sua programação local. Um outro visitante que segue o mesmo link pode ser solicitado a escolher um distrito. Dê a cada filial um endereço de página permanente e conecte-o à seção de contato principal com um link de texto comum.

Em seguida, inspecione a resposta do servidor. Se o link redirecionar para uma lista geral de locais, verifique o endereço final. Mesmo com uma resposta bem-sucedida de 200, leia o conteúdo. vezes, um servidor retorna esse status com um espaço reservado pedindo aos visitantes que aceitem termos ou entrem.

Compare o HTML original com o que aparece após a página carregar. O cronograma pode chegar em um pedido separado acionado apenas por um clique no botão. Para horários públicos de coleta, coloque o texto essencial diretamente no documento. Mantenha o botão para um calendário detalhado ou uma escolha de horários disponíveis. Verifique o resultado com a ferramenta de inspeção de URL do motor de busca se você tiver acesso.

Olhe para as regras de rastreamento em `robots.txt`, diretivas em HTML e o cabeçalho de resposta `X-Robots-Tag`. Eles servem para fins diferentes. Por exemplo, um rastreador tem que buscar uma página para ver uma diretiva `noindex` sobre ela. Se o rastreamento estiver bloqueado para a seção, inspecionar a fonte por si só não lhe dirá o suficiente. A [documentação de diretivas de indexação](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag) tem detalhes e exemplos.

:::warning As permissões variam conforme o serviço
[Documentação do rastreador](https://developers.openai.com/api/docs/bots) identifica `OAI-SearchBot` para pesquisa e `GPTBot` para treinamento de modelo. O proprietário pode definir regras diferentes. Descubra o que cada diretiva faz antes de alterá-la. Proteja contas privadas e documentos restritos com verificações de acesso do lado do servidor.
:::

Um site pode abrir normalmente para o seu editor enquanto serve uma página de verificação de visitantes para um rastreador. Peça ao administrador para comparar o tempo de rastreamento com os registros de resposta do servidor e do serviço de proteção. O URL da página pública, o tempo e o código de status são suficientes para a discussão. Remova os dados pessoais e os parâmetros de pedido privado dos exemplos.

## O que incluir nos dados estruturados

Depois de corrigir a cópia, localize os blocos de dados estruturados na página. Usando o vocabulário [Schema.org](https://schema.org/LocalBusiness), você pode associar explicitamente um endereço e horário de funcionamento a uma organização. Escolha um ramo e leia toda a sua entrada. Em nossa oficina, o erro pode data de volta para um desenvolvedor copiar a listagem Lesnaya para Rechnaya e mudando apenas o nome visível.

Faça uma pequena tabela de comparação. Coloque o campo de gerenciamento de conteúdo na primeira coluna, seu valor visível na segunda e o valor na marcação na terceira. Comece com nome, endereço e horas. Se dois campos puxarem horários de diferentes lugares, concorde com o desenvolvedor sobre qual fonte usar na próxima vez que o cronograma mudar.

Atividades diferentes introduzem uma sutileza. A oficina pode permanecer aberto até oito enquanto a pessoa que trabalha na coleta sai às seis. Simplesmente copiar o horário de embarque para o horário de funcionamento geral da organização enganaria as pessoas que frequentam as aulas noturnas. Mantenha a distinção em cópia visível e marque apenas as informações que se encaixam no campo que você escolheu.

Uma seção de FAQ pode ajudar com perguntas recorrentes. Para uma única pergunta, coloque a resposta ao lado do botão de pedido. Duplicar todas as condições na parte inferior de cada página adiciona risco. Da próxima vez que algo mudar, os editores terão várias outras oportunidades de deixar o cronograma antigo no lugar.

## Quem vai notar informações desatualizadas após as férias?

Suponha que a oficina decida abrir a recepção no último domingo de dezembro. O gerente já anunciou isso em uma newsletter. Se o editor mudar "Sábado" para "Domingo" no site, essa promessa estará errada na semana seguinte. Mantenha a programação usual no lugar e adicione uma exceção com a data e hora completas ao lado. Repita o endereço no aviso.

Decida antecipadamente o que acontece com a mensagem na segunda-feira. Você pode agendar o aviso temporário para descer na página de contato. Uma história datada pode ficar no arquivo de notícias. Inclua um link para o horário atual na newsletter. Mesmo alguém que abre o e-mail um mês depois pode verificar antes de sair.

Inspecione a página traduzida também. As versões em russo e inglês geralmente têm editores diferentes. Peça a um deles para seguir o caminho de um visitante estrangeiro, desde a escolha de um idioma até o endereço de coleta. Se o switcher de idioma retornar à página inicial, inclua um link direto para a página traduzida na tarefa do desenvolvedor. Nosso guia para [localização da marca](../lokalizaciya-brenda/) abrange o que mudar para outro mercado.

Finalmente, escreva uma breve nota para o gerente de plantão. Identifique quem aprova uma exceção, qual campo detém a data e quais páginas verificar depois. Inclua o exemplo de dezembro de domingo. Daqui a um ano, um colega verá por que mudar o dia de encerramento da listagem geral de filiais causaria problemas.

## Quando um arquivo llms.txt pode ajudar

Uma referência de desenvolvedor pode ter centenas de páginas com títulos semelhantes. Alguém conectando um catálogo a um aplicativo pode usar um índice curto. Na [proposta de formato lllms.txt](https://llmstxt.org/), os autores descrevem um documento de texto com um título, uma breve explicação e links para materiais usando o Markdown.

Veja como funciona o [índice Trace Logos](https://trace-logos.ru/llms.txt). Para uma pergunta sobre o histórico de uma marca, você pode enviar alguém para sua página [catálogo](../../logos/). Baixar arquivos de forma programática leva informações diferentes. O índice lista URLs de arquivos de dados e explica quais campos procurar. Por exemplo, encontrar um formato na lista `formats` e encontrar um link `pngUrl` direto responde a perguntas diferentes.

Imagine documentar uma exportação semelhante. Abra uma entrada com um vetor e outra com um original raster. Tente obter um arquivo usando apenas o índice. Se os leitores tiverem que adivinhar uma extensão ou construir um link de um nome de marca, explique o campo de endereço. Você pode testar a utilidade do documento antes que alguém peça ajuda.

Para uma oficina com duas unidades, é improvável que um índice como este pague o tempo do editor. O guia [Google](../../logos/search/google/) diz explicitamente que os recursos de pesquisa gerativa não exigem arquivos especiais, como `llms.txt` ou marcação personalizada. O arquivo não controla o acesso ao rastreador. Se você decidir manter um, atribua alguém para verificar seus links quando a documentação se move.

## Como saber se as mudanças funcionaram

Prepare um pequeno conjunto de perguntas antes de editar. Nosso exemplo precisa de três intenções distintas. Uma pessoa pergunta onde retirar um pedido no fim de semana. Outra quer participar de uma aula de domingo. Um terceiro conhece o endereço Rechnaya e pergunta se eles podem obter a compra lá. Salve a resposta esperada e uma página onde alguém pode verificar para cada pergunta.

Depois de fazer as alterações, abra as páginas em uma nova sessão e verifique se todas as três respostas estão disponíveis no site. Registre a data de edição e, separadamente, da próxima vez que o motor de busca viu o documento atualizado se essa informação estiver disponível. Um instantâneo mais antigo e a versão ao vivo podem diferir por um tempo.

Repita as perguntas em conversas separadas com a mesma configuração de idioma e região. Para cada tentativa, registre se o serviço mencionou a oficina, vinculada à página direita e declarou a condição de coleta com precisão. Esses são três resultados separados. Uma resposta com as horas certas e um link para a antiga feira ainda dificulta a vida de alguém que verifica o endereço.

Avalie separadamente se as pessoas podem reconhecer seu link entre outras. Um nome de ramo curto no título da página ajuda a escolher. Se a interface mostrar um [favicon](../favicon-v-poiske-i-nejrosetyah/), verifique o pequeno ícone ao lado do nome. Certifique-se de que a organização soletre seu nome de forma consistente no site e nos diretórios. Nosso artigo sobre [consistência da marca](../soglasovannost-brenda/) entra em mais detalhes.

Uma tentativa bem sucedida diz-lhe pouco sobre respostas futuras. Se o assistente cometer outro erro amanhã e todas as suas fontes citadas já estiverem precisas, salve o exemplo específico para feedback ao serviço. Pare de reescrever todas as páginas. Primeiro, identifique o fato que o serviço adicionou e se algum link citado o suporta.

Mantenha a redação exata. "Posso coletar no domingo?" e "Quando o ramo River Street abre no domingo?" dê ao assistente diferentes pistas. Repita o nome do ramo se você o usou no primeiro teste. Caso contrário, seu novo prompt poderia explicar a melhoria.

A oficina tem outra medida útil. Por um tempo, peça à equipe para registrar relatórios de clientes que chegaram para encontrar uma porta trancada. Se alguém se voluntariar onde encontrou as horas, observe isso também. vezes a próxima correção útil está esperando em uma fotografia antiga de um sinal em uma lista de diretório. O registro de perguntas lhe dirá onde procurar.