---
title: Um logotipo para uma assinatura de email — Como inseri-lo para que ele não quebra
description: Como adicionar um logotipo a uma assinatura de e-mail: por que você não pode usar SVG, que tamanho e formato escolher, como evitar um fundo branco e uma imagem "quebrada". Uma quebra prática para clientes de Gmail, Outlook e e-mail.
tags: Logotipo, E- mail, PNG
---
Uma assinatura de email é uma pequena mas notável vitrine de marca: cada destinatário vê-a, muitas vezes várias vezes em um tópico. E é no email que um logotipo quebra mais frequentemente: às vezes ele não exibe em tudo, às vezes ele cresce um retângulo branco, às vezes ele "pesa" mais do que o próprio email. Todos esses problemas têm uma causa — o e-mail não é construído como um navegador, e é o ambiente mais fino para imagens de todos. Então, um logotipo de assinatura deve ser preparado com base não em "o que é mais bonito" mas em que email é capaz de mostrar.

## Por que um logotipo quebra em e-mail

Para entender o que fazer, primeiro temos que ver por que ele quebra. Clientes de e-mail diferentes — Gmail, Outlook, Apple Mail, aplicativos móveis — mostram mensagens de sua própria maneira e recursos fortemente cortados, e, portanto, quatro falhas típicas. [SVG](../svg-ili-png-dlya-logotipa/), e o destinatário vê espaço vazio em vez da marca. O segundo: um retângulo branco — se o logotipo estiver num fundo opaco, aparece um bloco branco em torno dele num tema de e- mail escuro. O terceiro: uma imagem "quebrada" — se o logotipo estiver numa ligação não disponível, aparece um ícone de imagem quebrada. E o quarto: um arquivo pesado — um arquivo grande [PNG](../png-ili-jpg-chto-luchshe/) incha cada e-mail (em peso — em [como reduzir o peso PNG](../kak-umenshit-ves-png/)).

A armadilha do e-mail é que o autor vê sua própria assinatura como perfeita — em seu cliente, em sua tela, em seu tema. Mas os destinatários abrem-na em uma dúzia de programas diferentes, e há superfícies que o autor não viu: no Outlook corporativo a marca desapareceu, no tema escuro de um colega um selo branco iluminado em torno dele, em um telefone a imagem não terminou de carregar e pendurada como um ícone "quebrado". É exatamente por isso que uma assinatura não pode ser julgada "de seu lado": o que funciona em uma tela não diz nada sobre como os outros vão vê-la - e centenas de pessoas a vêem.

## Que formato e tamanho escolher

Cada uma dessas falhas sugere diretamente a solução. Como SVG não exibe, o formato tomado é raster — a **[PNG](../png-ili-jpg-chto-luchshe/) com um fundo transparente**: abre em toda parte e não dá suporte branco (se você precisa de efeitos ou uma foto, JPG é possível, mas sem transparência; a diferença — em [PNG ou JPG — o que é melhor](../png-ili-jpg-chto-luchshe/)). Como um arquivo pesado prejudica, o tamanho é mantido pequeno: uma altura de 100-200 pixels é geralmente suficiente, e a imagem é preparada para o tamanho real do display, não um gigante — o mesmo princípio que em um [logótipo adaptativo](../adaptivnyj-logotip/), e também cuidar de [peso](../ekologichnyj-veb-dizajn/). E para que a marca permaneça nítida em telas densas, o PNG é exportado em 2× o tamanho necessário e um tamanho menor definido na marcação da assinatura.

:::warning Não inserir SVG em uma assinatura
O erro mais comum é tomar o vetor "correto" [SVG](../svg-ili-png-dlya-logotipa/) e inseri-lo em uma assinatura, já que para um vetor de site realmente é melhor. Mas em sua tela ele mostra, e para metade dos destinatários — não, porque seu cliente de email não entende. [PNG](../png-ili-jpg-chto-luchshe/); SVG entretanto é mantido como a fonte a partir da qual um PNG do tamanho necessário é feito. A mesma regra funciona aqui como em qualquer lugar: o formato é escolhido para o ambiente, não o contrário.
:::

## Fundo transparente e modo escuro

O fundo merece atenção separada, porque muitos lêem emails em um tema escuro, e isso é duas armadilhas de uma só vez. Um fundo transparente é obrigatório — caso contrário, um retângulo branco aparece em torno da marca (como obtê-lo, em [um logotipo com fundo transparente](../logotip-s-prozrachnym-fonom/); e se não houver nenhuma versão pronta, o fundo é removido, como em [como remover um fundo de uma imagem](../kak-ubrat-fon-s-kartinki/)). Mas um fundo transparente por si só não é suficiente: um logotipo escuro em um fundo de e-mail escuro simplesmente desaparecerá, então uma versão clara é necessária — o mesmo princípio que em [um logótipo para o modo escuro](../logotip-dlya-temnoj-temy/). Uma opção universalmente segura é uma marca com contorno contrastante ou num suporte neutro da própria assinatura, que lê tanto na luz como na escuridão.

## Como inserir um logotipo em uma assinatura

Quando o arquivo estiver pronto, a inserção real permanece, e é feito em etapas. Primeiro você exporta um PNG do tamanho necessário com um fundo transparente. Então você coloca a imagem — ou envia- a para hospedagem confiável e insere- a através de um link absoluto, ou a adiciona através das configurações do cliente de e- mail. Em seguida, você define um link para que o logotipo seja clicável e leve para o site. Você deve adicionar texto alt - no caso da imagem não carregar, o destinatário pelo menos vê o nome da marca em vez de um ícone quebrado. E no final você verifica o resultado em clientes diferentes: envie um teste para o Gmail, Outlook e correio móvel, em temas claros e escuros - porque o e- mail é exatamente o ambiente onde "ele funciona para mim" não garante nada.

:::tip Coincidir a assinatura com a marca
O logotipo, cores e fonte na assinatura devem corresponder ao resto da marca — site, cartão de visita, social — porque uma assinatura é vista com mais frequência do que muita coisa. [consistência](../soglasovannost-brenda/) Não menos do que diferentes versões de marca em diferentes páginas do site. Uma assinatura é tanto um ponto de contato como uma [favicon](../favicon-v-poiske-i-nejrosetyah/) ou um avatar, e merece o mesmo cuidado.
:::

## A pequena viagem

Um logotipo para uma assinatura de email quebra mais frequentemente porque o e-mail é o ambiente mais fino para imagens: diferentes clientes cortam recursos, não mostram SVG, e se comportam de forma diferente com o fundo. [PNG](../png-ili-jpg-chto-luchshe/) com uma [Fundo transparente](../logotip-s-prozrachnym-fonom/) (não [SVG](../svg-ili-png-dlya-logotipa/)), pequeno em tamanho e luz, feito clicável, e dado o texto alt. Modo escuro está planejado para e uma versão leve preparado, e antes de usar a assinatura é testado em diferentes clientes de correio. E seu estilo é mantido unificado com a marca - parte de [consistência](../soglasovannost-brenda/).

Você pode baixar um logotipo, fazer uma versão leve e exportar um PNG para uma assinatura no [Catálogo do logotipo do rastreamento](../../logos/).
