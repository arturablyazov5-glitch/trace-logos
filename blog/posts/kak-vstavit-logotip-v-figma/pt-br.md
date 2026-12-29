---
title: Como inserir um logotipo no Figma e transformá-lo em um componente
description: Três formas de inserir um logotipo no Figma: arrastar um SVG, colar da área de transferência ou importar um PNG. Como criar um componente.
tags: Figma, Logotipos, Desenho
---
Você está preparando um mockup e precisa do logotipo do cliente no cabeçalho, dos ícones dos bancos junto aos meios de pagamento e do logotipo de um parceiro no rodapé. Se copiar imagens rasterizadas de qualquer site, elas podem ficar desfocadas ou aparecer com fundo branco. No [Figma](../../logos/design/figma/) você pode usar um SVG leve que mantém a nitidez e permite mudar as cores.

:::note TL;DR
O caminho certo é **SVG**: arrastar o arquivo para [Figma](../../logos/design/figma/), ou copiar código SVG e pressione Ctrl+V — o logotipo pousa como um vetor editável. PNG é para quando não existe vetor. Logos repetidos devem se tornar componentes.
:::

## Método 1. Arraste um arquivo SVG

Transferido um SVG? Arraste- o da pasta para a tela. Ela se desdobra em um verdadeiro objeto vetor: um grupo de formas, cada uma com seus próprios preenchimentos.

O que você ganha:

- **Escala sem perdas** — 16 pixels ou tela inteiro, igualmente crocantes.
- **Recoloração** — seleccionar formas e alterar o preenchimento: uma versão branca para um rodapé escuro demora dois segundos.
- **Um arquivo de luz** — os vectores não incham o documento da forma como as pilhas de PNGs o fazem.

## Método 2. Colar o código SVG da área de transferência

Ainda mais rápido: se uma fonte oferece código SVG (um botão de cópia SVG em catálogos, código de DevTools), cole-o diretamente na tela com Ctrl+V/Cmd+V. [Figma](../../logos/design/figma/) reconhece a marcação SVG na área de transferência e expande- a para um vector. Nenhum arquivo no disco é necessário.

Isto combina perfeitamente com catálogos de logotipos: cada marca em [nosso](../../logos/) tem um botão de cópia - SVG — clique aqui, Ctrl+V em [Figma](../../logos/design/figma/), - Pronto.

## Método 3. PNG — quando não há escolha

Um PNG arrasta- se da mesma forma mas pousa como uma imagem: sem recoloração, sem alargamento limpo. Justificado quando:

- O logótipo só existe em raster (uma marca legada, uma foto de sinalização);
- você precisa especificamente do look raster (uma captura de tela de aplicativo em um mockup).

Higiene: pegue o PNG a 2× seu tamanho de modelo mínimo, e sempre com um fundo transparente — veja [o artigo sobre transparência](../logotip-s-prozrachnym-fonom/) Por quê?

## Logotipos como componentes

Se um logotipo aparecer mais de duas vezes (cabeçalho em cada tela, uma lista de bancos), complementá-lo:

1. Inserir o SVG, arrumá- lo (um grupo com um nome normal como `logo/sber`).
2. Ctrl+Alt+K / Cmd+Option+K — criar componente.
3. Coloque instâncias em todo o arquivo: atualize o mestre, todas as cópias seguem.

Avançado: variantes — as versões de cor e monocromática como variantes comutáveis de um componente. É assim que os logotipos de parceria e pagamento geralmente vivem em sistemas de design.

:::tip Alinhamento de logotipos de proporções diferentes
Uma linha de logotipos (bancos, parceiros, "trusted by") nunca deve ser alinhado com largura - um grande sinal de palavra torna-se gigante, uma marca quadrada microscópica. Dê-lhes igual **altura**, centro-align, e manualmente encolhem marcas visualmente pesadas em 10-15%. O alinhamento óptico bate matemática.
:::

## Erros comuns

:::danger Não.
- **Capturar um logotipo de um site.** Você tem um raster embaçado com um fundo. Um SVG existe para quase qualquer marca — encontrá-lo.
- **Aplaudem alguém desnecessariamente.** As camadas e grupos no original são estrutura que você vai querer para recolorar.
- **Esticar desproporcionalmente.** Fácil de agarrar um lado por acidente. Mantenha Shift ou bloquear proporções no painel.
- **Recolore para "quase marca" cores.** As marcas têm códigos HEX exatos — tire-os do SVG ou diretrizes, não por olho; [Aqui está como](../kak-uznat-cvet-logotipa/) em um guia separado.
:::

## Exportar para trás

[Figma](../../logos/design/figma/) exporta o logotipo da forma que você precisar: selecione → Exportar → SVG para web, PNG em um multiplicador para raster, PDF para impressão. Para desenvolvedores, entregue SVG, não PNG — incorporar SVG dá crispness e flexibilidade; [o guia de incorporação](../kak-vstavit-svg-na-sajt/) cobre os pormenores.

## Logotipos em um sistema de design: armazená-los corretamente

Se o projeto for maior que um modelo, os logotipos pertencem a uma biblioteca, não espalhados por páginas:

1. **Uma página dedicada aos "Logos"** no arquivo do sistema de concepção: logótipo completo, marca, monocromático, inverso — cada um dos componentes designados `logo/<brand>/<variant>`.
2. **Variantes através de propriedades:** uma `logo/sber` as propriedades componente com cor (completo/mono/branco) e layout (completo/marca) batem quatro componentes separados — a comutação acontece em um clique dentro do modelo.
3. **Espaços de tamanho fixo:** Enrole o logotipo em uma moldura de auto-layout de altura fixa (por exemplo, 32 px) — cabeçalhos e listas se alinham sem fiddling manual.
4. **Não desanexar instâncias** para recolorar: querer uma cor diferente significa que o componente não tem uma variante. Adicione-a ao mestre e a mudança propaga-se em todo o lado.

A estrutura compensa na primeira remarcação do cliente: trocando as atualizações mestre uma centena de telas em um minuto.

## Pontos finos de manipulação de SVGs de terceiros em Figma

- **O SVG pousou como uma camada plana.** O autor achatou antes de exportar. A recoloração individual não funcionará — encontre uma fonte em camadas (os SVGs do nosso catálogo mantêm suas camadas).
- **As cores não mudam através das cores da seleção.** O SVG pode definir cores através de construções de estilo [Figma](../../logos/design/figma/) não mapeia; re-copiando como SVG e colando para trás normalmente normaliza a estrutura.
- **O logotipo chegou gigante ou minúsculo.** O SVG não tinha largura/altura, portanto [Figma](../../logos/design/figma/) usou a caixa de visualização. Basta definir o tamanho com Shift mantida — as proporções permanecem.
- **Os golpes finos derivam quando reduzidos.** Os traços de verificação estão dentro das formas; os traços externos comportam-se mal sob escala. Para tamanhos pequenos, uma versão com traços ligeiramente mais grossos funciona melhor — é exatamente por isso que as marcas mantêm variantes de pequeno porte separadas.

## FAQ

**Como posso colocar um logotipo em todas as maquetes de uma vez?** Você não faz — e isso está correto: faça um componente e coloque instâncias. Passing em massa sem um componente é dívida tecnológica que dispara na primeira edição.

**Can [Figma](../../logos/design/figma/) Animar um logótipo?** A protótipo anima transições entre variantes (Smart Animate) — o suficiente para revelações simples. Real motion means After Effects and Lottie export, covered in [o artigo de logotipo animado](../animirovannyj-logotip/).

**Por que o PNG exporta embaçado?** Verifique o multiplicador de exportação: 1x de uma pequena moldura produz um pequeno arquivo. Use 2x-4x ou defina uma largura exata no campo Exportar.

## Em suma

Arraste ou cole o SVG → componentize se repetido → alinha por altura → exporte de volta como SVG. Raster somente quando um vetor não existe na natureza.

A fonte rápida do vector é a nossa [catálogo de logotipos](../../logos/): centenas de marcas em SVG com cópia de código de um clique - em seguida, Ctrl+V para [Figma](../../logos/design/figma/). Para emoji em maquetes há um [catálogo separado](../../emoji/) com alta resolução Apple e PNGs Google.
