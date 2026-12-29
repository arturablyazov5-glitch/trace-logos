---
title: Como converter SVG em PNG e o que fazer para passar de PNG a SVG
description: Passo a passo — converter SVG para PNG no navegador, Figma, Photoshop e ferramentas online. Por que o caminho PNG→SVG invertida mal funciona e o que fazer em vez disso.
tags: SVG, Conversão, Como-fazer
---
Você baixou um logotipo no SVG, e o mercado, CRM ou construtor de e- mail aceita apenas PNG. A tarefa parece simétrica: existe um botão "convert" de uma forma, e um de outra também. Na realidade, as duas direções funcionam de forma completamente diferente. O SVG torna-se PNG em dois minutos em qualquer ferramenta, e há exatamente um lugar para errô- lo. O PNG, entretanto, não pode ser transformado automaticamente em SVG — o botão prometendo o contrário é mentir para você. Vamos caminhar ambas as direções e a razão para esta assimetria.

:::note TL;DR
SVG → PNG é trivial: um navegador, [Figma](../../logos/design/figma/), qualquer conversor online. Uma coisa importa — definir o tamanho do pixel adiantado, porque ampliar um PNG terminado é tarde demais. PNG → SVG funciona de forma diferente: o programa **redesenha o arquivo do zero**, adivinhando em contornos, e o resultado só combina com marcas simples de uma cor.
:::

## Por que SVG se transforma em PNG facilmente

A razão reside no que cada formato armazena. SVG possui uma instrução: "desenhe uma curva daqui para cá, preencha com # 21A038". Para produzir um PNG, o programa simplesmente executa essa instrução e escreve o resultado em pixels. A descrição é completa e nada precisa de adivinhação, então qualquer renderizador lida com isso, de um navegador para um utilitário de linha de comando.

Mas a operação tem um momento irreversível. Ao executar a instrução, o programa deve escolher o tamanho para executá- la, e os pixels escritos não podem ser recomputados mais tarde. Daí o erro de conversão real: tomar o tamanho padrão, obter uma imagem 48×48 e depois esticá- la para a largura do banner. Assim, os métodos abaixo diferem principalmente em quão convenientemente você pode definir o tamanho.

## Cinco maneiras de obter um PNG

### 1. Direto no navegador — para um PNG único

Qualquer navegador abre um SVG e pode gravá- lo. Arraste o arquivo para um [Chrome](../../logos/search/chrome/) ou [Firefox](../../logos/search/firefox/) janela, em seguida, clique com o botão direito → "Salvar imagem como...": alguns navegadores oferecem PNG imediatamente.

O método ganha na velocidade, mas o tamanho aqui é governado pela escala na tela. Para grandes PNGs, passar para o próximo.

### 2. Figma — o controlo de dimensões mais previsível

Aqui o tamanho é definido explicitamente, que se adapta aos designers e a todos os outros:

1. Arraste o SVG para qualquer [Figma](../../logos/design/figma/) arquivo — ele pousa como um vetor editável.
2. Selecione o objeto → a seção Exportar na parte inferior direita.
3. Escolha PNG e um multiplicador (1x, 2x, 4x) ou uma largura de pixel específica.
4. Exportações — concluídas.

Como um bônus, você pode recolorar o logotipo ou colocar um fundo antes de exportar, o que fica com seu próprio cenário abaixo.

### 3. Conversores em linha — rápidos, com duas advertências

Convertio, CloudConvert, svgtopng e dezenas de outros rodam em "upload a file — download de um PNG". Há exatamente duas ressalvas, e ambas seguem do que está acima.

O primeiro é tamanho. Muitos serviços renderizam um SVG no seu tamanho "nominal" (48×48, digamos), e você obtém uma imagem minúscula; procure a configuração de tamanho antes de converter. O segundo diz respeito à privacidade: o arquivo viaja para o servidor de outra pessoa, de modo que os layouts confidenciais são melhor mantidos fora de serviços aleatórios.

### 4. Photoshop e Illustrator — se já estiverem abertos

[Photoshop](../../logos/design/photoshop/): Arquivo → Abra, defina um tamanho de pixel generoso ao abrir o SVG, em seguida, Arquivo → Exportar → PNG. [Illustrator](../../logos/design/illustrator/): Arquivo → Exportação → Exportação Como → PNG, a resolução é escolhida bem ali. A lógica é idêntica: tamanho é definido **antes** Rasterização, porque depois é tarde demais.

### 5. Linha de comando — quando existem muitos arquivos

Para um lote é mais rápido instalar uma ferramenta uma vez do que empurrar cada arquivo através de uma interface à mão:

```
# librsvg (macOS: brew install librsvg)
rsvg-convert -w 1024 logo.svg -o logo.png

# Inkscape
inkscape logo.svg --export-type=png --export-width=1024
```

Notar a bandeira de largura (`-w 1024`): determina a qualidade final. A escolha do mesmo tamanho, apenas escrita explicitamente.

:::tip A regra principal da conversão
Renderizar o PNG **no tamanho que você precisa ou maior**. De um SVG você começa um PNG de qualquer tamanho para livre, enquanto ampliando um PNG acabado sem mush não funcionará. Na dúvida, tomar 1024 px ou mais.
:::

## Por que o caminho inverso falha

Agora está claro o que faz o trabalho de direção para frente: o programa tem uma descrição completa das formas. Voltando atrás, essa descrição simplesmente não existe. Um PNG contém apenas uma grade de pontos coloridos — nenhum "círculo" e nenhuma "curva" é gravada dentro do arquivo.

Então um conversor PNG → SVG não traduz nada. **suposições** contornos dos limites de cor. A operação é chamada de traçado, e seu resultado depende de quão próximo a imagem se assemelha a um conjunto de formas simples:

- **Uma marca simples de uma cor** (uma silhueta, um ícone) — o rastreamento faz um trabalho decente. Inkscape (Path → Trace Bitmap) ou serviços de vetorizador dão um resultado viável.
- **Um logotipo com gradientes, detalhes finos e texto** — obter arestas esfarrapadas, dados perdidos e um arquivo mais pesado do que o PNG de origem.
- **Uma foto** — o resultado não tem sentido em qualquer contexto.

Você pode julgar um traço sem fechar as bordas. Abra o SVG resultante em [Figma](../../logos/design/figma/) e conte os pontos de âncora: uma marca desenhada à mão tem dezenas, uma traçada tem centenas ou milhares, porque o programa delineia cada passo do limite de pixels com o seu próprio ponto. Daí o peso: um logótipo de gradiente traçado supera facilmente a fonte PNG várias vezes. O segundo sinal mostra em cores: um preenchimento plano quebra em dezenas de tons quase idênticos e recolore tal marca com uma única `fill` edit para de funcionar, que é geralmente a razão para querer um vetor em tudo.

Porque é difícil localizar honestamente, alguns serviços fingem.

:::warning Uma armadilha comum
Alguns conversores online "PNG para SVG" envolver sua imagem raster dentro de uma shell SVG (`<image href="...">`). A extensão do arquivo muda para `.svg` enquanto o conteúdo permanece o mesmo PNG com cada limitação raster. Verificar é fácil: abra o arquivo em um editor de texto. Um vetor real consiste em `<path>`, `<circle>`, `<rect>` tags; um único `<image>` A etiqueta dentro dela dá a falsa.
:::

Há duas maneiras honestas de sair para um logo complexo: desenhe-o em vetor à mão, ou encontre o SVG original. O segundo é mais rápido e gratuito: marcas mais conhecidas têm um vetor, e nosso catálogo possui exatamente esses arquivos oficiais.

## Comparando as direções

| Tarefa | Dificuldade | Ferramenta | Qualidade dos resultados |
| --- | --- | --- | --- |
| SVG → PNG | 2 minutos | [Figma](../../logos/design/figma/), navegador, online | idêntico ao original |
| PNG → SVG (marca simples) | 10 minutos | Rastreio do Digitalização | aceitável |
| PNG → SVG ( logotipo complexo) | horas de trabalho | redesenho manual | depende do artista |

## Cenários típicos

A regra do "size first" quase sempre significa "frame first" na prática. Quatro situações mostram-no mais claramente.

**Um avatar das redes sociais.** Convertendo um logotipo horizontal dá diretamente uma faixa estreita, inútil para um avatar redondo. Construa um quadrado 1024×1024 quadro dentro [Figma](../../logos/design/figma/), coloque a marca com 15-20% de enchimento e um fundo colorido e exporte esse quadro.

**Um logótipo para uma [PowerPoint](../../logos/office/microsoftpowerpoint/) Deck.** Moderno [PowerPoint](../../logos/office/microsoftpowerpoint/) aceita SVG diretamente (Inserir → Pictures), e o vetor ganha aqui: o logotipo permanece nítido em qualquer projetor. PNG é necessário apenas para versões do Office mais antigas que 2016.

**Impressão numa T-shirt ou caneca.** As gráficas pedem PNG de alta resolução, e o tamanho é derivado do físico: uma impressão de 30 cm a 300 dpi é de cerca de 3550 pixels. Renderize generosamente - 4000 px no lado longo.

**Um lote de ícones para um site.** A conversão é redundante aqui: SVG na marcação é mais leve, mais nítida e recolora de CSS. Os métodos de incorporação são cobertos em [como incorporar SVG em um site](../kak-vstavit-svg-na-sajt/).

## Por que um conversor retorna um PNG vazio

Uma queixa comum separada: o serviço terminou, mas o PNG saiu transparente ou preto. A causa é sempre a mesma — o renderizador não pôde executar totalmente as instruções do arquivo. Existem três razões específicas, por probabilidade decrescente:

1. **Cores definidas através de classes CSS** enquanto o `fill` atributos sentados em branco — o renderizador simplificado do serviço pulou os estilos. Corrigido ao salvar o SVG de [Figma](../../logos/design/figma/): assa estilos em atributos de forma.
2. **O arquivo usa fontes ou imagens externas** — sem acesso ao conversor, o texto é em branco.
3. **Filtros e máscaras** — os efeitos exóticos não são suportados por todos os renderizadores. Abra o arquivo em um navegador: se ele estiver vazio lá também, o problema está no próprio arquivo.

A resposta universal para serviços on-line exigentes é [Figma](../../logos/design/figma/): seu renderizador é o mais previsível dos disponíveis publicamente.

## Questões comuns

**Qual o tamanho do PNG para as redes sociais?** Avatares — 400×400 mínimo, postes e tampas — por spec da plataforma, mas não menos de 1080 no lado longo. É mais fácil fazer 2048 px uma vez e diminuir a escala.

**A transparência sobreviverá?** Sim: O PNG suporta um canal alfa, e todos os métodos listados deixam o fundo transparente por padrão. Um fundo branco aparece apenas quando exporta para o JPG.

**Posso converter um lote de uma vez?** Os serviços online normalmente cobrem a contagem, então para lotes use a linha de comando (método 5) ou [Figma](../../logos/design/figma/): selecione todos os objetos e exportá-los juntos.

**O que devo usar para uma campanha de email?** Apenas PNG: os clientes de e- mail mal suportam o vector, e [Gmail](../../logos/office/gmail/) e [Outlook](../../logos/office/outlook/) Deixe um SVG em silêncio, deixando um espaço em branco. Renderize o dobro do tamanho que a imagem ocupa no tela.

**Porque é que o meu PNG está cortado nas bordas?** Um SVG tem uma viewBox — a moldura em que a imagem vive. Formas que acabaram fora dela após as edições manuais serem cortadas pelo renderizador. Abra o arquivo em [Figma](../../logos/design/figma/) e verificar que todo o conteúdo se encontra dentro da moldura.

**Como posso obter um PNG com um fundo em vez de transparência?** In [Figma](../../logos/design/figma/), coloque um retângulo da cor necessária sob o logotipo e exporte-os juntos. Na linha de comando, `rsvg-convert` tem a `-b '#FFFFFF'` Bandeira para isto.

**Porque é que [Illustrator](../../logos/design/illustrator/) exportar um PNG com margens enormes?** Exporta todo o quadro. Ou se encaixa no quadro de arte para o logotipo (Object → Quadros → Ajustar para os limites de arte) ou usar a seleção de exportação.

## A linha de fundo

A assimetria das duas direções se resume a uma coisa: um vetor registra uma descrição de formas, um raster não. Então qualquer ferramenta transforma SVG em PNG, e a única coisa a observar é o tamanho: configurá-lo de frente e generosamente. Não há nenhuma estrada de volta: o rastreamento vai puxar através de uma simples marca de uma cor, e tudo o mais tem que ser retraído à mão ou encontrado como um vetor original.

Essa última opção é quase sempre mais rápida: [catálogo de logotipos](../../logos/) cada marca já tem SVG e PNG, e os downloads PNG no tamanho que você precisa — nenhuma conversão necessária.
