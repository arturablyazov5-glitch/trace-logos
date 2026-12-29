---
title: Logotipos acessíveis na web. Como escolher o texto alternativo e testar o link
description: Defina o texto alternativo do link para a página inicial, da marca de um parceiro e de uma imagem decorativa. Confira as exceções de contraste das WCAG 2.2, o foco e a área clicável.
tags: Logotipo, Acessibilidade, Design
---
Imagine ouvir uma lista de links no leitor de tela. Primeiro vem “pássaro azul”, depois “comprar ingressos”, “horários” e “como chegar”. Qual deles leva de volta à página inicial do teatro? Quem preencheu o texto alternativo descreveu o logotipo com precisão e deixou de fora a única pista de que você precisava.

Para o texto certo, pergunte o que mudaria se você removesse a imagem. Você pode perder a única maneira de identificar um organizador. Você pode deixar um link sem nome. vezes o nome já está impresso e a página fica mais fácil de ouvir quando a segunda menção desaparece.

## Um pássaro, três funções

Pegue um teatro fictício chamado Voo. No cabeçalho do site, um pássaro carrega uma fita com o nome em seu bico. Selecione o desenho e você chegará à página inicial. O mesmo pássaro aparece entre os organizadores no pé de um programa de festival. No bilhete o designer repete o pássaro ao longo do stub como um padrão. A pasta de design contém um SVG. O editor da web precisa de três decisões.

![Um pássaro no link de navegação e uma estampa de pássaros no ingresso](/assets/blog/dostupnyj-logotip/example.webp "À esquerda, indique o destino do link. O ingresso já traz o nome do teatro e o leitor de tela pode pular a estampa.")

| Onde o pássaro aparece | O que o visitante precisa | Texto alternativo da imagem |
| --- | --- | --- |
| Apenas conteúdo do link de cabeçalho | Nome e destino do teatro | Voo teatro casa |
| Lista de organizadores sem etiquetas escritas | Quem está envolvido | Voo Teatro |
| Padrão ao lado do nome do teatro em um bilhete | O padrão não acrescenta nenhuma informação | Valor vazio `alt=""` |

Para o primeiro caso, abra o link e verifique o destino. Se for direto para o programa, tente "Programa de Teatro de Voo". Alguém que abra uma lista de links fora da página terá o nome e o destino. Os exemplos [W3C para imagens funcionais](https://www.w3.org/WAI/tutorials/images/functional/) mostram este uso de uma alternativa de texto.

Para o segundo, verifique o título da lista. Em "Organizadores" o nome do teatro é suficiente. Se o fundador, produtor e agência de bilhetes compartilhar uma linha, rotule seus papéis em texto visível. Mesmo alguém que reconhece o pássaro imediatamente pode não ter ideia de como o festival divide responsabilidades. Após um cancelamento, essa pessoa precisará saber quem lida com ingressos.

Para a repetição decorativa, mantenha o atributo alt e deixe seu valor vazio. Omitir o atributo pode fazer com que um leitor de tela anuncie um nome de arquivo. Em uma longa lista de bilhetes que o ruído extra pode preceder cada número de assento.

E se o teatro publicar uma história do emblema? Um pássaro velho com asas abaixadas senta-se ao lado de um novo com asas levantadas. Agora o desenho em si precisa de uma descrição. Se a legenda já explica as diferenças em detalhe, encurte a alternativa e ouça toda a passagem. Verifique se o leitor pode combinar cada descrição com a versão correta.

[o logotipo do organizador sem fins lucrativos](../logotip-dlya-nko/) pode desempenhar dois papéis no mesmo cartaz. Na lista de parceiros, identifica uma instituição de caridade. Além das regras de doação, ele vincula ao coordenador. Leia os links em voz alta em sequência. Qual você seguiria para perguntar sobre doar um casaco?

## Por que o leitor de tela repete o nome

Em uma ampla exposição o designer coloca "Flight theater home" à direita do pássaro. O desenvolvedor coloca essas palavras no mesmo link e mantém o texto alternativo original. O link agora tem duas fontes de redação idênticas. Inspecione o nome acessível no navegador. Esta é a tecnologia de suporte de string usa para identificar o elemento para uma pessoa.

Se o texto visível já nomear o teatro e o destino, dê à imagem um alt vazio. Mantenha a imagem e as palavras dentro de um link. Pressione Tab para mover-se através do cabeçalho. Se a imagem e o texto eram links separados antes, pode ter havido duas paradas no caminho para a mesma página. Um fará depois de combiná-los. Teste o caminho de volta com Shift e Tab também.

Estreitar a janela. No nosso cabeçalho as palavras desaparecem para dar espaço para um selecionador de data. Se a implementação as removeu da árvore de acessibilidade também, o link contém apenas uma imagem com um alt vazio. Um leitor de tela pode agora anunciar a URL. A versão ampla ainda passa no teste. É por isso que a segunda medição é importante.

Você pode manter o rótulo na marcação e escondê-lo visualmente em telas pequenas usando um método que mantém as palavras disponíveis para a tecnologia assistiva. Se o link contiver apenas uma imagem em todos os tamanhos, você pode dar a essa imagem uma alt útil. Amplie a janela novamente para se certificar de que você evitou uma segunda cópia do nome.

### Teste o controle por voz

O visitante vê “Flight” na faixa e diz essa palavra para ativar o link. Se o desenvolvedor substituiu o nome por meio de `aria-label` e escreveu apenas “Início”, a pista visual desaparece do nome acessível. Coloque o nome do teatro de volta no início. Compare o resultado com [critério 2.5.3 no rótulo](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html).

Um SVG incorporado diretamente na página precisa de seu próprio teste. Não tem equivalente ao atributo alt em um elemento img. Para esta viagem você pode fornecer o texto no link e esconder o desenho redundante dentro com `aria-hidden="true"`. Inspecione o resultado. O atributo pertence apenas ao gráfico. Escondendo todo o link poderia deixar os usuários de teclado em um controle que o leitor de tela não pode explicar.

## Qual requisito de contraste vale para o logotipo?

A primeira auditoria de cabeçalho pode colocar a letra pálida na fita no mesmo relatório que o preço do bilhete e o botão de compra. Veja essas entradas separadamente. [WCAG 2.2 critério 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) faz uma exceção para o texto que faz parte de um logotipo ou marca. Esse critério não estabelece nenhuma proporção mínima para a letra na marca.

Para o texto comum da página, o limite habitual do nível AA é de 4,5 para 1. Para texto grande, conforme definido pelas WCAG, é de 3 para 1. Confira separadamente a linha cinza “Começa às 7 da noite” ao lado do pássaro. Mesmo que o designer exporte ambos em um arquivo, os visitantes ainda precisam da hora de início. Mova o cronograma para o texto comum que o editor pode atualizar.

Os controles e gráficos têm um [critério separado, 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). Para obter informações visuais necessárias para identificar um controle e seu estado, verifique se há uma proporção de 3 a 1 em relação às cores adjacentes, levando em conta as exceções no critério. Nosso teatro tem um botão de data representado apenas por um calendário. Meça os traços do calendário contra o botão. O tratamento especial das letras na fita não diz nada sobre esses traços.

Mesmo onde as palavras na fita não têm mínimo formal, tente lê-las sob as condições do visitante. Em um cartaz, o pássaro branco pousa sobre uma área brilhante de uma fotografia de palco. Ajuste a colheita. Se o problema se repetir com o próximo show, dê à marca seu próprio fundo ou reserve um local permanente fora da fotografia.

Amostra o primeiro plano e o fundo do estado real da página. Um painel translúcido sobre uma fotografia dá diferentes pares de cores sob letras diferentes. Verifique a área mais clara atrás de letras brancas e a mais escura atrás de letras escuras. Salve uma captura de tela com a largura da janela. Uma única cor de marca em um relatório deixará um colega incapaz de reproduzir o resultado.

:::tip O que a escala de cinza revela
Faça uma cópia em escala de cinza do cabeçalho. Você pode distinguir as asas da fita e dizer qual local é selecionado? Uma distinção perdida lhe dá um lugar para investigar. Um [logotipo monocromático](../cherno-belyj-logotip/) ajuda a isolar a silhueta. Nenhum exercício simula todo tipo de visão de cores ou substitui uma medição de contraste.
:::

## Quando só a cor diferencia as unidades

O teatro tem um palco principal e um estúdio. Um pássaro aparece em azul e o outro em verde. O público tem que lembrar a chave no topo e usar a cor de cada linha para descobrir onde ir. Com um zoom mais alto, a chave está fora da janela. Mesmo as pessoas que podem ver as duas cores claramente podem ir para o endereço errado.

Escreva o palco ao lado de cada performance. Inclua o endereço e a entrada na confirmação. Os regulares podem digitalizar por cor e os recém-chegados podem ler as palavras. Cobrir o topo da agenda com a mão e tentar escolher duas performances no mesmo palco. Abra o bilhete e comparar o nome do palco com o cronograma.

Se o espaço estiver apertado, escolha rótulos curtos que façam sentido sem a chave. "Principal" e "Estúdio" funcionam sob um título que diz "Estágio". Iniciais individuais em aves semelhantes precisam de outra explicação. Verifique o que acontece quando os cartões empilham em uma coluna e o cabeçalho da coluna desaparece.

:::warning O ícone da aba tem outra função
Experimente o pássaro sem sua pequena fita em 16 pixels em um fundo claro e escuro. Se tudo o que você vê é uma bolha, prepare uma [versão compacta](../adaptivnyj-logotip/). Isso ajuda você a escolher um [favicon](../favicon-v-poiske-i-nejrosetyah/). O link de cabeçalho ainda precisa de um nome útil e foco visível.
:::

## Como encontrar os limites do link sem mouse

Comece na barra de endereço e use Tab. Registre quando você vê o foco no logotipo. Você pode ver o contorno sobre um cabeçalho branco e um [fundo escuro](../logotip-dlya-temnoj-temy/)? Um recipiente arredondado corta os cantos? Pressione Enter e verifique a página que você alcançar.

Role a agenda e volte para o logotipo com o teclado. Um banner pegajoso anunciando uma mudança de horário pode cobri-lo. [Critério 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) no nível AA exige que o conteúdo criado pelo autor nunca deve obscurecer completamente o componente focado. Para este teatro, o objetivo é manter todo o pássaro e contorno visível para que o visitante possa dizer onde eles estão.

Alternar para tocar. Destaque os limites do link no inspetor. O desenho pode ter 18 pixels de largura, enquanto o preenchimento dentro do link dá um alvo de 36 por 36. Espaço fora do link não conta para a sua área. Encontre onde o botão de data adjacente começa.

[WCAG 2.2 critério 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) define uma linha de base de 24 por 24 pixels CSS no nível AA. As exceções incluem espaçamento entre alvos. Se você tiver espaço, amplie o link em si. Para um layout denso, compare seus alvos com os exemplos de círculo na explicação do critério.

### O que muda ao ampliar a página?

Duplique o zoom do navegador. Em nosso cabeçalho os botões agora formam uma segunda linha. Uma tira translúcida por baixo usada para sobrepor apenas a borda de uma foto. Quando o pássaro recebe foco, a parte inferior do contorno agora coincide com essa tira. Pressione Tab e voltar. Se você pode ver a mudança em apenas uma direção, capturar ambas as paradas em sequência.

Abra o menu e feche-o com o teclado. Onde o foco retorna? Se um menu preencher a tela enquanto o contorno do foco continua se movendo atrás dele, registre um problema de navegação separado. Melhorar o contraste do pássaro deixará esse problema intocado.

Tente um tema de contraste do sistema se o computador de teste oferecer um. Compare o link antes e depois de receber foco. No tema padrão, o designer usou apenas uma sombra. As cores do sistema podem remover a sombra. Dê ao link focado um contorno explícito e repita a rota através do menu. Verifique os botões adjacentes que compartilham o estilo.

Dê ao desenvolvedor duas capturas de tela da mesma área. Mostre o foco no elemento anterior no primeiro e no pássaro no segundo. Inclua a sequência de teclas e a configuração de zoom. Uma única captura de tela sem contorno deixa o desenvolvedor adivinhando onde estava o foco.

## Como explicar o problema à equipe de desenvolvimento

Substituir "logotipo inacessível" por uma ação reproduzível. Por exemplo, na página de desempenho com uma largura de janela de 360 pixels, o primeiro link após o link de pular é lido como um URL. Em 960 pixels é lido como "Flight theater home." Anexe a árvore de acessibilidade para ambas as larguras e o nome que você espera ouvir em ambos os casos.

Registre o sistema operacional, navegador e leitor de tela. O anúncio exato de uma função de link pode variar. Peça a alguém para voltar de uma página de desempenho para a página inicial, selecione o estágio do estúdio e encontre o endereço em um bilhete. Deixe-os terminar sem dicas sobre o pássaro.

Se eles retornarem com sucesso e escolherem o local errado, revise os rótulos na programação. Se eles nomearem o estágio certo e perderem o link enquanto usam o teclado, inspecione o contorno e a ordem de foco. Cada resultado dá à equipe um lugar específico para começar. Registre qual jornada você testou para que o resto do site possa ser auditado separadamente.