---
title: O que os downloads revelam sobre a procura por logos?
description: As duas contagens do Trace Logos diferem em 29.313 ações. Veja o que cada uma registra e quais dados faltam para avaliar a popularidade de uma marca.
tags: Downloads, Métricas, Logotipos
---
Quantas vezes as pessoas baixaram logotipos do [Trace Logos](../../logos/design/tracelogos/)? A exportação de 25 de dezembro de 2026 dá uma resposta clara. Foram 113.528 downloads. Abra a seção ao lado no mesmo arquivo, também chamada de downloads, e some os números de cada logotipo. O resultado é 142.841. A diferença chega a quase 30 mil.

Essa segunda seção mostra quais marcas concentram mais ações no catálogo. No nosso levantamento, bastaram 27 itens para ultrapassar metade do total. Se você tiver uma noite para conferir algumas dezenas de arquivos depois de mudar a exportação, vale começar por aí. Para escolher o formato mais procurado de cada marca, faltam dados.

Vamos refazer as contas desde o início. Salvamos um [registro dos contadores de 25 de dezembro de 2026](/assets/blog/skachivaniya-i-spros/data.json). O campo measuredAt indica o horário em UTC, 18 segundos depois da meia-noite. Todos os números deste artigo vêm desse arquivo. As páginas de logotipos e os rankings atualizados a cada nova compilação do site podem mostrar outros valores.

## De onde vieram as 29.313 ações?

O anexo tem dois níveis de agregação. A seção de ações fornece totais separados para arquivos salvos e cópias da área de transferência. Ao preparar a exportação, o programa verifica o formato de cada linha. SVG, PNG, ICO, WebP, PDF, EPS, AI, ICNS e ZIP entram no primeiro total. Duas operações de cópia para SVG e PNG entram no segundo. Os registros se qualificam se o identificador começar com Icon/.

Nesta seção, os downloads mostram 113,528 e copiam outros 28.379. Adicione as duas figuras. Temos 141.907 ações desses tipos conhecidos. Cerca de quatro em cada cinco envolvem arquivos. Se você é responsável pela janela de exportação e decidir se deve manter o botão de cópia em destaque, o instantâneo já dá a você um motivo para incluí-lo no próximo teste.

O contador para ícones individuais tem uma regra mais ampla. Para identificadores com esse mesmo prefixo, o script de compilação adiciona valores em todas as variantes e formatos. Ele ignora a verificação separada contra a lista de nove extensões e duas operações. O código do projeto observa que este contador inclui incorporações também. O instantâneo final perdeu os detalhes das ações individuais.

Agora podemos terminar a subtração. A diferença entre a soma para ícones individuais e downloads de arquivos é de 29.313. As cópias da prancheta representam 28.379 disso. O restante é 934. Sabemos que essas ações chegaram ao balcão mais amplo. Atribuir toda a diferença a uma operação específica sem uma exportação detalhada por formato seria adivinhação.

![Visor mecânico datado de 25 de dezembro de 2026. A soma de 113.528, 28.379 e 934 resulta em 142.841 no contador.](/assets/blog/skachivaniya-i-spros/figure.webp "A parte azul da escala mostra downloads de arquivos e turquesa mostra cópias. A estreita faixa de ouro à direita representa as 934 ações restantes.")

Pare aqui e tente reconstruir uma única linha dos totais. Descobrir por que isso não nos diz também quais afirmações a mesa pode apoiar.

## Quantos arquivos vieram de um único aplicativo de mensagens?

A imagem mostra 10.240 para [Max](../../logos/social/max/). Imagine que temos apenas este contador e os totais acima. Todas as 10.240 ações poderiam ter sido downloads de arquivos? Há espaço para eles em 113,528. Poderia cada um ter sido uma cópia? O total de cópias também é grande o suficiente. Ambos os extremos se encaixam nas figuras visíveis.

Verifique a aritmética. No primeiro cenário, as outras entradas compartilham 103.288 downloads, todas as 28.379 cópias e as restantes 934. No segundo, eles compartilham 113.528 downloads, 18.139 cópias e o mesmo restante. Ambos os cenários deixam 132.601 ações para os vizinhos. Saber o total da maior lista não nos ajuda a escolher entre eles.

:::widget icon-row
social/max
social/telegram
bank/sber
social/vk
market/ozon
:::

Você pode pegar a porcentagem total de downloads e multiplicá-la pela contagem de uma listagem. Com um pouco de arredondamento, você recebe um número inteiro para qualquer participante. Isso atribui a mesma cópia compartilhada a cada listagem. Seria idêntico para [Telegram](../../logos/social/telegram/) e [Sber](../../logos/bank/sber/) Só por causa de como escrevemos a fórmula. Testando essa suposição exigiria linhas de formato separadas para cada marca.

Podemos extrair um pouco mais de informação olhando para um grupo. Pegue as primeiras dez entradas. totalizam 47.020 ações. Em todo o instantâneo, há apenas 29.313 ações fora dos downloads de arquivos. Mesmo que os dez primeiros tenham cada um deles, esse grupo ainda tem pelo menos 16.707 downloads. O limite superior é a soma completa das dez entradas. A gama é ampla, mas ambos os limites vêm diretamente do arquivo sem suposições sobre o comportamento do usuário.

Procure as versões de um mesmo serviço entre os [logotipos de aplicativos de mensagens](../logotipy-messendzherov/) e conte quantas linhas distintas elas ocupam no arquivo. Use esse número para conferir o agrupamento.

## Como 27 linhas somaram metade do total

A nossa próxima pergunta não requer quebra de formato. Queremos saber quanta atividade de catálogo se concentra em algumas entradas. Abra a seção de downloads de nível superior. Cada par tem um identificador interno à esquerda e uma contagem cumulativa à direita. Pegamos apenas esses pares e preservamos as chaves exatamente como escritas. Mantivemos nomes e diferenças semelhantes na capitalização separados.

O instantâneo tem 1.486 chaves. Esse é o número de registros com um contador cumulativo. Um participante ausente do arquivo nunca entra no cálculo. Para todas as ações abaixo, a unidade continua sendo uma chave de exportação. Para medir a cobertura de todo o catálogo, teríamos que combinar as chaves com uma lista de páginas disponíveis na mesma data.

Classificar linhas pelo número à direita em ordem decrescente. Coloque um total de execução na próxima coluna. A primeira linha ganha seu próprio valor. Para cada linha subsequente, adicione sua contagem ao total anterior. Na parte inferior, verifique se há 142.841. Se você acidentalmente incluiu ações também, você encontrará uma grande contribuição extra lá.

| Linhas do topo | Ações acumuladas | Parte do total |
| --- | --- | --- |
| 1 | 10,240 | 7.17% |
| 5 | 30,550 | 21.39% |
| 10 | 46,020 | 32.22% |
| 20 | 64,455 | 45.12% |
| 27 | 71,994 | 50.40% |
| 50 | 85,824 | 60.08% |
| 100 | 103,826 | 72.69% |

Metade do total é de 71.420,5. Na linha 26, tínhamos atingido apenas 71.098. O próximo acrescentou 896 e nos levou. É daí que vem o número de abertura de 27. É menos de 2% das linhas. Se você enviar os primeiros 27 arquivos para verificações manuais, suas chaves realmente representam mais da metade das ações no instantâneo de origem. A sua quota de pedidos futuros permanece desconhecida.

Mais uma diferença ajuda no planejamento. Os 50 primeiros contribuem com 85.824 ações. Os próximos cinquenta juntos somam apenas 18.002. Isso significa uma média de 360 por chave adicional. Se você ainda não tiver verificado um único arquivo transparente ou longa marca tipográfica nesta fase, pode pagar para escolher o próximo lote pela construção da arte.

## Por que a média é 96 e o item do meio tem sete?

Divida todas as ações por 1.486. O resultado é cerca de 96.12. Você pode escolher uma lista aleatoriamente e concluir que suas sete ações significam falha. Verifique o meio da lista ordenada. Com um número par de linhas há duas entradas centrais, números 743 e 744. Ambos os contadores leram sete. Essa é a mediana.

No fundo estão 273 linhas com uma única ação. Um total de 654 linhas tem contagens de um a cinco. Juntos, eles contribuem com 1.449 ações, pouco mais de 1% da soma. Elevar o limite superior para dez e o grupo cresce para 822 linhas. Isso já é mais da metade das chaves, embora juntas tenham contribuído com apenas 2.732 ações, cerca de 1.91% do total.

É fácil confundir duas metades diferentes aqui. Você pode alcançar metade das ações em 27 linhas a partir do topo. Para inspecionar metade das chaves distintas, você precisa de 743 linhas de cada extremidade. A primeira abordagem funciona para verificar arquivos usados com frequência. O segundo ajuda uma equipe editorial a entender a variedade de ativos de origem que ela lida.

Aproveita a [coleção de aplicativos de mensagens](../../collections/messengers-social/). Várias entradas grandes perto do início do instantâneo pertencem a este grupo. A seleção apenas pelo contador combinado pode trazer várias marcas quadradas semelhantes ao lote de teste. A auditoria de logotipo também precisa de uma marca tipográfica, uma versão para um fundo escuro e um arquivo com proporções incomuns. As estatísticas não dão nenhuma garantia de que o seu primeiro lote irá incluí-los.

## O que outra data revelaria?

Até agora, usamos um único instantâneo cumulativo. Não podemos dizer quantas das 273 ações solitárias aconteceram ontem. Considere duas chaves de prática. Um tem mil hoje e os outros duzentos. Há uma semana, o primeiro tinha 995 e o segundo 20. O primeiro ganhou cinco em uma semana e o segundo 180. O primeiro ainda está mais alto na tabela de hoje. Eu enviaria o segundo para uma revisão das mudanças recentes.

Para repetir esse cálculo com dados ao vivo, salve outro instantâneo usando as mesmas regras de contagem. Traga ambas as datas para o mesmo fuso horário. Junte-se a linhas na chave completa. Onde ambos os lados têm um valor, subtrair a contagem mais antiga do mais novo. Reserve quaisquer diferenças negativas e verifique se há mudanças nas chaves ou métodos de contagem. Um sinal de menos por si só dificilmente significa que alguém retornou um logotipo.

Para uma chave que aparece apenas no segundo arquivo, a data inicial é desconhecida. A página pode ser nova. Ele poderia ter usado um nome diferente. A História das versões do logotipo ajuda aqui. Se uma imagem mudou enquanto a chave permaneceu a mesma, as ações antigas permanecem ligadas a ela. Chamar toda a demanda acumulada para o novo desenho seria enganoso.

Mesmo duas datas não nos dão o número de pessoas diferentes. Alguém pode baixar um SVG e depois abrir outra versão e fazer um PNG. O programa registra duas ações de arquivo. Outra pessoa pode salvar um arquivo e usá-lo em vários projetos. Não temos informações sobre o uso subsequente. Dividir a soma pelo número de visitantes não daria a porcentagem de designers que escolheram a marca.

## Que dados faltam para medir a popularidade?

Contagens de ação têm outra limitação que duas datas não podem resolver. Não sabemos quantas vezes as pessoas tiveram a chance de escolher uma marca específica. Compare duas listas de prática ao longo de uma semana. Um apareceu dez mil vezes em uma lista e o outro mil. O primeiro levou a cem salvas e o segundo quarenta. O primeiro tem mais salvas. O segundo tem mais defesas por cem aparições, quatro contra um.

Essa diferença pode determinar o próximo trabalho. Para facilitar a carga do servidor, verifique o tamanho do arquivo servido cem vezes. Para decidir qual marca merece um julgamento mais alto na lista, o segundo já vale a pena olhar. Para esse experimento, também precisaríamos saber as circunstâncias de cada aparição. Uma consulta de nome exato e um encontro casual na página inicial dão diferentes razões para abrir uma lista.

Para o próximo relatório, eu escolheria um lugar no site e uma ação com antecedência. Por exemplo, basta pesquisar os resultados e contar as visitas à página do logotipo de uma linha visível. Cada chave precisa de uma contagem de aparições na lista visível, sua posição e o número de visitas. Compare as entradas que ocupavam posições semelhantes para consultas semelhantes. Downloads da página do logotipo podem ser um próximo passo separado.

Essa abordagem ajuda a investigar um zero. Se ninguém viu a marca, zero visitas nos diz pouco sobre escolha. Se as pessoas o viam com frequência e continuavam abrindo um vizinho, comece com a imagem, nome e rótulo. Uma lista de pessoas abertas e sair antes de salvar apresenta um problema diferente. Um editor pode investigar os formatos disponíveis primeiro. Nosso instantâneo não tem todos esses passos intermediários. Ele ainda pode lidar com uma tarefa para a qual as ações concluídas são suficientes.

## Dá para dizer que cobrimos metade dos downloads?

Suponha que uma equipe editorial possa abrir trinta arquivos manualmente após uma mudança de exportação. Eu pegava as primeiras 27 chaves na mesa e combinava cada uma com a sua lista atual. Para os outros três lugares eu escolheria diferentes casos usando o Guia para entregar logos a uma equipe. Talvez uma composição longa, uma versão leve em um fundo transparente e uma marca com várias imagens incorporadas. Se o primeiro grupo já cobrir esses casos, gaste os três pontos livres em outros recursos.

Dê arquivo salvar e copiar colunas separadas no relatório de teste. Verifique se o arquivo é aberto depois de clicar no botão e o conteúdo da área de transferência colar em um documento em branco. Registre o nome da variante e o formato escolhido. Isso imediatamente informa qual operação produziu um erro. Um único contador agregado na página não tem esse detalhe.

Antes de enviar o relatório, eu riscaria “Cobrimos metade dos downloads”. As 27 primeiras chaves somam 71.994 ações. Vamos repetir a conta das dez primeiras. Descontadas as 29.313 ações de outros tipos, restam pelo menos 42.681 downloads. O máximo é 71.994. A metade dos downloads, 56.764, cai dentro do intervalo. Os dados admitem as duas respostas.

Esta frase se sustenta. “As 27 primeiras chaves concentraram 50,40% de todas as ações com logotipos no levantamento de 25 de dezembro de 2026”.