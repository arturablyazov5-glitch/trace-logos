---
title: Logotipo adaptado — o que é e como fazer
description: O que é um logotipo adaptativo (responsivo) é, por que versões simplificadas da marca são necessárias para tamanhos pequenos, e como prepará-los. Um sistema de logotipo completo, símbolo e favicon — com exemplos de marca.
tags: Logotipo, Responsive, Desenho
---
O mesmo logotipo tem que caber em um cabeçalho do site no desktop, em um 16×16-pixel [favicon](../kak-sdelat-favicon/), e em um avatar social. A captura é que uma marca perfeitamente legível grande se transforma em uma mancha turva em miniatura: letras se fundem, detalhes finos desaparecem. É tentador "encolher" um arquivo, mas é exatamente onde o erro se esconde - encolhendo não simplifica o detalhe, ele só o mescla. Então marcas fortes fazem isso de forma diferente.

## Porque é que um arquivo não é suficiente?

Um logo vive em tamanhos que diferem cem vezes — de um banner para um favicon — e essa é a razão chave para que um arquivo para tudo não funcione. A versão completa com o nome em 16 pixels torna-se um mush ilegível, e esse é exatamente o mecanismo pelo qual um [logo parece borrado](../pochemu-logotip-razmytyj/) em tamanho pequeno: o software não tem nada para mostrar, mas detalhes fundidos.

A abordagem adaptativa resolve isso no nível de intenção: em vez de um arquivo, a marca prepara um **sistema de várias versões de uma marca**, cada um para a sua gama de tamanho. Em grandes tamanhos tudo é mostrado, em pequenos apenas o núcleo mais reconhecível. Daí o princípio principal: quanto menor o tamanho do display, mais simples a versão deve ser.

## Os níveis de um logotipo adaptativo

O sistema clássico é de três ou quatro passos, do total ao mínimo, e cada passo deixa cair o que pára de ler no tamanho anterior:

| Versão | O que mostra | Onde é usado |
| --- | --- | --- |
| Completo | Símbolo + nome na íntegra | Cabeçalho do site, apresentações, impressão |
| Reduzida | Símbolo + nome curto, ou símbolo apenas | Comprimido, cabeçalho estreito, móvel |
| Compacta | Símbolo ou [monograma](../chto-takoe-monogramma/) Apenas | Avatares, menus móveis, aplicativos |
| Mínimo | Um ícone para um 16-32px [favicon](../kak-sdelat-favicon/) | Página do navegador, favoritos |

Nem toda marca precisa de todos os quatro passos — um pequeno projeto consegue com dois, a versão completa e um ícone — mas a lógica é a mesma em todos os lugares.

## Como marcas bem conhecidas fazem isso

Que esta lógica não é teoria é visível em grandes marcas. [Google](../../logos/search/google/) encolhe seu wordmark completo para o "G" colorido — exatamente o que você vê no [favicon](../kak-sdelat-favicon/) e em aplicativos móveis. [Spotify](../../logos/media/spotify/) é quase sempre representado na sua interface pelo símbolo redondo sozinho, e [VK](../../logos/social/vk/) usa o wordmark completo ou um compacto [monograma](../chto-takoe-monogramma/) dependendo da colocação.

E o [Apple](../../logos/tech/apple/) símbolo é auto-suficiente completamente — funciona desde outdoor até favicon inalterado, porque é extremamente simples de começar. E isso sugere uma conclusão mais importante do que qualquer passo: quanto mais simples a marca de origem, menos versões ele precisa. Não é acidente que as marcas gastam anos [simplificar os seus logótipos](../pochemu-brendy-uproshchayut-logotipy/) — a simplificação melhora directamente a adaptabilidade, o que significa que começa antes de cortar versões, com a própria forma da marca.

## Como construir um logotipo adaptativo

Na prática, o edifício repete a mesma lógica. Você começa com a versão completa no vector — a fonte deve ser [SVG](../svg-ili-png-dlya-logotipa/) ou IA, de onde cada derivada vem sem perda (por que vetor - em [vetor vs raster](../vektor-i-rastr-raznica/)Depois, na marca, encontras a parte reconhecível por si só — o símbolo, primeira letra, [monograma](../chto-takoe-monogramma/): torna-se a base da versão compacta. Então você simplifica essa base para tamanhos pequenos, removendo linhas finas, texto pequeno, gradientes e sombras — tudo o que desaparece em miniatura. E separadamente você prepara um ícone quadrado para 16-32 pixels para o [favicon](../kak-sdelat-favicon/). A verificação principal é olhar para cada versão não na maquete em 100%, mas em seu tamanho real, onde ele vai sentar.

:::tip A regra "encolher para um ícone"
Um teste de adaptabilidade simples: encolhe o logotipo para 16 pixels e olha de longe. Se a marca ainda é reconhecível — o sistema é bom. Se se transformar numa bolha — é preciso uma versão simplificada separada para tamanhos pequenos, e é melhor torná-la deliberadamente do que confiar em "ele vai fazer".
:::

## Como substituir versões em um site

Quando as versões estão prontas, em um site o direito é substituído pela largura da tela — via `<picture>` ou consultas de mídia CSS:

```html
<picture>
  <source media="(max-width: 600px)" srcset="logo-mark.svg">   <!-- narrow screen: symbol only -->
  <img src="logo-full.svg" alt="Logo">                          <!-- wide: full version -->
</picture>
```

No móvel, um símbolo compacto mostra, no tela, o wordmark completo. O mesmo princípio de "uma versão dedicada para cada contexto" subjacente [Tamanhos de logotipo para diferentes plataformas](../razmery-logotipa-dlya-sajta-i-socsetej/), onde cada rede social tem suas próprias necessidades para o avatar e cobrir.

## Adaptabilidade faz parte de uma ideia maior de uma marca flexível

O tamanho não é a única dimensão que uma marca tem de se adaptar, e a adaptabilidade naturalmente se encontra ao lado de duas tarefas relacionadas. Além do tamanho, um logotipo deve trabalhar na luz e na escuridão — uma avaria separada, [um logótipo para o modo escuro](../logotip-dlya-temnoj-temy/). E deve existir em diferentes formatos — [SVG](../svg-ili-png-dlya-logotipa/) para a web, [PNG](../png-ili-jpg-chto-luchshe/) para email e apresentações (uma visão geral completa — em [qual formato um logotipo precisa](../v-kakom-formate-nuzhen-logotip/)). E se a marca muda não só pelo tamanho, mas pelo preenchimento, isso já é um [logótipo dinâmico](../dinamicheskij-logotip/) — o próximo passo da mesma ideia.

:::warning Não confunda adaptabilidade com alongamento
Um logotipo adaptativo é versões diferentes para tamanhos diferentes, não um arquivo que CSS encolhe para 16 pixels. [parece borrado](../pochemu-logotip-razmytyj/) O objetivo da adaptabilidade é substituir uma forma deliberadamente simplificada por cada tamanho em vez de depender da escala.
:::

## A pequena viagem

Um logotipo adaptativo é um sistema de várias versões de uma marca, cada uma destinada para o seu intervalo de tamanho, porque encolhendo um arquivo não simplifica detalhes, mas apenas os mescla. [favicon](../kak-sdelat-favicon/) ícone — e o princípio principal é simples: quanto menor o tamanho, mais simples a versão. [vetor](../svg-ili-png-dlya-logotipa/) e substituída por largura de tela. E como a marca de origem mais simples, as versões menos necessárias, adaptabilidade real começa não com a fatia de arquivos, mas com o [simplicidade](../pochemu-brendy-uproshchayut-logotipy/) da própria forma.

Para ver como marcas simplificadas de marcas bem conhecidas são construídas — e baixar qualquer em SVG ou PNG — vá para o [Catálogo do logotipo do rastreamento](../../logos/).
