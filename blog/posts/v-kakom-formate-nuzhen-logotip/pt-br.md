---
title: Qual formato de arquivo deve ser um Logotipo — SVG, PNG, AI, EPS ou PDF
description: Um guia completo para os formatos de arquivo de logotipo — o que solicitar de um designer, o que usar na web e o que enviar para imprimir. Tabela de comparação incluída.
tags: Formatos, Logotipos, SVG
---
Um designer envia o logotipo como um único arquivo JPG — e um mês depois você descobre que ele não pode ser ampliado para um banner, colocado em um fundo colorido, ou enviado para uma loja de impressão. Parece familiar? É o erro mais comum ao encomendar um logotipo. Vamos quebrar todos os formatos, para que cada um serve e para que deve estar na sua pasta de ativos de marca.

:::note TL;DR
Deve existir um logótipo de, pelo menos, duas formas: **vetor** (SVG, IA ou EPS) — o arquivo principal de que tudo o resto é feito, e **raster** (PNG com um fundo transparente) para tarefas diárias. Se tudo que você tem é um JPG, você não tem um logotipo — você tem uma fotografia de um.
:::

## Vector vs raster

Tudo se divide em dois grupos, e isso importa mais do que a extensão do arquivo.

**Formatos vetoriais** (SVG, IA, EPS, PDF) armazena descrições matemáticas de formas: "um círculo de raio 50 preenchido com #21A038". Escala-o para o tamanho do outdoor — as bordas permanecem perfeitamente nítidas.

**Formatos de raster** (PNG, JPG, WebP) armazena uma grade de pixels com uma resolução fixa. Um PNG 500×500 esticado em um outdoor gira em mush.

Comparamos os dois principais formatos web em detalhe em [SVG ou PNG para um logotipo](../svg-ili-png-dlya-logotipa/) — aqui nós olhamos para o lineup completo. Novo para vetor vs raster em geral? Comece com o explanador em linguagem simples em [gráficos vector vs raster: a diferença em termos simples](../vektor-i-rastr-raznica/).

## Formatar por formato

### SVG — o formato principal para a web

Vector, abre em qualquer navegador, pesa kilobytes, escalas sem perda, e cores podem ser editados diretamente no código. [Figma](../../logos/design/figma/) Os únicos lugares que não gostam de SVG são lojas de impressão antigas e alguns mercados que aceitam apenas raster.

### PNG — o cavalo de trabalho

Raster com suporte de fundo transparente. Irrsubstituível onde vetores não podem ir: mídias sociais, mercados, documentos do Word, e-mails. Mantenha um PNG grande (1000+ px no lado longo) - você sempre pode diminuir, nunca para cima.

### JPG — quase nunca

O JPG não tem transparência: o logotipo vive dentro de um retângulo branco para sempre. Ele também comprime com perda, deixando artefatos sujos em torno de bordas afiadas. O único caso em que o JPG é bom é uma foto que por acaso contém um logotipo. Para a quebra completa, veja [PNG ou JPG: qual escolher](../png-ili-jpg-chto-luchshe/).

### IA — a fonte Adobe Illustrator

[Illustrator](../../logos/design/illustrator/)o formato nativo, o "arquivo mãe" do qual o designer exporta tudo o resto. Difícil de abrir sem [Illustrator](../../logos/design/illustrator/), por isso é para armazenamento, não uso diário. Sempre peça e mantenha-o seguro.

### EPS — vector para lojas de impressão

Um antigo formato de intercâmbio vetorial que as lojas de impressão e produtores de merch ainda pedem porque quase qualquer software profissional o abre. Fora de moda por conta própria, mas útil para ter no kit.

### PDF — o correio universal

Um PDF pode conter dados vetoriais verdadeiros, tornando-o tão bom quanto o EPS. Abre em qualquer dispositivo: um cliente pode vê-lo, uma loja de impressão pode extrair as curvas. Basta verificar se há um vetor real dentro, não um bitmap incorporado.

### WebP e AVIF — não para logotipos

Formatos modernos de raster para fotos em sites. Logotipos não pertencem lá: SVG é mais leve e mais nítida.

## Quadro de comparação

| Formato | Tipo | Transparência | Utilização para |
| --- | --- | --- | --- |
| SVG | vetor | ✅ | web, aplicações, [Figma](../../logos/design/figma/), Conveses |
| PNG | raster | ✅ | social, documentos, mercados |
| JPG | raster | ⛔ | quase nunca |
| AI | vetor | ✅ | arquivo mestre, futuras edições |
| EPS | vetor | ✅ | impressão, merch |
| PDF | vector/raster | ✅ | partilha com fornecedores, impressão |

## O que você deve ter na mão

:::success O kit de logotipo mínimo
- **SVG** — a versão primária para tudo o que é digital.
- **PNG transparente** — grandes (1000+ px), mais cópias pré-dimensionadas, se necessário.
- **IA ou EPS** — o arquivo de origem para as futuras edições e impressão.
- **Versões de fundo claro e escuro** — no mínimo, uma variante monocromática branca.
:::

:::warning Bandeiras vermelhas ao aceitar o trabalho
- O designer entrega apenas PNG/JPG — peça o vetor; ele existe se o logotipo foi desenhado honestamente.
- O "vector" abre e contém uma imagem incorporada — que é um bitmap traçado ou uma simples decepção.
- O logotipo existe apenas em cores em branco — request Dark-background versions now; mais tarde, custa extra.
:::

## FAQ

**Pode um PNG ser convertido para SVG?** O rastreamento automático funciona de forma tolerante apenas em marcas simples de uma cor. Logotipos complexos têm que ser retraídos à mão — um serviço normal e padrão.

**Por que o site de uma marca oferece apenas PNG?** Os kits de imprensa ficam obsoletos. Procure uma seção de marcas / guias de marcas – grandes empresas geralmente publicam vetores lá.

**Que formato de impressão?** As lojas de impressão querem vector (EPS ou PDF) com cores CMYK ou Pantone. Um arquivo de tela RGB pode mudar de cor no papel.

**Como o SVG difere da IA se ambos são vetores?** SVG é um padrão web aberto: navegadores, cada editor e até mesmo um editor de texto simples entendem. IA é o formato proprietário da Adobe com camadas, quadros e efeitos que o SVG não tem. A regra prática: IA é para o trabalho do designer, SVG é para o uso de todos os outros.

**Tudo o que tenho é um arquivo .cdr — e agora?** É o CorelDRAW, popular entre as lojas de impressão e agências de publicidade. Difícil de abrir sem o Corel: Inkscape importa parcialmente .cdr, mas o caminho confiável é pedir ao autor uma exportação de PDF ou SVG — o Corel faz ambas nativas.

**Um PDF é feito do Word um vetor?** Depende do conteúdo: se o logotipo foi colocado no documento como um PNG/JPG, ele permanece raster dentro do PDF. Vector PDF só vem de uma fonte vetorial.

## Organizar os seus arquivos de logotipo

Os arquivos adoram se perder em tópicos de e-mail e messengers, então configure a ordem uma vez:

1. **Uma pasta em nuvem** — "Marca/Logo" com uma ligação de acções para os contratantes.
2. **Nomes de arquivos normais:** `logo-primary.svg`, `logo-mono-white.svg`, `logo-1000px.png` — não `final_v2_new(1).png`. Daqui a um ano, vais agradecer-te.
3. **UM README.txt** com duas linhas: as cores (códigos HEX) e a tipografia utilizada, que microguia responde 90% das perguntas do contratante.
4. **O arquivo principal fica em casa.** Não envie o IA/EPS para "trabalhar com" — envie cópias SVG/PNG; trate o mestre como um documento original.

A configuração leva meia hora e economiza semanas: cada "temos um logotipo mas ninguém sabe onde o vetor está" história é uma história sobre uma pasta que falta.

## Verificando um arquivo que você foi enviado

Uma lista de verificação de aceitação rápida para não-designers:

- **Abra o SVG em um navegador e zoom para 800%** — as bordas devem permanecer perfeitas. Borrão significa raster no interior, não vector.
- **Abrir o SVG num editor de texto** — deve ver `<path>`, `<circle>`, `<rect>` etiquetas. Um gigante `<image>` A etiqueta é um PNG disfarçado.
- **Ver o PNG num fundo escuro** — verifica a transparência e a existência de uma versão ligeira.
- **Comparar as cores com o modelo** — um arquivo re-salvo através de vários programas pode ter-se desviado.

Cinco minutos de verificação na entrega bate descobrir "o vetor nunca existiu" um ano depois, quando o designer não responde mais.

## Em suma

Vector é a fonte da verdade; raster é um consumível. Armazene o mestre AI/EPS, trabalhe com SVG, gere PNGs conforme necessário — e nunca aceite um logotipo entregue como um único JPG.

A propósito, cada marca na nossa [catálogo de logotipos](../../logos/) está disponível em SVG e PNG — versões oficiais, não distorcidas, que você pode baixar de graça ou copiar em um clique.
