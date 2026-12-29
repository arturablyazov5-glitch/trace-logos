---
title: Um logotipo para o modo escuro — como adaptá-lo
description: Por que um logotipo desaparece em um fundo escuro e como corrigi-lo. Inversão de cor, uma segunda versão da marca, fundos transparentes e nocautes, troca automática via CSS. Uma quebra prática com exemplos.
tags: Logotipo, Modo Escuro, Desenho
---
Um logotipo que parece impecável em um site branco é colocado em uma interface escura — e ele se funde com o fundo em ilegibilidade ou cresce um retângulo branco feio. O modo escuro tem sido um padrão, suportado por sites, aplicativos e sistemas operacionais em si, então quase todas as marcas eventualmente atingem esse problema. A boa notícia é que ele tem apenas duas causas, e uma vez que você as entende, uma solução é fácil de escolher.

## Por que uma marca desaparece em um fundo escuro

A primeira causa é **cor da marca escura**. Um logotipo preto ou azul escuro é contrastado no branco, mas em um fundo quase preto seu contraste cai quase para zero e a marca simplesmente se dissolve. A segunda causa é **suporte opaco**: se o logotipo for salvo como [PNG](../png-ili-jpg-chto-luchshe/) ou JPG com um fundo branco, um retângulo branco aparece em torno dele em uma página escura. Muitas vezes ambas as causas ocorrem em conjunto, e então a marca tanto mescla e "pau" ao mesmo tempo.

:::warning Um retângulo branco em torno do logotipo
Este é o sintoma mais comum, e é curado não combinando o fundo com o logotipo, mas substituindo o arquivo por uma versão que tem um [Fundo transparente](../logotip-s-prozrachnym-fonom/): o problema é quase sempre o suporte opaco. Se não houver versão transparente pronta, o fundo tem que ser removido — como fazê-lo, em como remover um fundo de uma imagem.
:::

## Do simples ao robusto: como é corrigido

Visto que existem duas causas, as soluções se acumulam em escala crescente — desde as mais fáceis até as mais fundamentais.

O caso mais simples é um **marca monocromática**. Se o logotipo é de uma cor, a inversão é suficiente: preto no tema claro, branco no escuro. Isto funciona porque tal marca carrega informações através da forma, não da cor — e se estiver em [SVG](../svg-ili-png-dlya-logotipa/), a inversão é mais fácil no código, alterando o `fill` valor (como mudar as cores à mão — em [como alterar a cor de um logotipo](../kak-izmenit-cvet-logotipa/)). Como reduzir uma marca a uma cor, se ainda é colorido — em [um logótipo preto e branco](../cherno-belyj-logotip/).

Mas para um **marca colorida** A inversão já não funciona: uma recoloração literal estraga as cores da marca — o azul torna-se laranja, o vermelho torna-se ciano. **Versão separada para fundos escuros**, preparado com antecedência. Normalmente mantém as cores da marca como são, mas ilumina ou substitui apenas o elemento que "desapareceu" (por exemplo, texto preto torna-se branco), e se necessário adiciona um contorno fino. É exatamente o que as grandes marcas fazem: [Apple](../../logos/tech/apple/), [Google](../../logos/search/google/), e [Spotify](../../logos/media/spotify/) especificar variantes de fundo escuro e claro separadas nas suas orientações — parte da [identidade da marca](../chto-takoe-firmennyj-stil/) fixado na [livro de marcas](../chto-takoe-brendbuk/). Muitos logotipos em nosso [catálogo](../../logos/) já incluir tais variantes no bloco de versões.

Mas mesmo uma cor perfeitamente escolhida não vai ajudar se o arquivo tem um suporte opaco — então na base de qualquer solução encontra-se uma terceira condição fundamental: a **Fundo transparente**. E aqui o vetor ajuda novamente: em [SVG](../svg-ili-png-dlya-logotipa/) transparência é incorporada na natureza do formato — há um fundo apenas onde você explicitamente desenhou um preenchimento — assim SVG é quase sempre mais seguro para o modo escuro do que um arquivo raster. Mais no próprio arquivo — em [um logotipo com fundo transparente](../logotip-s-prozrachnym-fonom/).

## Em um site as versões mudam elas mesmas

Quando todas as versões estão prontas, um último passo permanece — e em um site você não faz isso à mão. O navegador já sabe qual tema o sistema escolheu, e o `prefers-color-scheme` A consulta no media substitui o próprio arquivo certo:

```css
.logo { content: url("logo-dark.svg"); }        /* default — for the light theme */
@media (prefers-color-scheme: dark) {
  .logo { content: url("logo-light.svg"); }     /* the white version for dark theme */
}
```

Um usuário com um tema de sistema de luz vê o logotipo escuro, e um com um tema escuro vê o texto claro — sem uma única linha de JavaScript. O mesmo truque funciona para o [favicon](../kak-sdelat-favicon/), onde você também pode definir uma versão separada para o tema escuro do navegador.

## O que planejar com antecedência

Para evitar refazer, mantenha algumas nuances em mente. O contraste deve ser verificado de forma real, não "por olho": elementos que são muito escuros se perdem mesmo em um cinza não- preto. E "modo escuro" quase nunca significa preto puro - a maioria das interfaces usam um cinza escuro como #1e1e1e, então a marca deve ser testada em um fundo real, não #00000. E, por fim, não crie versões sem necessidade: duas variantes, luz e escuro, são quase sempre suficientes, e se a marca também tem que trabalhar em tamanhos diferentes, essa é uma tarefa vizinha — uma tarefa [logótipo adaptativo](../adaptivnyj-logotip/). Tudo isso é muito mais fácil se a fonte é [vetor](../vektor-i-rastr-raznica/): de [SVG](../svg-ili-png-dlya-logotipa/) qualquer versão leva um minuto, de um finalizado [PNG](../png-ili-jpg-chto-luchshe/) - já não.

Há um caso separado que vale a pena mencionar — quando você não pode controlar o fundo, por exemplo, quando o logotipo vai para parceiros, para apresentações de outras pessoas, ou para plataformas onde ele vai pousar em quem sabe o quê. Então duas versões não são suficientes, e uma terceira, opção "neutra" ajuda: uma marca com um contorno fino ou em sua própria placa de cor de marca que lê em branco, em preto, e em uma foto movimentada. Ela sacrifica alguma elegância para a confiabilidade, mas não vai desaparecer em lugar nenhum. É sensato manter uma opção tão universal no conjunto ao lado das versões clara e escura e entregar exatamente aquela quando você não sabe em que fundo a marca vai acabar - isso salva você de classificar as coisas depois do fato.

## A pequena viagem

Um logotipo desaparece em um fundo escuro por duas razões — uma cor de marca escura ou um suporte opaco — e as soluções se acumulam em escalação: uma marca monocromática só precisa de inversão, uma colorida precisa de uma versão clara separada, mas na base de tudo reside uma [Fundo transparente](../logotip-s-prozrachnym-fonom/), sem o qual nenhuma cor escolhida irá ajudar. Em um site as versões devem mudar automaticamente via `prefers-color-scheme`, e a fonte deve ser mantida como [vetor](../svg-ili-png-dlya-logotipa/) — qualquer versão em modo escuro é um minuto de trabalho.

Logotipos na [Catálogo do logotipo do rastreamento](../../logos/) pode ser recolorado no navegador, e você pode baixar uma versão clara ou escura pronta em SVG e PNG.
