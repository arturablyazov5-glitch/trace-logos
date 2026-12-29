---
title: Vector vs Raster Graphics — A Diferença em Palavras Simples
description: Vector vs raster explicou simplesmente — como cada um funciona, quando usar qual, por que logos deve ser vetor e raster fotos.
tags: Gráficos, SVG, Básico
---
"Enviar-nos o logotipo em formato vetorial" — uma frase que bate cada segundo proprietário de negócios. O que é um vetor? Como é diferente de uma imagem regular? E por que o designer faz zunir no logo_final_2.jpg? Vamos explicá-lo para que você nunca mais tenha que pesquisar no Google novamente.

:::note TL;DR
**Raster** é um mosaico de pontos coloridos — pixels. **Vetor** é uma instrução de desenho: coordenadas, curvas, preenchimentos. Você não pode ampliar um mosaico sem os pontos que mostram; uma instrução pode ser executada em qualquer tamanho — cartão de visita ou fachada de construção. É por isso que as fotos são sempre raster, e logotipos e ícones são sempre vetor.
:::

## Raster: um mosaico de pixels

Uma imagem raster é uma grade de pontos, cada um com sua própria cor. Fotos da câmera, imagens, [Photoshop](../../logos/design/photoshop/) imagens — todas raster. Formatos: JPG, PNG, WebP, GIF, TIFF.

Raster tem uma propriedade dura — **resolução**, o ponto de contagem por largura e altura. Um arquivo 1000×1000 contém exatamente um milhão de pixels, e não mais aparecerá. Encolher é indolor; ampliando forças o software para inventar pontos ausentes — as imagens borradas e bordas obter "escadas".

Em troca, o raster faz o que os vetores não podem: transições suaves em milhões de tons. Nenhuma fórmula descreve uma foto do pôr-do-sol mais eficientemente do que uma grade de pixels honesta.

## Vector: uma instrução de desenho

Um arquivo vetorial armazena sem pontos. Ele armazena uma descrição: "do ponto A ao ponto B desenha uma curva com esta curva, fecha o contorno, preenche com #21A038". Formatos: SVG, AI, EPS, parcialmente PDF.

Quando você abre um vetor, o software **executa a instrução de novo** Seja qual for o tamanho necessário. O mesmo ícone é igualmente nítido a 16 pixels ou 16 metros: as instruções não se degradam com a escala.

O resto das superpotências vetoriais segue:

- **Tamanho pequeno.** "Um círculo mais dois arcos" leva centenas de bytes. Um logotipo SVG é geralmente várias vezes mais leve do que sua própria pré-visualização PNG.
- **Editabilidade.** Cores, formas e texto são parâmetros da instrução, não pixels cozidos — veja [como alterar a cor de um logotipo](../kak-izmenit-cvet-logotipa/) para o lado prático.
- **Arestas perfeitas.** O navegador renderiza o vetor para a tela específica, incluindo retina — sem mush.

## Lado a lado

| | Raster | Vetor |
| --- | --- | --- |
| Feitos de | pixels | formas e curvas |
| Alargamento | perde qualidade | sem perdas |
| Fotorrealismo | ✅ Sim | ⛔ Não |
| Tamanho do arquivo do logótipo | dezenas– centésimos de KB | alguns KB |
| Recoloração | repintar | editar uma linha |
| Formatos | JPG, PNG, WebP | SVG, AI, EPS |

## Quando utilizar o que

:::success Vetor
Logotipos, ícones, diagramas, gráficos, fontes, ilustrações planas, qualquer coisa impressa grande. Regra: se a imagem consiste em formas e linhas — pertence ao vetor.
:::

:::success Raster
Fotos, imagens, texturas complexas, pinturas — qualquer coisa com transições fotográficas suaves. Regra: se uma câmera filmou ou um pincel pintou — é raster, e não precisa de um vetor.
:::

A caixa de borda é rica em ilustrações com gradientes e texturas. Eles podem ser tecnicamente construídos em vetor, mas os balões de arquivo passam o equivalente raster. Escolha por propósito: imprima em vários tamanhos — vetor; tela de exibição — raster.

## Como dizer o que você está olhando

1. **Por extensão:** .svg, .ai, .eps — vector; .jpg, .png, .webp, .gif — raster.
2. **Ampliando:** abrir o arquivo em 800%. As bordas ainda estão perfeitas — vector. Apareceram pequenos quadrados — raster.
3. **O caso complicado:** um arquivo vetorial pode conter uma imagem raster incorporada. Tecnicamente, é .svg ou .eps, mas comporta-se como raster. Abra o SVG num editor de texto: um vector real é feito de `<path>`, `<circle>`, `<rect>` tags; um grande `<image>` Tag significa que foste enganado.

## Os números: anatomia de dois arquivos

Para fazer a diferença concreto, aqui está a mesma marca check-in-circle em ambos os formatos.

**Vector (SVG):** o arquivo é literalmente texto:

```
<svg viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="45" fill="#21A038"/>
  <path d="M30 52 L45 66 L72 38" stroke="#fff" stroke-width="8" fill="none"/>
</svg>
```

Três linhas, ~ 200 bytes. Abre num editor de texto, a cor muda ao editar seis caracteres, renderiza em qualquer tamanho.

**Raster (PNG 500×500):** 250.000 pixels, até 4 bytes cada (RGBA) — até um megabyte bruto, ~10–30 KB comprimido. Nenhuma estrutura dentro: não há "círculo" ou "check", apenas pontos. Para mudar a cor você pintaria cada ponto verde enquanto estiver na ponta dos pés ao redor das bordas anti-aliasadas.

Uma diferença de peso de 50-100× e uma diferença de editabilidade categórica. É por isso que os designers insistem em "o vetor, não uma imagem": para eles é a lacuna entre "fixado em um minuto" e "retraído em um dia".

## Os casos intermediários merecem ser conhecidos

- **PDF** é um recipiente: pode conter vector, raster ou ambos. [Illustrator](../../logos/design/illustrator/) é vetor; um contrato digitalizado em PDF é raster em um invólucro.
- **SVG com raster incorporado** — formalmente vector, na verdade uma imagem num envelope (uma `<image>` Não vai escalar sem perdas, o que o torna traiçoeiro.
- **Fontes** são vetores: cada letra é descrita por curvas. É por isso que o texto em PDFs e em sites é nítido em qualquer zoom - até que alguém o cole como uma captura de tela.
- **Fontes de ícones** (Font Awesome etc.) — ícones vetoriais embalados em uma fonte, gradualmente dando lugar a sprites SVG simples.
- **Tela e WebGL** no navegador estão as tecnologias raster: desenhos de tela borram em zoom como qualquer imagem.

## Por que "logo in vector" não é capricho do designer

Um logotipo vive por décadas e aparece em todo lugar: um avatar de 40 pixels, um cabeçalho de site, um banner, um sinal de frente de loja, um envoltório de veículo. A única maneira de garantir qualidade em todos os tamanhos é armazenar o logotipo como uma instrução, não um mosaico. As versões Raster geram de um vetor em segundos; recuperar um vetor de uma raster é um raw manual pago.

## Um mini-glossário para falar a língua do designer

- **Curvas (caminhos)** — os vectores das linhas são constituídos por: "Converter para curvas/linhas de saída" = transformar o texto em formas, deixando de importar as fontes.
- **Nós (âncoras)** — as curvas dos pontos passam, menos nós para a mesma forma, um arquivo mais limpo.
- **Rastreamento** — conversão automática de raster-a-vector. Trabalhos em marcas simples, ruínas complexas — ver [o artigo de vectorização](../kak-perevesti-logotip-v-vektor/) para mais pormenores.
- **Rasterização** — o inverso: transformando vetor em pixels. Acontece sempre que um SVG atinge uma tela e em cada exportação de PNG.
- **DPI/PPI** — densidade de pontos na tela de impressão/na tela. Uma propriedade raster; vetores não têm um — eles rasterizam para a densidade necessária no momento de saída.
- **Retina (HiDPI)** — telas com densidade de 2-3× pixels, a razão raster imagens precisam de uma margem de tamanho 2x.

Dez minutos com este glossário e conversas com designers e lojas de impressão deixam de se sentir como uma língua estrangeira.

## Em suma

Raster é pontos, vector é instruções. Fotos são raster, logos são vectores, e conversão só flui facilmente uma maneira: vector para raster. Manter mestres em vector, gerar raster, conforme necessário.

Nossa [catálogo de logotipos vetorial](../../logos/) é construído exatamente sobre este princípio: cada marca é armazenada como um SVG original, e um PNG de qualquer tamanho é gerado no momento do download.
