---
title: Como criei o Trace Logos e cheguei a 29.788 visitas mensais vindas dos buscadores
description: De 84 ícones para os meus layouts a um catálogo com 2.161 logotipos. Mostro os relatórios de busca, as páginas que atraíram visitantes, uma falha na exportação de SVG e como contei os downloads.
tags: Estudo de caso, Desenvolvimento, SEO
---
Em julho de 2026, o [Trace Logos](../../logos/design/tracelogos/) recebeu 2.562 visitas vindas dos buscadores. Em novembro, esse número chegou a 29.788. A página que mais recebeu cliques na pesquisa na Web do [Google](../../logos/search/google/) naquele mês foi a [página em inglês do logotipo do Claude](/en/logos/ai/claude/). No relatório de consultas, vi que as pessoas procuravam o ícone em um formato específico, o ICO. Quando comecei a guardar ícones para meus próprios layouts, tudo o que eu queria era um botão para copiar um SVG.

Sou [Rafael Mansurov](/rafael-mansurov/). Faço o design e o desenvolvimento de sites para empresas. Neste projeto, reuni os arquivos, escrevi o código, criei as ferramentas de design e cuidei da busca orgânica. Vou contar como descobri o que as pessoas vinham fazer no site e como usei essa informação.

:::widget catalog-stats
:::

## Eu vivia procurando os mesmos logotipos

Quando desenho uma página de pagamento, preciso dos logotipos das formas de pagamento. Na seção de contato, uso os ícones dos aplicativos de mensagens. Em uma fileira de parceiros, costuma funcionar melhor o logotipo completo, com o nome da empresa. Às vezes o parceiro só me manda um endereço. Preciso entrar no site, encontrar uma imagem adequada e ver como ela fica sobre o fundo do meu layout.

Cansei de procurar na internet logotipos que eu sabia que já tinha usado. Montei um catálogo particular e registrei um domínio para acessar tudo por um único link. Depois abri o catálogo ao público.

A [primeira versão que guardei em 19 de maio de 2026](https://github.com/arturablyazov5-glitch/trace-logos/blob/9158fc1ca72ab9ef9880151170f6d756d1ef6f60/logos.json) tinha 84 ícones em 13 categorias. O primeiro registro, o do [Telegram](../../logos/social/telegram/), já incluía termos de busca como “телеграм”, “телега”, “тг” e “tg”. Eu queria achar o ícone com a primeira palavra que me viesse à cabeça.

![Campo de busca e ícones da minha primeira coleção](/assets/blog/trace-logos-case/archive.png "O acervo reúne os ícones e termos de busca que salvei em 19 de maio de 2026. Criei essa interface mais tarde.")

Na [cópia arquivada da coleção](/rafael-mansurov/collection-2026-05-19.json), o apelido russo “телега” aparece ao lado do nome da camada `Icon/Social/Telegram`. Quando um arquivo do [Figma](../../logos/design/figma/) tem dezenas de ícones minúsculos, um nome descritivo ajuda a localizar a camada certa.

## Um logotipo pode ter várias versões

Um ícone quadrado cabe bem em um botão de contato. O mesmo ícone pode destoar em uma fileira de parceiros com vários logotipos compridos. Eu queria comparar as duas versões e escolher a que funcionasse melhor no layout.

Criei uma página para cada marca e reuni nela as variantes. Dá para comparar as proporções, escolher entre o símbolo e o logotipo completo, mudar a cor e baixar o arquivo. Quando acrescento uma versão, ela fica no mesmo endereço.

:::widget logo-full
social/telegram
travel/aviasales
:::

Até para contar os logotipos precisei tomar uma decisão. A lista incluía itens que eu ainda pretendia adicionar. Em [20 de maio, corrigi o contador](https://github.com/arturablyazov5-glitch/trace-logos/commit/7c485dfee65) para considerar apenas os itens disponíveis. O [catálogo de 31 de maio](https://github.com/arturablyazov5-glitch/trace-logos/blob/5a811f14a514ef2ba98b9043c150f00dd8b86829/logos.json) tinha 440 registros. Só 288 estavam disponíveis para download.

Separei os dados por categoria. Cada registro contém um nome, grafias alternativas, o caminho do arquivo e, quando disponível, o endereço da fonte. Uso esses registros no site e no [catálogo público para desenvolvedores](/logos.json). Quando um logotipo muda, atualizo o registro e a arte. Na próxima vez que gero o site, a alteração chega a todas as páginas correspondentes.

![O catálogo passou de 84 ícones em 19 de maio para 2.161 logotipos em 25 de dezembro de 2026](/assets/blog/trace-logos-case/catalog-pt-br.svg "Registros do catálogo em diferentes datas de 2026. Entre 10 e 25 de novembro, o número de logotipos disponíveis passou de 819 para 1.507.")

O maior salto aconteceu quando [adicionei 688 logotipos em 25 de novembro](https://github.com/arturablyazov5-glitch/trace-logos/blob/2c2b68f4503c411e17a5def3f6b76779cd621d01/logos.json). Se contasse os arquivos, teria incluído as variantes de cor e as miniaturas. Usei os [registros do catálogo em diferentes datas](/assets/blog/trace-logos-case/catalog.csv) e a [resposta do servidor MCP de 25 de dezembro](/assets/blog/trace-logos-case/mcp-catalog.json). O servidor informou que havia 2.161 logotipos e 1.918 [emojis](../../emoji/). O gráfico só considera os logotipos.

## Por que criei uma página para cada logotipo

A busca por apelido funcionava quando eu já estava no catálogo. Quem vinha de um buscador tinha digitado o que procurava antes de chegar ao site. Se eu mandasse essa pessoa para a página inicial, ela teria de digitar tudo de novo.

Em [27 de maio, acrescentei páginas para os logotipos e as categorias](https://github.com/arturablyazov5-glitch/trace-logos/commit/bcf2516c2bec33bce2f3c956e3569805968fb523). A [página do Telegram](../../logos/social/telegram/) reúne o logotipo, as variantes e os controles de exportação. Um designer pode enviar o link diretamente ao colega que precisa do arquivo.

Quem trabalha em uma página de pagamento talvez prefira uma [coleção de logotipos de meios de pagamento](../../collections/payment-systems/). Se o tamanho mudar na hora de colar a imagem, pode ser útil consultar as [instruções para inserir um vetor](../kak-vstavit-logotip-v-figma/). Criei links entre as páginas de cada marca, as coleções e os guias para facilitar a passagem de uma tarefa à outra.

### O que o robô de busca encontra

Gero o HTML de cada endereço durante a compilação do site. A resposta do servidor já traz o título, a descrição, o cabeçalho e os links dos arquivos. Dá para conferir o código-fonte da página com o JavaScript desativado.

Cada versão do site tem uma URL `canonical` própria e os links `hreflang` conectam as traduções. Descrevo a imagem nos dados estruturados e incluo as páginas dos logotipos e as imagens no [mapa do site](/sitemap.xml). Durante a compilação, verifico se há URLs duplicadas, páginas sem título e referências a arquivos inexistentes.

Também acompanho os relatórios dos buscadores. O [Google Search Console](../../logos/search/google/) marcou algumas páginas como “Detectada, mas não indexada no momento”. O buscador conhecia aquelas URLs, mas ainda não as tinha incluído no índice. Em 12 de outubro, recebi a confirmação de que 1.892 páginas haviam passado pela validação daquele problema.

![Aviso de validação de 1.892 páginas de trace-logos.ru](/assets/blog/trace-logos-case/indexing.png "Trecho do e-mail do Search Console de 12 de outubro de 2026. Esse número se refere a uma verificação específica. O total de páginas indexadas varia.")

## Como cresceu o tráfego orgânico

Instalei o [Yandex Metrica](../../logos/ads/yandexmetrika/) em [12 de junho de 2026](https://github.com/arturablyazov5-glitch/trace-logos/commit/ffc464cf6fa). Comparei cinco meses completos, de 1º de julho a 30 de novembro. Nesse período, o site recebeu 118.194 visitas, **90.921 delas vindas da busca orgânica**.

![Visitas mensais vindas dos buscadores de julho a novembro de 2026](/assets/blog/trace-logos-case/organic-pt-br.svg "Em novembro, o Metrica registrou 11,6 vezes o volume de visitas orgânicas de julho. Os dados de junho e dezembro cobrem apenas parte de cada mês.")

| Mês | Todos os buscadores | Yandex | Google |
| --- | --- | --- | --- |
| Julho | 2.562 | 2.409 | 142 |
| Agosto | 11.980 | 11.254 | 694 |
| Setembro | 21.190 | 17.469 | 3.597 |
| Outubro | 25.401 | 21.473 | 3.661 |
| Novembro | 29.788 | 24.167 | 5.231 |

A primeira coluna numérica inclui os demais buscadores, responsáveis por 390 visitas em novembro. As 29.788 visitas daquele mês vieram de 25.843 visitantes. Usei a atribuição ao último clique, o horário de Moscou e o filtro de robôs. No [CSV dos cinco meses](/assets/blog/trace-logos-case/organic.csv), visitas e visitantes aparecem em colunas separadas.

Outubro me chamou a atenção. O total de visitas caiu de 33.695 em setembro para 30.772 em outubro. Os acessos diretos passaram de 10.666 para 2.996. Mesmo assim, o número de visitas orgânicas cresceu em 4.211. Só o [Yandex](../../logos/search/yandex/) respondeu por 4.004 dessas visitas adicionais. Se olhasse apenas para o tráfego total, eu poderia ter deixado passar o crescimento nas buscas.

### Por onde as pessoas entravam no site

Examinei [todas as páginas de entrada da busca orgânica](/assets/blog/trace-logos-case/entries.csv) nos 28 dias de 27 de novembro a 24 de dezembro de 2026. Das 29.945 visitas vindas dos buscadores, **21.994, ou 73,4%, começaram na página de um logotipo**. Só 173 começaram em uma página inicial.

![As páginas de logotipos receberam 21.994 entradas pela busca. Os artigos receberam 4.087, as coleções 962, as demais páginas 2.729 e as páginas iniciais 173.](/assets/blog/trace-logos-case/entries-pt-br.svg "Páginas de entrada no Metrica. As demais páginas incluem ferramentas, emojis e seções do catálogo. Os percentuais foram arredondados.")

Agrupei os caminhos por tipo de página em todos os idiomas. Só a [página do Max em russo](https://trace-logos.ru/logos/social/max/) recebeu 1.623 entradas. Outras 1.024 visitas começaram no meu [guia de emojis personalizados](https://trace-logos.ru/blog/kak-sdelat-svoi-emodzi-v-telegram/), 521 na [coleção de aplicativos de mensagens](https://trace-logos.ru/collections/messengers-social/) e 475 na [ferramenta de remoção de marca-d’água](https://trace-logos.ru/tools/watermark/).

![Páginas de entrada da busca orgânica no Yandex Metrica de 27 de novembro a 24 de dezembro de 2026](/assets/blog/trace-logos-case/metrika-organic-entry-pages.png "A tabela abaixo do gráfico mostra 29.945 visitas orgânicas. As 37.318 visitas no topo incluem todas as fontes naqueles 28 dias. Ao agrupar as URLs por caminho, a página do Max passa de 1.622 para 1.623 visitas.")

Agora, quando testo o site, abro a página de um logotipo em uma aba nova. Quem chega ali talvez nunca tenha visto a página inicial. Será que dá para entender de primeira como selecionar uma variante e copiá-la para o layout?

## Por que os dois relatórios traziam números diferentes

Os buscadores contam os cliques nos resultados. Minha ferramenta de análise mede visitas. Em novembro, por exemplo, o [Metrica](../../logos/ads/yandexmetrika/) atribuiu 5.231 visitas ao [Google](../../logos/search/google/), enquanto o buscador registrou 5.655 cliques na pesquisa na Web.

A diferença foi maior no [Yandex](../../logos/search/yandex/). O [relatório do Webmaster](/assets/blog/trace-logos-case/yandex.csv) registrou 759.262 impressões e 35.809 cliques em novembro. A ferramenta de análise do site atribuiu 24.167 visitas a esse buscador no mesmo mês. Uso uma única ferramenta para medir as visitas. Para estudar as consultas e as páginas, recorro aos relatórios de cada buscador.

![Cliques diários na busca segundo o Yandex Webmaster](/assets/blog/trace-logos-case/webmaster-search-clicks.png "O Yandex Webmaster registrou 117.809 cliques de 19 de maio a 22 de dezembro de 2026. As primeiras impressões apareceram em 11 de junho.")

### Quais consultas trouxeram visitantes do Google

Comparei quatro meses completos, de agosto a novembro de 2026, seguindo as datas do Search Console no fuso horário do Pacífico. Em outubro, os cliques na pesquisa na Web caíram 3,6% em relação a setembro. Em novembro, subiram 38,4% em relação a outubro.

![Agosto, 759 cliques. Setembro, 4.237. Outubro, 4.085. Novembro, 5.655.](/assets/blog/trace-logos-case/search-pt-br.svg "Totais mensais calculados a partir dos dados diários do Search Console. Uma mesma pessoa pode clicar várias vezes.")

| Mês de 2026 | Impressões | Cliques | Cliques por 100 impressões |
| --- | --- | --- | --- |
| [Agosto](/assets/blog/trace-logos-case/aug.png) | 55.829 | 759 | 1,36 |
| [Setembro](/assets/blog/trace-logos-case/sep.png) | 354.184 | 4.237 | 1,20 |
| [Outubro](/assets/blog/trace-logos-case/oct.png) | 286.151 | 4.085 | 1,43 |
| [Novembro](/assets/blog/trace-logos-case/nov.png) | 352.798 | 5.655 | 1,60 |

Os links da tabela abrem trechos dos e-mails mensais. O e-mail de setembro mostra cerca de 4.450 cliques. A soma da [exportação diária](/assets/blog/trace-logos-case/search-daily.csv) daquele mês dá 4.237. Não consegui determinar o motivo da diferença, por isso usei os dados diários em toda a [comparação mensal](/assets/blog/trace-logos-case/search.csv). Os exemplos de páginas e consultas a seguir vêm dos e-mails.

Duas coleções lideraram o [relatório de agosto](/assets/blog/trace-logos-case/aug-pages.png). A de logotipos de marketplaces recebeu 28 cliques e a de bancos russos, 26. As duas páginas resolvem a necessidade que me levou a reunir os ícones. Em uma única visita, dá para baixar vários logotipos para a mesma seção de um site.

Em [setembro](/assets/blog/trace-logos-case/sep-pages.png), meu [guia de símbolos e emojis para nomes de usuário](https://trace-logos.ru/blog/simvoly-i-emodzi-dlya-nika/) liderou com 417 cliques. Em [outubro](/assets/blog/trace-logos-case/oct-pages.png), esse número caiu para 226. Enquanto isso, a [página do Claude](/en/logos/ai/claude/) em inglês ganhou 85 cliques e chegou a 132.

Em [novembro](/assets/blog/trace-logos-case/nov-pages.png), essa página recebeu 313 cliques. A [página do Max](https://trace-logos.ru/logos/social/max/) em russo recebeu 125. Entre as [consultas de novembro](/assets/blog/trace-logos-case/nov-queries.png), encontrei `claude icon ico` e `claude ico file`, com 25 e 20 cliques, respectivamente.

Essas consultas me deram uma boa maneira de testar a interface. Se alguém especifica um formato na busca, precisa ver de imediato se o site oferece aquela opção. Verifico se é fácil encontrar o comando de exportação ao lado da imagem. Nenhum dos relatórios mostra quais desses visitantes chegaram a baixar um arquivo ICO.

![Gráfico de desempenho do Google Search Console com cliques e impressões na pesquisa na Web](/assets/blog/trace-logos-case/gsc-performance.png "Pesquisa na Web de 19 de maio a 23 de dezembro de 2026, no horário do Pacífico. O relatório mostra cliques, impressões, taxa de cliques e posição média.")

A soma dos [dados diários](/assets/blog/trace-logos-case/search-history.csv) desse período chega a 22.312 cliques e 1.528.659 impressões. A primeira linha disponível é de 9 de junho. A exportação não contém registros anteriores.

Em dezembro, recebi um [aviso de 7.000 cliques em 28 dias](/assets/blog/trace-logos-case/december.png) datado de 18 de dezembro de 2026. Como parte desse intervalo cai em novembro, deixei o dado fora do gráfico mensal.

### Uma ferramenta para fotos quase alcançou o logotipo com mais cliques

Também comparei [dois períodos consecutivos de 28 dias](/assets/blog/trace-logos-case/web-28d.csv). O site recebeu 4.741 cliques na pesquisa na Web de 29 de outubro a 25 de novembro de 2026 e 8.679 de 26 de novembro a 23 de dezembro. A página de remoção de marca-d’água me surpreendeu. Passou de 2 cliques para 442. Nos mesmos períodos, a [página do Claude](/en/logos/ai/claude/) em inglês passou de 264 para 472.

Essa comparação me ajuda a decidir o que desenvolver em seguida. Quem já tem uma imagem pode precisar de ajuda para editá-la.

## Por que o mesmo SVG se comportava de duas formas no layout

Em junho, eu tinha dois botões com o texto “Copiar SVG”. No catálogo, eu preparava o vetor para colar no [Figma](../../logos/design/figma/). O botão na página individual tratava o arquivo de outro jeito.

A [correção de 9 de junho](https://github.com/arturablyazov5-glitch/trace-logos/commit/4a7e6c98181ff94785931c2fd4826b931b2b9771) mostra como acrescentei um nome à camada e defini as dimensões. Para um ícone quadrado, usei 32 × 32 pixels. Para um logotipo horizontal, fixei a altura em 24 pixels e calculei a largura com base na proporção original. Forçar um logotipo comprido a caber em um quadrado deformaria a imagem antes mesmo de o designer colá-la.

Outro problema envolvia espaços nos nomes dos arquivos de imagem. Em [10 de outubro, corrigi a codificação das URLs](https://github.com/arturablyazov5-glitch/trace-logos/commit/763e7d61853eed92c4031392143d0dfcce800a12) no mapa do site, nos dados estruturados e no código de incorporação. É fácil deixar esse tipo de erro passar quando se olha só para a imagem na página.

## Como levei o catálogo às ferramentas de design e ao chat

Para copiar um logotipo, eu ainda precisava alternar entre o navegador e o arquivo de design. Em 31 de maio, registrei a [primeira versão do plugin](https://github.com/arturablyazov5-glitch/trace-logos/commit/bf1a3b6932a) no repositório. [No dia seguinte](https://github.com/arturablyazov5-glitch/trace-logos/commit/49bb94e1c2e5747f3c843252815b02dbf23117b2), trabalhei na visualização das imagens, no recurso de arrastar os arquivos para a tela de edição e na troca de cores. O [plugin do Figma](../../tools/figma-plugins/trace-logos/) permite escolher uma variante dentro do próprio arquivo de design.

Os desenvolvedores trabalham em outro ambiente. Em outubro, criei um [pacote de linha de comando e uma extensão para o VS Code](../../developers/). Basta digitar `npx trace-logos search telegram` no terminal para encontrar o registro. As duas ferramentas leem o mesmo catálogo, por isso posso acrescentar um logotipo sem atualizar a extensão.

Em dezembro, conectei um [servidor MCP](../../mcp/) à biblioteca para que um agente pudesse buscar arquivos a partir de um pedido no chat. Para testar, usei o apelido russo “телега” e o nome em inglês. As duas consultas retornaram `logos/social/telegram`. A lista de variantes identificou o logotipo horizontal e os formatos disponíveis. Esta é a [resposta de 25 de dezembro](/assets/blog/trace-logos-case/mcp-search.json).

Às vezes, a única pista que tenho é o site de um parceiro. Criei uma [busca de logotipos por URL](../../tools/logo-finder/) que consulta primeiro o catálogo e, se necessário, procura a imagem no site. Para a [Aviasales](../../logos/travel/aviasales/), um único endereço me dá acesso ao símbolo e ao logotipo completo.

![Duas versões de um logotipo encontradas pelo endereço do site](/assets/blog/logo-finder/pt-br.webp "A ferramenta de busca de logotipos oferece controles de download separados para cada resultado.")

Contei esse exemplo no meu [guia para encontrar um logotipo em um site](../kak-skachat-logotip-s-sajta/).

## Como conto downloads e cópias

### Em que os visitantes da busca clicaram

Voltei às mesmas 29.945 visitas orgânicas de 27 de novembro a 24 de dezembro de 2026. Dessa vez, consultei o relatório de conversões do [Metrica](../../logos/ads/yandexmetrika/) para dois botões.

| Botão | Visitas com clique | Parcela das visitas | Cliques |
| --- | --- | --- | --- |
| Copiar SVG | 2.955 | 9,87% | 4.646 |
| Baixar SVG | 463 | 1,55% | 1.116 |

Em quase uma a cada dez visitas orgânicas, alguém clicou em “Copiar SVG”. As visitas com clique em copiar foram 6,4 vezes mais frequentes que as visitas com clique em baixar. Por isso, verifico o que de fato aparece na tela de edição depois de colar. O clique por si só não confirma que a imagem foi colada ou que a transferência do arquivo deu certo.

Transcrevi os [números da tabela](/assets/blog/trace-logos-case/svg-goals.csv) da interface do Metrica. Uma pessoa podia clicar várias vezes ou usar os dois botões em uma só visita. Por isso, apresento os percentuais separadamente.

### Downloads e cópias de todas as fontes de tráfego

Registro separadamente no [Supabase](../../logos/dev/supabase/) os downloads, as cópias para a área de transferência e as cópias do código de incorporação. Enquanto escrevia este estudo de caso, comparei o total do painel com a divisão por formato. O painel mostrava 142.843 exportações. Contar todas como downloads inflaria o resultado.

![Painel com 142.843 exportações no total](/assets/blog/trace-logos-case/exports.png "Relatório interno de 25 de dezembro de 2026 às 03:13, no horário de Moscou. O acumulado inclui registros históricos, por isso a lista difere do catálogo atual.")

Até aquele momento, contei **113.530 downloads de arquivos e 28.379 cópias de SVG ou PNG para a área de transferência**. Excluí 933 cópias de código de incorporação e uma cópia de símbolo. Restaram 141.909 downloads e cópias de logotipos. É possível conferir a [divisão por formato](/assets/blog/trace-logos-case/exports.csv). O contador não registra a data exata em que começou a coletar os dados.

Cerca de uma em cada cinco ações foi uma cópia para a área de transferência. É por isso que testo a colagem em um layout com o mesmo cuidado com que testo o download. Dividir essas ações pelos cliques da busca daria uma taxa de conversão enganosa. O contador inclui todas as fontes de tráfego e cobre um período diferente.

## O que levo para os projetos dos meus clientes

Quando conversamos sobre um novo site, peço um exemplo real de busca feita por um cliente e pergunto de que resultado ele precisa. Suponha que ele queira um desenho técnico e saiba o código da peça. Abro a página da peça no celular, escolho o modelo certo e tento baixar o desenho. Se tiver de digitar o código de novo, já encontrei algo para corrigir.

Eu mediria separadamente as entradas pela busca orgânica e as visitas em que houve download de um desenho. Depois do lançamento, poderia investigar em que ponto as pessoas param. É o mesmo teste simples que deu origem ao catálogo. Eu queria digitar uma palavra familiar e colar o ícone certo no meu layout.

Para quem está planejando um site, aqui explico [como trabalho com meus clientes, em russo](/rafael-mansurov/#cooperation).