---
title: Fotos de marca d'água — colocar um logotipo para proteger sem arruinar
description: Como marcar fotos — opacidade, tamanho, colocação, processamento em lote. Que marca d'água realmente protege e o que é uma ilusão.
tags: Marca de água, Logotipos, Como-fazer
---
Um fotógrafo assina as fotos, uma loja carimba o seu logotipo em fotos de produtos, um autor de canal marca memes que se espalharão sem crédito de qualquer maneira. Uma marca d'água é a maneira mais acessível de dizer "isto é meu". Mas geralmente é feito em um de dois extremos: uma pequena assinatura de canto recortada em um segundo, ou uma grade em toda a moldura que mata a imagem em si. Vamos colocar a marca inteligentemente - e falar honestamente sobre o que ela realmente protege.

:::note TL;DR
A fórmula de trabalho: **um logótipo semitransparente branco ou preto** (30–50% opacidade), dimensionada em 5–10% do quadro, numa zona que **não pode ser cortada** — perto do centro semântico ou do limite do assunto. Legalmente, a marca não cria direitos (você os possui de qualquer maneira), mas fixa a atribuição, dissuade o roubo preguiçoso e — o ponto de negócio — funciona como publicidade gratuita quando reposta.
:::

## O que é uma marca d'água realmente para

Os motivos importam, porque a execução os segue:

1. **Atribuição em repostos.** As imagens vivem suas próprias vidas online: um meme ou foto do produto se espalhará sem um link para você. A marca é a única assinatura que viaja com a imagem. **marketing**, não proteção: uma marca reconhecível em uma imagem viral é impressões de marca livres.
2. **Uma barreira psicológica.** Um ladrão escolhe a imagem não marcada ao lado — porque é mais fácil. Uma marca d'água não para de ser um roubo determinado; ela para o tipo preguiçoso.
3. **Prova de autoria.** Em uma disputa, uma cópia marcada é um argumento (embora os arquivos de origem e metadados pesam mais).

:::warning O que uma marca d'água NÃO faz
Não "registra direitos autorais" — os direitos surgem automaticamente no momento da criação; a marca não adiciona nada legalmente. Não impede as ferramentas de IA e pessoas determinadas: marcas de água padrão são removidas em segundos. Não substitui um contrato ao entregar fotos aos clientes. Veja-o sobriedade: uma assinatura e um anúncio, não um cofre.
:::

## A fórmula

### Opacidade: 30–50%

Um logotipo totalmente opaco argumenta com a fotografia; a 30-50% a marca é visível na atenção, mas não bloqueia a percepção. Para fotos de luz — branco semi- transparente; para escuro — geralmente branco também; para quadros ocupados — branco com uma sombra suave.

### Versão do logotipo: monocromático

Um logotipo de cor quase sempre entra em conflito com a paleta do quadro. A versão certa é **uma- cor**: branco ou preto, sem gradientes, sem detalhes finos. Essa é a variante monocromática que cada kit de logotipo deve incluir, coberto em [o guia de formato](../v-kakom-formate-nuzhen-logotip/); não o consegue — faz uma em um minuto recolorindo o SVG.

### Tamanho: 5-10% da moldura

Menor — invisível e cultivável sem perda; maior — luta contra a imagem. Para as redes sociais, onde as fotos são vistas em telefones, fique perto do limite superior.

### Colocação: onde o corte dói

O canto é o pior ponto: uma colheita de duas por cento remove a marca sem deixar rasto. As zonas de trabalho são **na borda do assunto principal** ou no terço inferior perto do centro: remover a marca dali danifica a foto visivelmente. Para fotos de produto o clássico está sob o objeto; para panoramas — ao longo da borda inferior, repetido.

### O padrão repetitivo — apenas para antevisões

Uma grade de logotipos translúcidos através da moldura se encaixa em um cenário: **antevisão pré- compra** (sites de estoque, fotógrafos antes do pagamento). Você pode vender com tal imagem; ninguém pode usá-la. As publicações finais não são marcadas como padrão.

## Ferramentas

**Uma foto:** qualquer editor — [Figma](../../logos/design/figma/), [Photoshop](../../logos/design/photoshop/), Logotipo em cima, branco, 40% opacidade, feito.

**Lote**

- **[Photoshop](../../logos/design/photoshop/):** gravar uma Ação → Arquivo → Automatizar → Lote sobre uma pasta.
- **[Lightroom](../../logos/design/adobelightroom/):** Marcação de água nas configurações de exportação — o caminho do fotógrafo.
- **Serviços de batelada online:** Rápido, mas lembre-se que está a enviar fotos para o servidor de alguém.
- **Linha de comando:** ImageMagick carimba mil fotos em um comando (`magick photo.jpg logo.png -gravity southeast -compose over -composite out.jpg`).

A fonte de sobreposição deve ser um PNG transparente ou um SVG: um JPG com uma caixa branca transforma a marca d'água num patch — [Aqui está a razão.](../logotip-s-prozrachnym-fonom/).

## Alternativas e adições

- **Metadados (EXIF/IPTC):** escrever autoria nos campos do arquivo — invisível e útil como evidência, embora as redes sociais frequentemente o despissem.
- **Um crédito de legenda** — o mínimo obrigatório, quando uma marca não for adequada (arte, carteira).
- **Marcas d'água invisíveis** (steganografia) — existem serviços comerciais para empresas de licenciamento graves; excesso de competências para as necessidades quotidianas.

## Em suma

Uma marca d'água é uma assinatura e publicidade gratuita, não armadura: um logotipo monocromático a 30-50% opacidade, 5-10% da moldura, colocado onde o corte não pode alcançar. Configure a estampagem em lote uma vez – e marque tudo o que sai para a internet.

A maneira mais fácil de obter uma marca monocromática é a partir de um vetor: baixar o SVG em nosso [catálogo de logotipos](../../logos/), recolora - a para o branco na página — e sua marca d'água está pronta.
