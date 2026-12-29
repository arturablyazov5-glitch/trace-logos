---
title: Design sustentável na web. Como medir e reduzir a transferência de dados
description: Meça o volume de dados transferidos na primeira visita e nas seguintes. Use um catálogo de exemplo para priorizar ajustes no cabeçalho, nos cartões de produtos e na galeria.
tags: Design, Otimização, Web
---
O logotipo do cabeçalho do site pesa 300 KB. Uma desenvolvedora encontrou o original em vetor de 10 KB. Com cem mil visualizações de página por mês, quanto a troca economiza em dados? A resposta “29 GB” só vale se cada visualização exigir que a imagem inteira seja baixada pela rede.

Abra um segundo produto na mesma loja. O cabeçalho ainda está lá, mas o navegador pode ter recuperado a imagem da memória. Enquanto isso, vinte novas miniaturas apareceram sob a foto do produto. Enquanto o designer limpa os caminhos do logotipo, o comprador baixa uma exibição inteira de mercadorias. Uma gravação de uma viagem de compras pode ajudá-lo a decidir o que enfrentar primeiro.

## O que medir no seu site

O web design sustentável começa com uma pergunta sobre recursos. Para alguém escolher um produto, um servidor armazena e serve fotografias, a rede carrega dados e um dispositivo decodifica imagens e desenha a página. Podemos eliminar um pouco desse trabalho. Um comprador que verifica o tamanho de uma bota provavelmente tem pouco uso para um vídeo sobre a criação de cada par nas recomendações.

Cada parte do sistema tem seus próprios custos. No navegador você pode ver quais arquivos solicitou e quantos bytes recebeu. No servidor você pode contar quantas vezes gerou a mesma miniatura. Em um telefone você pode verificar se um clipe continua tocando depois que alguém passa por ele. Nenhum contador único cobre todas as três observações.

Vamos começar com a transferência de dados. É fácil de medir antes e depois de uma mudança na mesma máquina. Um log do navegador não pode dizer onde um data center obteve sua eletricidade, quanta energia foi usada para esfriar ou quanto da carga compartilhada da rede atribui a uma visita. O nosso resultado será de kilobytes para uma seleção de produtos. Estimar emissões exigiria um modelo separado com suposições explícitas.

Escreva uma tarefa de teste que um colega pode repetir. Suponha que um comprador abra o catálogo de um marcador, escolha um par de botas marrons, verifique o gráfico de tamanho, volte e abra um segundo par. Eles precisam de um close-up da sola apenas para o segundo par. Pare de gravar lá. Todas as figuras abaixo são ilustrativas. Substituir leituras do seu navegador como você vai.

## Como registrar a primeira visita sem interferir na segunda

Abra as ferramentas de desenvolvimento em [Chrome](../../logos/search/chrome/) antes de visitar o site. No painel Rede, ligue Preserve log para mover para outra página mantém linhas anteriores. Grave a largura da janela, zoom, densidade de pixels e tipo de conexão. Se o site exibir seleções aleatórias, escolha uma seção com um conjunto estável de produtos para este teste.

Comece em um novo perfil sem visitas anteriores a esta loja. Deixe Desativar cache sem controle. O navegador buscará arquivos na primeira página e poderá reutilizá-los durante a compra. Uma corrida separada com cache desativado pode ajudar no diagnóstico. Deixe-o desativado durante toda a viagem e você criará uma série artificial de primeiras visitas.

Observe quando cada ação começa e termina. Na parte inferior do painel, verifique a transferência total sem filtro. Em seguida, selecione imagens e verifique sua participação. A referência do painel [Referência do painel de rede](https://developer.chrome.com/docs/devtools/network/reference/) descreve colunas, filtros e a barra de resumo. A filtragem altera os números na parte inferior, portanto, observe quais solicitações você estava olhando ao lado de cada número.

Encontre o arquivo de cabeçalho. Compare o endereço completo na primeira e segunda páginas, o status da resposta e a coluna Tamanho. Um rótulo de cache de disco ou memória explica por que um logotipo apareceu na tela sem transferir nenhum bytes de imagem. Uma resposta 304 significa que o navegador entrou em contato com o servidor para verificar e pode reutilizar uma cópia salva. Os headers ainda viajavam pela rede.

:::tip Se não encontrar a linha do logotipo
Selecione a imagem na página com o inspetor. Veja se ele tem um endereço separado. O SVG em linha vem com o HTML. Uma imagem codificada como um URL de dados pode viver dentro de uma folha de estilo. Alterne para o documento correspondente e verifique o tamanho da transferência. A mesma marcação em linha repetida em vários documentos viajará com cada um deles.
:::

Agora limpe a lista de pedidos no painel, mantendo os dados do site no navegador. Comece a rota novamente com uma visita regular do marcador. Faça as mesmas paradas e abra a mesma fotografia. Evite uma recarga difícil. Agora você tem duas gravações para ajudar a separar downloads únicos dos custos recorrentes.

## Quanto se economiza ao trocar uma imagem

Voltar para a imagem de cabeçalho de 300 KB. Para simplificar, usaremos unidades decimais e contaremos apenas corpos de resposta transferidos. Suponha que ambos os arquivos permaneçam no cache igualmente longos, o navegador os solicita nas mesmas circunstâncias e o tamanho do vetor já reflete a compressão de transferência. Cada download completo economiza 290 KB.

| O que aconteceu durante o mês | Transferências completas | Diferença |
|---|---|---|
| Um download em cada página | 100,000 | 29 GB |
| Um download por cinco visualizações | 20,000 | 5,8 GB |
| A maioria dos visitantes retornou com uma cópia salva, deixando cinco mil downloads completos | 5,000 | 1,45 GB |

Qual linha chega mais perto da sua loja? Duas gravações locais não podem dizer. Peça à equipe dados agregados para o mesmo mês por URL da imagem, tamanho da resposta e status. Se uma rede de entrega de conteúdo serve os arquivos, obtenha dados do lado que responde aos visitantes. Um servidor de origem pode enviar uma cópia para um nó intermediário que atende muitos compradores.

![Economia de dados com 100.000, 20.000 e 5.000 downloads](/assets/blog/ekologichnyj-veb-dizajn/example.webp "Cada download completo economiza 290 KB. São necessários 100.000 downloads completos para economizar 29 GB.")

Separe respostas completas comuns de respostas sem um corpo. Se o servidor fornecer vários tamanhos ou formatos em uma URL, compare os volumes reais para cada grupo. Sem estatísticas, mantenha vários cenários no cálculo. Por vezes, você pode escolher entre tarefas apenas por saber quantos downloads trariam o seu nível de benefícios.

Digamos que vinte miniaturas de recomendação pesam 45 KB cada. Nas dimensões certas, cada uma levará 16 KB. Carregar a linha inteira economiza 580 KB. Isso é exatamente duas economias de logotipo de 290 KB. Se os compradores baixarem a linha inteira dez mil vezes por mês, o resultado corresponde à substituição do logotipo na segunda linha da tabela.

Mas a gravação do telefone mostra apenas quatro miniaturas. O resto está esperando por alguém para rolar. Multiplicar 580 KB pela contagem de visualização do produto repetiria nosso erro original. Adicione as transferências reais de miniaturas individuais. Com quatro downloads completos você economiza 116 KB por visualização. Agora vale a pena verificar quantos compradores chegam a essa linha e quais fotos chegam muito cedo.

## Onde se escondem os originais em um catálogo

Ordenar imagens por tamanho transferido. Abra o mais pesado e encontrá-lo na página. Em nosso exemplo, uma foto de 2.400 pixels de largura da sola fica em uma tira abaixo da imagem principal. Ele exibe a 80 CSS pixels de largura. Clicar abre um close-up, então o desenvolvedor decidiu usar um arquivo em ambos os lugares.

Prepare uma miniatura de teste com 160 pixels de largura para uma tela com dois pixels físicos por pixel CSS. Deixe o arquivo grande carregar quando alguém abrir o close-up. Repita a viagem. Na primeira página de produto o comprador agora recebe apenas a pequena imagem única. No segundo eles baixam os dois arquivos. Descubra com que frequência o download extra vale a pena.

Suponha que o original seja 600 KB e a miniatura seja 20 KB. Dez compradores de cem expandem a foto. O arranjo anterior levou 60 MB para cem primeiras visitas à página do produto. O novo leva 2 MB para miniaturas e 6 MB para dez originais. Se cada comprador abrir a foto, no entanto, o total se torna 62 MB com uma espera extra em clique. A decisão depende da frequência com que as pessoas tomam essa ação.

Para ver qual imagem o navegador escolheu entre as opções disponíveis, inspecione a propriedade `currentSrc` do elemento de imagem. Compare o URL com a entrada do painel. Se uma tela estreita ainda tiver uma imagem ampla, verifique a descrição em `sizes` contra a largura real da coluna. Corrigir o descompasso primeiro. É mais fácil [comparar WebP com outros formatos](../chto-takoe-webp/) em dimensões iguais.

Trate a imagem principal visível na chegada de forma diferente. O carregamento preguiçoso pode atrasar o momento em que os compradores podem ver as botas. Pergunte a um participante do teste quando eles poderiam dizer o material e escolher uma cor. Gravar esse ponto ao lado do tamanho da transferência. Salvar dados ajuda a pouco se detalhes borrados forçar alguém a abrir um close-up de cada par.

### Por que uma imagem é baixada duas vezes

O log de um único produto pode conter duas imagens com endereços diferentes e conteúdo idêntico. Expanda a coluna Iniciador primeiro. Ajuda a identificar o documento ou script que desencadeou o pedido. No nosso exemplo, o HTML inicial continha uma foto de um par preto. Após o carregamento, um script restaurou a seleção do comprador e substituiu o par marrom. O comprador notou apenas a segunda foto.

Teste essa explicação com um perfil limpo e depois de selecionar uma cor. Se o segundo pedido aparecer apenas em uma visita de retorno, tente armazenar a cor selecionada no URL do produto e mostrar a foto correspondente imediatamente. Abra o link de favoritos e verifique se a cor correta permanece. Esta mudança também ajuda as pessoas a compartilhar um link para um par específico com a família ou amigos.

Um sintoma semelhante pode ter uma causa diferente. A página pede uma imagem grande com antecedência e o navegador escolhe mais tarde uma menor de um conjunto responsivo. Encontre a dica de pré-carga no documento original. Em uma página de teste, alinhe-a com a seleção de tamanho ou remova-a e meça novamente. Compare o tempo em que a fotografia principal aparece. A dica pode ter ajudado telas largas, então repita o experimento em uma também.

## Quando voltar ao logotipo

Olhe para as URLs do mesmo emblema no cabeçalho e rodapé. Em nossa loja fictícia, eles têm nomes diferentes porque duas pessoas os exportaram de forma independente. Compare os desenhos, margens e cores em relação aos dois fundos primeiro. Se o conteúdo corresponder, use um endereço compartilhado para ambos os locais. Verifique o registro novamente após a mudança. O armazenamento e a revalidação dependem de [configurações de cache HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching).

Se a imagem receber um novo endereço em cada visita por causa de um carimbo de data e hora atual, discuta uma versão vinculada ao conteúdo do arquivo com seu desenvolvedor. Um logotipo atualizado receberá um novo endereço. Páginas salvas há muito tempo ainda podem se referir à antiga. Verifique onde mais o arquivo está em uso antes de removê-lo do servidor.

Para geometria simples, compare [SVG e PNG](../svg-ili-png-dlya-logotipa/). Obtenha os caminhos originais do designer. Incorporar uma fotografia pesada em SVG mantém os dados da foto dentro dele. Abra o arquivo vetorial como texto e procure imagens incorporadas. Quando as descrições de caminho longas forem responsáveis pela maior parte do arquivo, tente [otimizar o SVG](../kak-optimizirovat-svg/) em uma cópia.

Compare as letras, máscaras e bordas menores em fundos brancos e escuros. Se a textura ou um requisito de plataforma exigir artes raster, consulte [como reduzir o tamanho PNG](../kak-umenshit-ves-png/) preservando o design visível. Compare o que o navegador realmente recebeu pela rede. A compressão do servidor pode alterar a classificação que você obteria olhando para os tamanhos de arquivo na pasta de um designer.

O [Catálogo Trace Logos](../../logos/) ilustra esta divisão de trabalho. Apresentamos pequenas pré-visualizações na grelha e mantemos os arquivos originais disponíveis para download. Abra a grade primeiro, depois uma marca individual, e observe os pedidos. Repita o experimento em sua loja com a grade do produto e um close-up. Isso mostra exatamente quando os compradores gastam dados em detalhes.

:::warning O que fica fora da tabela
O mesmo volume de transferência pode ocultar diferentes quantidades de trabalho no dispositivo. Compare um pôster estático com reprodução automática de um vídeo que já foi baixado. Deixe a página aberta após a rolagem e verifique a reprodução e a atividade da CPU. Se o clipe continuar jogando fora da vista, teste uma versão clique para jogar. Grave isso como uma observação separada.
:::

### Qual arquivo revisar primeiro numa página com capa e ícone

Pesamos dois ativos do nosso blog e catálogo. A capa 1200 × 675 do nosso [artigo WebP](../chto-takoe-webp/) leva 115.582 bytes no disco. O [ícone vetorial VK](../../logos/social/vk/) leva 409 bytes. Aparar 1% da capa economiza cerca de 1.156 bytes, quase três vezes o tamanho de todo o ícone.

Agora imagine que a capa está em cache e a página adiciona uma string aleatória à URL do ícone em cada visita. Na próxima visualização da página, uma URL estável pode salvar uma transferência. Rotule suas medidas. O tamanho de uma pasta de ativos, uma primeira visita e uma visita repetida respondem a perguntas diferentes.

## Como preservar as melhorias quando a coleção mudar

Dê ao editor uma página de produto de amostra com dimensões marcadas para a grade, galeria e vistas de zoom. Identifique o original de cada imagem e os detalhes que as pessoas precisam ver na versão pequena. Para nossas botas, essas são as costuras no dedo do pé, textura de couro e cor de renda. A próxima coleção terá suas próprias características distintivas, então o editor precisa de uma maneira de comparar versões.

Defina um limite para uma viagem específica usando os resultados de um teste bem-sucedido. Diga que após as mudanças, a navegação de dois pares levou 2,4 MB em uma primeira visita e 400 KB em uma repetição. Registre qual telefone você usou e qual foto você ampliou. Um único número sem essas condições dirá pouco a um colega em um mês.

Quando a nova coleção for lançada, repita a rota e compare as maiores transferências no topo da lista. Se a fotografia original retornar, abra o modelo do produto. Se apenas visitas repetidas cresceram, comece com URLs e cabeçalhos de resposta. Se o tráfego permaneceu no nível, mas o comprador aumenta o zoom em cada par, olhe as miniaturas juntas. Desta vez, pode valer a pena devolver à fotografia alguns desses kilobytes.