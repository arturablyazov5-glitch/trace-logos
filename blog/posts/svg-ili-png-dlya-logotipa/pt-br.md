---
title: SVG ou PNG para logotipos: qual formato escolher em cada situação
description: Quando escolher SVG ou PNG para um logotipo em sites, apresentações, redes sociais e impressão. Compare os formatos e veja como convertê-los.
tags: SVG, PNG, Formatos
---
Você coloca um logotipo no cabeçalho do site e só depois percebe que ele está borrado no celular. Também pode acontecer o contrário: o logo fica nítido, mas tem dois megabytes e atrasa o carregamento. Os dois problemas podem começar na escolha entre SVG e PNG. Na tela, os formatos parecem iguais, mas eles armazenam a imagem de maneiras diferentes e atendem a usos distintos.

:::note Qual arquivo entregar
Guarde o original editável. Para um site que aceita SVG, entregue as curvas. Para um aplicativo que pede PNG, exporte nas dimensões de destino.
:::

## O que está dentro do arquivo

Para escolher deliberadamente, agarre uma coisa: SVG e PNG armazenam coisas fundamentalmente diferentes. **uma instrução para como desenhar**, as outras lojas **o desenho já terminado**. Tudo o resto vem dessa diferença.

**SVG** (Scalable Vector Graphics) é um arquivo XML de texto com uma descrição matemática das formas: coordenadas de ponto, curvas de Bézier, preenchimentos, traços. Quando um navegador ou editor abre um SVG, ele **computações** Os pixels são novos, então, para o tamanho exato da tela. Assim, uma linha permanece perfeitamente nítida em 16 pixels ou 1600: a instrução é executada em qualquer escala.

**PNG** (Gráficos de Rede Portáveis) funciona da forma oposta. É raster: a imagem é uma grade fixa de pixels, cada uma com a sua cor gravada. A grade é definida uma vez, no tempo de gravação, e nunca muda. Enquanto mostrar o PNG no seu tamanho nativo ou menor, tudo é afiado. Mas amplie- a para além do tamanho em que está a ser feita e o software tem de **inventar** Faltam pixels, adivinhando a cor entre os vizinhos. Daí o "mush" em uma tela boa: um logotipo de 200 pixels esticado para 400, sem nenhum lugar para obter os dados em falta.

Deste par, instrução versus impressão, crescer todas as diferenças práticas que fazem a escolha importa.

## O que isto significa na prática

Uma vez que o SVG armazena uma instrução, ela não perde nada quando está em escala: cada tamanho é calculado do zero. Como o PNG armazena uma grade terminada, ela só pode perder quando ampliada. Essa é a primeira e principal consequência, e o resto do caminho por trás dela.

Uma instrução descreve forma compactamente: "rádio do círculo 45, preencher verde" leva algumas dezenas de bytes, enquanto uma grade de pixel honesto do mesmo logotipo pesa muitas vezes mais. **SVG** logo é geralmente mais leve do que o seu próprio PNG. A instrução também é editável: a cor vive em um separado `fill` valor que você pode mudar sem tocar na forma (como isso é feito em alguns cliques — veja [como alterar a cor de um logotipo](../kak-izmenit-cvet-logotipa/)). **PNG**, a cor é cozida em cada pixel, e recoloração significa repintura.

Mas a impressão tem a sua própria força que a instrução não pode corresponder. O PNG é entendido por literalmente qualquer programa, de um antigo cliente de correio a uma suite de escritório, porque o Raster veio primeiro e tornou- se o denominador comum. O PNG também armazena honestamente o que um vector não consegue capturar numa fórmula: gradientes fotográficos, sombras, texturas complexas. Onde o SVG iria construir uma engenhoca pesada, o PNG simplesmente grava pixels acabados.

A maneira mais limpa de ver tudo de uma vez é uma tabela: aqui as propriedades simplesmente coexistem, então compará-las linha por linha é útil.

| Critério | SVG | PNG |
| --- | --- | --- |
| Tipo | Vetor (formulas) | Raster (pixels) |
| Escala | Sem perdas, qualquer tamanho | Sem perda apenas para baixo; para cima significa borrar |
| Tamanho do arquivo | Normalmente menor para logotipos simples | Maior, especialmente em alta resolução |
| Recoloração | Alterar `fill` valores | Precisa de um editor, repintar pixels |
| Fundo transparente | Sim, nativa. | Sim, via canal alfa |
| Suporte em e-mail e messengers | Nem sempre correcto. | Em todo o lado |
| Edição em [Figma](../../logos/design/figma/)/[Illustrator](../../logos/design/illustrator/) | Completo: forma, nós, cor | Limitado: uma imagem plana, sem objetos separados |
| Animação | Possível (SMIL, CSS) | Não, precisa de GIF ou vídeo |
| Impressão | Sem limites | Falhas acima da resolução nativa |

A tabela mostra o SVG ganhando quase todas as linhas. O que levanta a pergunta lógica: por que manter o PNG se o vetor é objetivamente melhor? A resposta esconde- se na única linha que lê "nem sempre", significando suporte.

## Onde o SVG ganha

Em todos os lugares que um navegador mostra o logotipo, vetor torna-se a escolha óbvia, por exatamente a razão pela qual começamos com. **sítio web** SVG pesa menos e permanece nítido em qualquer tela, Retina incluída: separado `@2x` versões nunca precisam de fiação. **editores** — [Figma](../../logos/design/figma/), Sketch, [Illustrator](../../logos/design/illustrator/) — o vector pode ser separado, recolorado, os seus nós encolhidos; para o trabalho de layout que é o ponto todo do formato. **imprimir** você não pode trabalhar sem vetor: impressão aumenta a imagem para tamanho do banner, e apenas SVG sobrevive sem perdas. Logotipo **animação** (um desbotamento suave, uma rotação, uma mudança de cor) vive dentro do SVG via CSS, sem vídeo separado.

O denominador comum é simples: se a imagem é mostrada por um programa que lê a instrução, entregue- a. O problema começa onde não existe tal programa.

## Onde é necessário PNG

E não existe nos cantos mais conservadores do mundo digital. **E- mail** é o principal: alguns clientes, especialmente corporativos em [Outlook](../../logos/office/outlook/), não renderize SVG em tudo, e o destinatário vê espaço em branco em vez de um logotipo. **Apresentações** no PowerPoint e Google Slides lidar com vetor hit-ou-miss e perder alguns efeitos. **Redes sociais**, quando você envia um avatar ou capa, ainda demanda raster: a plataforma re-comprime o arquivo em seu próprio formato. Finalmente, **logótipos complexos** com gradientes fotorrealísticos e texturas balão em SVG até raster fica mais leve e mais seguro.

![Dois tamanhos de arquivo para o mesmo espaço](/assets/blog/svg-ili-png-dlya-logotipa/example.webp "O logotipo ocupa 160 × 40 pixels CSS. Para uma tela 2×, dobre as duas dimensões do arquivo e mantenha o tamanho de exibição.")

Há também um caso técnico onde PNG permanece a única opção. **imagem terminada**, digamos que um cartão de visualização OG para redes sociais, tudo ao seu redor já é raster, e inserir um vetor não faz sentido.

Nota: em todos estes casos nós tomamos PNG porque o ambiente não pode fazer vetor. Essa é a chave para toda a confusão, e para os erros típicos também.

## Três erros que crescem de um mal-entendido

Quase todos os problemas de formato se resumem a uma coisa: a impressão é usada como mestre, ou o contrário. Daí três deslizamentos clássicos.

:::warning Quando substituir um PNG no site
Compare as dimensões do arquivo com o espaço na tela. Se as bordas ficarem embaçadas, teste o SVG original.
:::

:::warning Confira se o programa aceita SVG
Envie um e-mail de teste e abra a mensagem em outro aplicativo. Se o logo sumir, teste um PNG e confira também o texto alternativo.
:::

:::warning O que acontece ao ampliar um PNG
Se só tiver uma miniatura, peça o original antes de [refazer o desenho em vetor](../kak-perevesti-logotip-v-vektor/). Mudar a extensão não recupera os detalhes.
:::

Todos os três desaparecem se você manter a hierarquia em mente: SVG é o mestre, PNG é derivado dele. E se assim for, conversão deve correr uma maneira.

## Como obter PNG de SVG, e por que não o inverso

A direção certa vai de instruções para impressão. De um SVG você pode renderizar um PNG de qualquer tamanho a qualquer momento e ficar nítido. **SVG** e **PNG** — estão prontos em cada página de logotipo, por isso não é necessária conversão manual. E se você precisar de um PNG de um tamanho incomum, abra o SVG em [Figma](../../logos/design/figma/) ou mesmo no navegador e exportar na resolução necessária: isso dá- lhe uma imagem nítida feita para a tarefa. [«Como converter SVG para PNG e voltar»](../kak-konvertirovat-svg-v-png/).

O caminho inverso, fazendo SVG de PNG, é exatamente o compromisso a evitar. O software não conhece as curvas originais e só pode auto- rastrear os contornos (isto é chamado de rastreamento) ou oferecer redesenhar o logotipo à mão. As primeiras formas complexas de ruínas, o segundo custa dinheiro. É por isso que a regra "manter o mestre no vetor" existe: recuperá- lo do raster é muito mais rápido do que gerar raster do vetor. Se tudo que você tem é um PNG, o resgate está em [«Como converter um logotipo para vetor»](../kak-perevesti-logotip-v-vektor/).

## O que fazer quando o PNG substituiu o mestre

Um caso separado aparece mais frequentemente do que você esperaria: o vetor existiu mas se perdeu. O designer entregou o projeto, seguiu em frente, e a pasta da empresa possui apenas PNGs para o site. Formalmente, o logotipo existe; na prática, a marca perdeu seu mestre e agora atinge um teto de resolução com cada nova tarefa.

A cura começa com a pesquisa, e só depois com o rastreamento. Verifique em ordem: o arquivo de e- mail com o designer, a nuvem da empresa, o kit de imprensa no seu próprio site (o vetor foi frequentemente publicado lá para jornalistas), e os arquivos na loja de impressão que produziu os cartões de visita. O vetor aparece em um desses lugares aproximadamente metade do tempo, e isso supera qualquer redesenho no custo. Enquanto você está nele, guarde o SVG recuperado em algum lugar a próxima mudança de contratante não pode levá-lo embora.

## SVG e PNG não são os únicos formatos

Vale a pena ter em mente que estes dois não esgotam o mundo do logotipo. Nas proximidades, viva o vetor IA, EPS e PDF, usado por designers profissionais e lojas de impressão. Há também o raster JPG, que ao contrário PNG não pode fazer transparência e tão mal se adequa logos, ainda é insubstituível para fotos. Quando cada um é apropriado e como eles diferem de nosso par é colocado em [«Em que formato deve estar um logotipo»](../v-kakom-formate-nuzhen-logotip/).

## O que escolher no final

De volta a esse logotipo embaçado desde o início. O seu problema surgiu de usar uma impressão como mestre: uma grade de pixels terminada foi esticada onde uma instrução era necessária. Mantenha esta hierarquia em mente e a escolha deixa de ser um palpite. **SVG é o mestre**, do qual nasce um PNG de qualquer tamanho. **PNG é a derivada** para ambientes onde o vetor não abre: email, apresentações, algumas redes sociais e logos com efeitos complexos. Em dúvida, pegue SVG: a partir dele você sempre pode obter um PNG, enquanto a estrada de volta é muito mais caro.

Cada logotipo da [Catálogo do logotipo do rastreamento](../../logos/) vem em SVG e PNG de uma vez: mestre e imprimir em um lugar, livre para baixar.
