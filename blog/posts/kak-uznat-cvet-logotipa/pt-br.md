---
title: Como encontrar a cor exata de um logotipo — o código HEX em 30 segundos
description: Cinco maneiras de obter a cor HEX de um logotipo — navegador e conta-gotas Figma, diretrizes oficiais, a fonte SVG e ferramentas online. Por que um conta-gotas em um JPG está.
tags: Cores, Logotipos, Como-fazer
---
Você precisa de um botão "Iniciar com VK" no azul exato da marca, um fundo que corresponda ao logotipo de um cliente, ou um baralho em cores corporativas — e não há código de cor à vista. Eyeballing it doesn't works: the gap between "rrly that green" and the official #21A038 is visible instantaneamente and looks sloppy. Veja como obter o HEX exato de qualquer cor de logotipo.

:::note TL;DR
A fonte mais confiável é a **arquivo SVG do logotipo** — a cor é escrita no código, não distorcida; o mais rápido é **conta-gotas** em [Figma](../../logos/design/figma/) ou uma extensão do navegador. O mais perigoso é um conta- gotas de um JPG da pesquisa de imagens: a compressão distorce as cores e você irá copiar uma sombra corrompida.
:::

## O que é HEX e porque todos falam isso

HEX escreve cor como #RRGGBB: dois dígitos hexadecimais cada um para vermelho, verde e azul. #FF0000 é vermelho puro. É a linguagem universal entendida por CSS, [Figma](../../logos/design/figma/), [Photoshop](../../logos/design/photoshop/), construtores de sites e todos os desenvolvedores. Livros de marca duplicar cores em RGB (telas) e CMYK/Pantone (impressão), mas para o trabalho digital HEX é suficiente.

## Método 1. Leia-o do SVG — o padrão ouro

Se você tiver o SVG do logotipo, a cor já está dentro. Abra o arquivo em qualquer editor de texto e procure `fill` atributos:

```
<path fill="#21A038" d="M45.2 12.6..."/>
```

Essa é a cor exata da marca como o designer a definiu — sem compressão, sem desvio de perfil de cores. Preenchimentos múltiplos significam várias cores de paleta.

## Método 2. O conta-gotas de Figma

Deite o logotipo para dentro de [Figma](../../logos/design/figma/), selecione uma forma — o preenchimento mostra no painel direito com o seu HEX. Ou pressione I para o conta-gotas em qualquer lugar na tela. Funciona com arquivos vetoriais e raster iguais.

## Método 3. O conta-gotas do navegador

- **Extensões de seleção de cores** (ColorZilla e amigos) — prove qualquer pixel de qualquer página.
- **DevTools:** se a cor estiver definida no CSS do site, inspecione o elemento (F12) — o valor exato está bem ali nos estilos.
- **[Chrome](../../logos/search/chrome/) sem extensões:** qualquer swatch de cores no DevTools abre um conta-gotas que você pode apontar para a página.

## Método 4. Orientações oficiais da marca

Grandes empresas publicam páginas de ativos de marca onde as cores corporativas são soletradas: HEX, RGB, CMYK, Pantone. Legalmente, esta é a fonte "mais correta" — a cor que a própria marca pede para você usar.

## Método 5. Ferramentas online

Serviços de piccionador de imagens: faça upload de uma imagem, clique em um ponto, obtenha o HEX. Funciona — com o aviso abaixo.

## Porque é que o conta-gotas às vezes mente

:::warning Três fontes de distorção
1. **Compressão JPG.** O JPG cria pixels de transição ao longo das bordas coloridas. Experimente a borda de uma letra e você obtém uma mistura com o fundo, não a cor da marca. Clique sempre no centro de uma grande área sólida.
2. **Perfis de cores.** A mesma imagem pode gerar valores ligeiramente diferentes entre monitores e navegadores — especialmente se salvo no display P3 em vez de sRGB.
3. **Transparência e sobreposições.** Um logotipo sentado em uma camada semi-transparente dá ao conta-gotas uma cor misturada, não o original.
:::

Daí a regra: conta-gotas para trabalhos rápidos, SVG ou diretrizes para o trabalho final.

## O que fazer com a cor seguinte

Com o HEX na mão você normalmente: construir uma paleta em torno dele, verificar o contraste de texto sobre esse fundo (acessibilidade quer pelo menos 4.5:1 para o texto do corpo), converter para RGB ou CMYK para impressão. Qualquer conversor de cores faz isso instantaneamente.

E se sua tarefa for o inverso — não lendo a cor, mas mudando-a no próprio logotipo — temos um guia separado: [como alterar a cor de um logotipo](../kak-izmenit-cvet-logotipa/).

## A folha de trapaça do sistema de cores: HEX, RGB, HSL, CMYK, Pantone

Uma cor, cinco notações — e vale a pena saber qual é para quê:

| Sistema | Exemplo ([Sber](../../logos/bank/sber/) Verde) | Usado em |
| --- | --- | --- |
| HEX | #21A038 | CSS, [Figma](../../logos/design/figma/), tudo digital |
| RGB | rgb( 33, 160, 56) | mesmo número, embalagem diferente |
| HSL | hsl(131, 66%, 38%) | útil para derivar tons em CSS |
| CMYK | ≈ 79/0/89/0 | imprimir |
| Pantone | uma cor de ponto do catálogo | impressão da marca onde a sombra é crítica |

As consequências que importam. HEX e RGB são o mesmo número — conversão é exata. **CMYK é um espaço de cores diferente**: algumas cores brilhantes da tela são inalcançáveis na impressão, assim uma conversão on-line casual pode desapontar no papel. Para impressão séria, marcas encomendam provas ou usar Pantone - um catálogo físico de tintas de referência independente das configurações de qualquer impressora.

**HSL** é o ajudante subestimado: matiz-saturação-luz permite-lhe derivar uma paleta da cor da marca significativamente: a sombra hover = mesma matiz, menor leveza; um fundo pastel = mesma matiz, menor saturação, maior leveza.

## Coletando toda a paleta da marca, não apenas uma cor

A tarefa real é geralmente "recolher as cores da marca para uma cópia". A ordem:

1. **O primário** — do logótipo SVG ou das orientações (métodos acima referidos).
2. **Cores secundárias.** Abra o site ou aplicativo da marca. Nas ferramentas de desenvolvedor do navegador, procure as variáveis CSS em `:root`. Muitos sites guardam ali a paleta inteira, com cores principais, destaques, fundos e texto.
3. **Verificação de contraste** — antes de utilizar uma paleta emprestada, execute os pares texto/fundo através de um verificador de contraste (4.5/1 mínimo para o texto corporal, 3:1 para o grande).
4. **Fixação** — conservar o resultado em [Figma](../../logos/design/figma/) estilos ou variáveis CSS para que a cor seja inserida uma vez, não copiada.

:::tip Vídeo e gradientes de gotas de olhos
Dois casos traiçoeiros. Vídeo: as cores em imagens são distorcidas pela compressão e classificação — não prove uma cor de marca de um [YouTube](../../logos/media/youtube/) frame; localize uma fonte estática. Gradientes: um logotipo gradiente tem duas ou mais cores "primárias" — amostra ambas as extremidades; no SVG eles são paradas explícitas dentro `<linearGradient>`.
:::

## Em suma

HEX da fonte SVG é o padrão ouro, as diretrizes da marca são a fonte oficial, o conta-gotas é a maneira rápida — usado com cuidado em JPGs. Clique no meio de preenchimentos sólidos, não bordas, e não confie em cores de imagens recodificadas.

Para ignorar o trabalho de detetive inteiramente: cada página de marca em nossa [catálogo de logotipos](../../logos/) tem um bloco "Cores da Marca" — todos os códigos oficiais HEX extraídos diretamente do SVG original, copiados com um clique.
