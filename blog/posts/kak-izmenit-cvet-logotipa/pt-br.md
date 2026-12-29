---
title: Como mudar a cor de um logotipo online
description: Guia passo a passo para recolorar um logotipo SVG no seu navegador — nenhum Photoshop ou Illustrator necessário. Casos de uso comum, erros para evitar e notas de direitos autorais.
tags: Logotipos, SVG, Cor
---
Um rodapé de um site escuro, e precisa de um logotipo branco. Impressão de cartão de visita chama para preto. Uma página de parceiro na paleta de outra pessoa pede o logotipo em suas cores. A tarefa surge constantemente, e há alguns anos atrás havia uma resposta: aberto [Illustrator](../../logos/design/illustrator/), encontre cada nó e recolore à mão. Hoje, a mesma operação se encaixa em um minuto, e sem um único programa instalado, bem no navegador. A razão está no formato do arquivo em si.

## Por que só o vetor pode ser recolorado

Toda a facilidade repousa em uma propriedade de SVG: nele, **cor é armazenada separadamente da forma**. Dentro de uma `<path>` tag sits um atributo como `fill="#005BFF"`, um parâmetro separado ao lado do desenho. Mude o valor e o preenchimento muda, enquanto linhas, curvas e proporções permanecem intocadas. Você está essencialmente editando um arquivo de texto.

PNG é o oposto, e isso explica toda a diferença. Em raster, a cor é **cozida em cada pixel**: para tornar um logotipo azul branco, você repinta milhares de pontos enquanto tip de pé ao redor de bordas anti- aliased. Isso é trabalho real em um editor gráfico em vez de trocar um valor. Daí a regra simples: apenas SVG recolores facilmente. Se tudo que você tem é um PNG, você vai precisar de um vetor primeiro; por que e como, nós cobrimos [SVG ou PNG para um logotipo](../svg-ili-png-dlya-logotipa/).

E como a cor no SVG vive em um valor comum você pode trocar, mudar não requer um editor pesado. Uma interface que mostra esses valores e permite que você clique neles é suficiente.

## Como alterar a cor no logotipo Trace

É exatamente assim que o editor em páginas de catálogo funciona: ele puxa as cores diretamente do SVG e permite que você substitua qualquer uma delas.

1. Abra a página do logotipo que você deseja no [catálogo](../../logos/).
2. Clique no logotipo para abrir o painel de edição.
3. Na **"Cores da bandeira"** bloco que você vê todas as cores usadas no SVG, o mesmo `fill` valores.
4. Clique em uma cor e escolha uma nova no seletor HSV, ou digite um código HEX exato se você já sabe.
5. Baixe o resultado como SVG ou PNG, ou copie o código pronto para colar em seu site.

Um detalhe importante remove o medo de arruinar algo: o histórico de edição suporta **desfazer e refazer**. Você pode correr através de cinco variantes e retornar ao original a qualquer momento; o arquivo no catálogo não muda, você trabalha em uma cópia. E se o logotipo é multicolor, ele tem vários preenchimentos independentes: você pode recolorar um detalhe e deixar o resto, ou colapsar tudo para uma única cor. Isso é o que decide quais tarefas levam dois cliques.

Uma nuance diz respeito à forma como você tira o resultado. Um SVG baixado armazena as novas cores dentro do arquivo, então é seguro entregar para desenvolvedores ou para uma loja de impressão. Copiado código se comporta de forma diferente: ele vai direto para a marcação HTML, e a cor lá vive como um parâmetro CSS comum que os estilos de página podem substituir. Para o modo escuro que é conveniente, porque uma marca recolora através de uma consulta de mídia sem segundo arquivo. Mas se a marcação já configura seu próprio `fill` para elementos aninhados, ele vai bater a cor que você escolheu, e a marca na página vai acabar em uma sombra que você nunca viu no editor.

## Onde isso é realmente necessário

O que se segue são exatamente as situações que o fizeram abrir este artigo.

- **Logotipo branco para um fundo escuro.** Substituir a cor principal por `#FFFFFF`. A movimentação padrão para rodapés, cabeçalhos escuros e slides de tema escuro, o próprio caso da introdução.
- **Versão de uma só cor.** Recolher todas as cores para um: preto para impressão de cartão de negócio, cinza para uma marca d'água foto. Menos cores significa impressão mais barato, mais previsível.
- **Logotipo para T-shirts e merch.** Aqui, uma versão de uma cor é quase sempre necessária: impressão de tecido multicolor é mais rápida e nem sempre disponível, então a marca prepara uma versão mono com antecedência.
- **Favicon ou ícone de aplicativo.** Em tamanhos minúsculos, uma versão simples e simplificada lê melhor do que uma versão multicolor, mais na [guia de favicon](../kak-sdelat-favicon/).
- **Adaptando-se a uma paleta de projeto.** Ajustando o logotipo de um parceiro às cores do layout, mas apenas se a diretriz da marca permitir. Retornaremos às diretrizes abaixo.

Três dos cinco cenários precisam de uma cor exacta e a exatidão não pode ser vista.

## Como encontrar o HEX exato antes de recolorar

Se você escolher uma sombra visualmente no coletor, o resultado quase sempre perde a cor da marca ligeiramente, ea lacuna entre "aproximadamente este azul" e um exato `#005BFF` é óbvio, especialmente ao lado do original. Então, quando você precisa de uma cor específica da marca, saiba o HEX com antecedência.

Para o arquivo fonte, o código já está mostrado no bloco "Cores da Marca" na página de logotipo, então não é necessário caçar. Mas se a sombra vem de um logotipo de terceiros, uma captura de tela ou o elemento de design de outra pessoa, você terá que lê- lo primeiro. Como fazer isso de forma confiável (eyedropper, screenshot, code) é coberto em [«Como encontrar a cor exata de um logotipo»](../kak-uznat-cvet-logotipa/). Com um HEX na mão, a recoloração passa a substituir um valor, e a falta já não é possível.

## Como verificar o contraste com os números

Um código exato resolve a primeira metade da tarefa. A segunda metade começa onde a marca de cor cai em um fundo específico, e aqui o olho engana tão facilmente quanto quando ele escolhe uma sombra.

Os limiares vêm do padrão de acessibilidade WCAG: grandes gráficos e elementos de interface precisam de uma razão de contraste de pelo menos 3:1 contra o fundo. Um logotipo formalmente não é texto, mas quando carrega o nome da empresa, legibilidade obedece aos mesmos números. Qualquer calculadora de contraste online verifica um par de cores: insira dois valores HEX e leia a relação.

Uma dificuldade separada aparece num fundo não uniforme. Uma foto ou gradiente sob o logotipo dá contraste diferente em diferentes pontos, e uma marca que lê no canto esquerdo desaparece no canto direito. A solução padrão aqui é uma placa de apoio: um painel semi- transparente sob a marca ou uma camada escurecida sobre toda a imagem. As orientações do sistema de pagamento fazem exatamente isso, prescrevendo qual versão do crachá vai em que fundo.

## O que fazer quando tudo que você tem é um PNG

Tudo o que está descrito até agora funciona com uma condição: um vetor está à mão. Mas o que geralmente chega é um PNG, baixado de algum site há muito tempo, e a questão de como recolorá-lo volta.

A resposta direta: encontrar o SVG primeiro, e virar para o raster apenas depois que a pesquisa falhar. Um vetor oficial quase sempre existe, e recuperá-lo é mais rápido do que lutar com pixels. Verifique a página da marca em [nosso catálogo](../../logos/), o kit de imprensa no site da empresa e sua seção "Media"; a ordem de pesquisa completa está coberta [como baixar um logotipo de um site](../kak-skachat-logotip-s-sajta/).

Quando não existe nenhum vector em qualquer lado, a recoloração de um PNG permanece possível, embora a dificuldade dependa da marca. Um logotipo de uma única cor num fundo transparente leva um minuto: em qualquer editor, você sobrepõe uma camada da cor necessária num modo de mistura que preserva o canal alfa. Uma marca com gradientes, sombras ou várias cores resiste a isto, porque cada sombra tem de ser seleccionada separadamente e as bordas anti- aliasadas ao longo do contorno ainda mantêm traços da cor antiga. Nessa situação, é mais barato converter o logotipo para vector uma vez e trabalhar com ele depois; os métodos e armadilhas são recolhidos em [como converter um logotipo para vetor](../kak-perevesti-logotip-v-vektor/).

## Erros comuns

Quase todos os problemas de recoloração se resumem a duas causas: confiar no olho onde um código é necessário e ignorar o contexto em que o logotipo cai.

:::warning Mudar a cor por olho em vez de por HEX
Se você precisar de uma sombra específica da marca, digite o HEX exato. Alguns por cento do brilho mostra instantaneamente.
:::

:::warning Baixo contraste em um novo fundo
Ao recolorar um logotipo branco ou luz, verifique o contraste com o fundo onde ele pousa, especialmente se a marca acabar em uma foto ou gradiente. Acende também uma marca em um fundo claro torna-se ilegível, e isso conta como um erro de acessibilidade.
:::

:::warning Recolorando elementos que você não deve tocar
Em alguns logotipos, certos detalhes (o ® ao lado do nome, um elemento de forma protegida) não podem ser alterados por orientação da marca, mesmo quando o editor tecnicamente permite. Aqui a liberdade técnica atinge um limite legal.
:::

O último erro leva para fora da interface e para a lei. Merece uma palavra separada: a ferramenta permitirá tudo, enquanto a marca pode proíbê-lo.

## Liberdade técnica não substitui direitos

O editor irá recolorir qualquer logotipo para qualquer cor, que é o seu trabalho. Mas a maioria das marcas publicar **orientações** para materiais oficiais (páginas de parceiros, comunicados de imprensa, apresentações com o logotipo de outra pessoa) verifique as regras da marca; na página de logotipo do nosso catálogo, nós ligamos as diretrizes quando é publicado.

As restrições típicas repetem- se da marca para a marca, e conhecê- las antecipadamente ajuda. Uma versão monocromática é normalmente permitida apenas em duas variantes: totalmente preta e totalmente branca. A recoloração para uma cor arbitrária é mais frequentemente proibida. A inversão (uma marca branca no fundo da marca) é permitida quase sempre, enquanto a cor da marca no fundo colorido de outra pessoa é quase nunca permitida. Que você pode fisicamente fazer um logotipo azul branco ainda não significa que a marca permite que a marca o mostre dessa forma. Onde a linha corre entre "permitido" e "não" com a marca de outra pessoa é coberta em detalhe em [«Pode usar o logotipo de outra pessoa»](../mozhno-li-ispolzovat-chuzhoy-logotip/).

## O que vem a seguir?

Um logotipo finalizado não precisa ser baixado como um arquivo. Copie o código SVG diretamente do editor e [colar em Figma](../kak-vstavit-logotip-v-figma/): ele pousa na tela totalmente vetorial e editável, como se você tivesse feito isso lá. De lá, a marca viaja para um layout do site, uma apresentação ou merch.

E se a versão recolorada for necessária regularmente, salve-a na biblioteca compartilhada da equipe; uma pasta pessoal não ajudará aqui. Caso contrário, em seis meses, cada designer começará a recolorir o logotipo do zero novamente e inevitavelmente perderá a sombra.

## Em suma

A recoloração de um logotipo deixou de ser um trabalho de designer precisamente porque o SVG armazena a cor como um valor separado; você pode alterá- la com um clique no navegador. Mas a facilidade da ferramenta termina onde dois limites começam: precisão (você precisa de um HEX e uma verificação de contraste) e direitos (você precisa da diretriz da marca). Tenha em mente e tente o editor de cores em qualquer logo em [nosso catálogo](../../logos/).
