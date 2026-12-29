---
title: Por que o favicon aparece na aba do navegador e some da busca
description: Confira tamanhos e endereços de ícones ausentes ou desatualizados no Google, no Yandex e nas fontes de respostas de IA após uma mudança de marca.
tags: Favicon, SEO, Busca
---
Faz um mês que o ícone novo aparece na aba do navegador. Os resultados da busca ainda mostram o antigo. Um colega abre o site em outro computador e envia uma captura com uma terceira versão, um símbolo cinza genérico. Qual dos três precisa de correção?

Primeiro descubra de onde veio cada imagem. Um **favicon** identifica o site nas abas e nos favoritos do navegador. Os buscadores também podem exibi-lo ao lado de um link. O navegador e o rastreador de pesquisa podem escolher arquivos diferentes e recuperá-los em momentos diferentes. Com uma lista de fontes em uma resposta AI, há mais uma coisa a verificar antes de tocar na arte. Para onde a citação realmente leva?

## Encontre a página que ainda mostra a marca antiga

Abra o resultado e copie o endereço assim que a página estiver carregada. Compare-o com o endereço da página inicial onde você verificou o novo design. Preste especial atenção à parte entre a barra dupla e a próxima barra simples. Uma loja, uma revista e um centro de ajuda para a mesma empresa podem usar diferentes subdomínios.

Imagine uma escola de fotografia no `example.org`, uma coleção de lições no `example.org/lessons/` e um horário no `classes.example.org`. Todas as três páginas compartilham um layout. Para um aluno, eles pertencem à mesma escola. Os dois primeiros compartilham um nome de host. O horário tem um nome de acolhimento próprio.

Nas suas [diretrizes de favicon](https://developers.google.com/search/docs/appearance/favicon-in-search), [Google](../../logos/search/google/) associa um único ícone com cada hostname. Dois diretórios nesse host compartilham um favicon nos resultados de pesquisa se o motor exibir um. O horário em seu subdomínio separado pode ter um ícone diferente.

Suponha que você atualizou o modelo de lição sozinho. A nova arte aparece na guia quando você abre uma lição. O rastreador procura uma referência de favicon na página inicial desse host. Então comece por aí, mesmo que a maioria dos visitantes aterre diretamente em lições individuais.

| Onde o problema aparece | O que inspecionar |
| --- | --- |
| Aba do navegador para uma lição | Essa lição e as imagens referenciadas em sua fonte |
| Resultado da busca para a lição | A página inicial da escola e os arquivos que ela faz referência |
| Link para o calendário | A página inicial do subdomínio de calendário |
| Fonte em uma resposta AI | O URL de citação e o endereço final após redirecionamentos |

Salve uma captura de tela de cada resultado afetado com o título da página visível. A poucos dias a partir de agora, uma pequena safra do ícone por si só lhe dirá pouco sobre se veio de uma lição ou do cronograma. Registre a data, endereço e serviço para que você possa distinguir uma nova observação de uma captura de tela antiga.

## Localize todos os arquivos que o navegador pode escolher

Abra a fonte da página inicial usando o menu do navegador. Encontre o `icon` e olhe através dos elementos do `link` perto do início do documento. Em `<link rel="icon" href="/school.png" sizes="120x120">`, as peças úteis são o caminho do arquivo em `href` e as dimensões declaradas em `sizes`.

Um caminho que começa com uma barra começa na raiz do site. Para a nossa escola, isso significa `https://example.org/school.png`. Abra o endereço em uma nova guia para ver a imagem que o servidor retorna. Repita para cada ícone que você encontrar, incluindo `apple-touch-icon`. Grave o que você recebe no endereço convencional `/favicon.ico` também.

Esse primeiro corte faz a diferença. Se a página no `https://example.org/lessons/` faz referência ao `school.png` e o documento não tem URL de base especial, o navegador solicita o `https://example.org/lessons/school.png`. Na página inicial, a mesma referência resolve `https://example.org/school.png`. Uma linha em um modelo compartilhado produziu dois endereços. O desenvolvedor pode ter carregado apenas um arquivo.

Um endereço que traz uma tela de login ou o menu da página inicial ainda precisa de atenção. O site pode ter retornado uma página da web no lugar de uma imagem ausente. Olhe para o tipo de conteúdo e corpo de resposta no painel de rede. Para um PNG, espere `image/png` e a própria imagem. Uma resposta bem-sucedida com status 200 e uma página de texto o deixará sem a imagem.

## Como uma escola acabou com três ícones

A escola costumava ter uma câmera preta dentro de um círculo. Um designer criou uma abertura vermelha, preparou um SVG para o cabeçalho e exportou várias imagens pequenas. Um desenvolvedor atualizou o topo do site. Aqui está o que a nossa investigação pode vir a aparecer.

| Arquivo | O que abriu | Onde a referência apareceu |
| --- | --- | --- |
| `/mark.svg` | Abertura vermelha | Página inicial e lições |
| `/favicon.ico` | câmera preta | Modelo de página inicial antiga |
| `/school-120.png` | Página com um menu | Página inicial |
| `/apple-touch-icon.png` | câmera preta | Página inicial e lições |
| `https://classes.example.org/favicon.ico` | Calendário azul | Horário |

Agora temos uma explicação que vale a pena testar. Um navegador pode exibir o novo design. A página inicial ainda faz referência a duas cópias antigas. O arquivo raster de 120 pixels não abre completamente. O resultado da pesquisa por si só não pode nos dizer qual arquivo o rastreador escolheu, mas a lista já nos diz quais cópias precisam ser substituídas.

![Um diafragma novo, uma câmera antiga e um menu em três endereços de ícones](/assets/blog/favicon-v-poiske-i-nejrosetyah/example.webp "Abra cada URL separadamente. Neste exemplo, o endereço que termina em .png retorna uma página da web.")

Considere o calendário separadamente. Se a escola executar o calendário e controlar o modelo de subdomínio, dê a mesma abertura. Se um provedor externo lidar com reservas, descubra quem é o proprietário da página primeiro. A edição da página inicial da escola não pode alterar a arte finala do site de outra empresa.

No domínio da escola, exporte o conjunto completo do mesmo desenho. Restaure o PNG em seu endereço declarado. Visite cada URL novamente e verifique o conteúdo contra fundos claros e escuros. Registre quais arquivos mantiveram seus nomes e quando a nova arte ficou disponível. Essa data será útil quando você revisar o próximo rastreamento.

## Quais tamanhos preparar para os buscadores

[Google](../../logos/search/google/) requer uma imagem quadrada de pelo menos 8 × 8 pixels. Sua documentação recomenda um arquivo maior que 48 × 48. Os formatos suportados para pesquisa incluem PNG e ICO. Mesmo que seu navegador exiba um SVG, dê ao rastreador uma opção de raster adequada também.

[Yandex](../../logos/search/yandex/) lista 120 × 120, 32 × 32 e 16 × 16 pixels em seu [guia para proprietários de sites](https://yandex.ru/support/webmaster/ru/search-results/favicon). O tamanho maior ou um SVG pode melhorar a definição em todos os seus serviços. O mesmo guia explica algo particularmente relevante para a escola. Um rastreador pode selecionar qualquer arquivo adequado de várias opções, incluindo a imagem especificada como `apple-touch-icon`.

Um PNG quadrado de 120 pixels por lado atende às duas recomendações de tamanho. Faz uma exportação útil, mesmo que o designer mantenha um [mestre do vetor](../svg-ili-png-dlya-logotipa/). Remova referências duplicadas obsoletas e certifique-se de que cada tamanho restante mostre a mesma marca.

:::tip Confira o resultado antes de publicar
[gerador de favicon](../../tools/favicon-generator/) aceita sua arte, visualiza-lo em uma guia e mostra 16, 32 e 48 versões de pixels lado a lado. Baixe o pacote e siga nosso [guia de instalação](../kak-sdelat-favicon/) para conectar os arquivos às suas páginas.
:::

## O que dá para ver em 16 pixels?

A abertura vermelha tem seis lâminas separadas por lacunas brancas estreitas. Em um quadrado de 120 pixels cada lacuna mede três pixels. Escale a imagem para 16 pixels e a largura calculada cai para 0,4 pixels. Uma linha branca pode se tornar uma borda vermelha pálida. Perca todas as seis linhas e a guia contém um ponto vermelho.

Faça outra versão com uma abertura central mais ampla e mais espaço entre as lâminas. Coloque ambas as versões entre os ícones de outros [serviços de educação](../logotipy-obrazovatelnyh-servisov/). Veja a página com zoom normal. Você pode escolher a abertura quando há mais três círculos vermelhos nas proximidades?

Se a imagem ainda se mistura, mantenha um recorte distinto ou tente um [monograma](../chto-takoe-monogramma/). Escolha um detalhe que também apareça no logotipo completo. Alguém que vá de um resultado para o site deve reconhecer a mesma escola. Esta é uma razão prática para preparar um [logotipo responsivo](../adaptivnyj-logotip/) antes de construir o site.

Coloque o design contra uma superfície escura. Uma abertura transparente na abertura agora parecerá escura. Uma abrir branca permanecerá branca. Decida qual efeito você deseja. Se a borda desaparecer no [modo escuro](../logotip-dlya-temnoj-temy/), tente um sólido apoio ou ajuste o contraste da forma em si. Verifique o PNG mais simples também. Pode aparecer em busca, independentemente do tema do navegador.

### Compare abas, favoritos e tela inicial

Use uma lição que os alunos frequentemente revisitam em seus telefones. Abra-a entre várias outras páginas, salve-a em marcadores e adicione o site à tela inicial de um telefone de teste se seus alunos usarem essa opção. Compare os três resultados com os arquivos de origem. Um atalho de telefone pode ter uma quantidade diferente de espaço em torno da abertura porque ele se baseia em um conjunto separado de ícones.

Suponha que o marcador e o atalho do telefone pareçam diferentes. Abra as duas imagens do mesmo tamanho em um editor e remova temporariamente a cor. Compare o número de lâminas, a posição da abertura e a direção em que elas se voltam. Esses detalhes devem identificar a escola, mesmo que os antecedentes sejam diferentes. Se uma abertura tiver uma abertura redonda e a outra um hexágono, verifique qual desenho o designer aprovou.

As margens externas podem variar. Um [ícone do aplicativo](../ikonka-prilozheniya/) pode precisar de espaço para cantos recortados. Em uma guia as mesmas margens podem levar vários pixels preciosos para longe do desenho. Mantenha o contorno consistente e escolha o espaçamento para se adequar a cada tamanho.

Finalmente peça a um aluno para encontrar a escola entre as guias abertas e retornar a uma lição particular. Se cada lição compartilha um ícone, os títulos da página têm que distingui-los. Coloque "Fotografia Noturna" ou "Iluminação de Estúdio" no início do título. Liderar com o nome da escola em cada página pode deixar uma fileira de fragmentos de título idênticos. Uma simples mudança de redação evita que você desenhe um conjunto separado de ícones para cada lição.

## Quais arquivos o robô consegue acessar?

Abra a página inicial e a imagem em uma janela do navegador onde você se desligou da sua conta. Certifique-se de que ambos estão acessíveis ao público. Verifique as regras `robots.txt` no host principal e no host da imagem se os arquivos vivem em outro lugar. Uma visita bem sucedida do seu computador só estabelece o que o seu navegador pode ver.

Para [Google](../../logos/search/google/) busca, Googlebot precisa de acesso à homepage e Googlebot-Image precisa de acesso ao arquivo. O motor de busca recomenda manter a URL do favicon estável. Após uma substituição, você pode solicitar outro rastreamento da página inicial através da ferramenta de inspeção de URL. Cumprir todos os requisitos ainda deixa a decisão de exibir um ícone com o mecanismo de pesquisa.

[Yandex](../../logos/search/yandex/), verifique os diagnósticos no painel do webmaster. O guia permite até duas semanas após o rastreador recuperar o favicon. Conte com esse evento. O dia em que o designer entregou o arquivo diz pouco sobre a data do rastreamento.

Uma vez que a guia e a página inicial pareçam corretas, o endereço funciona e o rastreador recuperou o novo arquivo, dê tempo para os resultados da pesquisa mudarem. Renomar a imagem diariamente tornará a investigação mais difícil. Você precisa procurar cinco versões diferentes nos registros de solicitação.

## Por que uma resposta de IA pode exibir outra imagem

Imagine perguntar onde se inscrever para uma aula de fotografia noturna. Uma resposta pode mencionar a escola, citar uma revisão e vincular a um formulário de reserva. Expanda as fontes antes de investigar a imagem. Qual página aparece ao lado dela? Se uma revista da cidade publicou a revisão, sua própria marca faz sentido ao lado dessa citação.

Mesmo uma citação para o site certo pode levar direto ao horário. Verifique o nome do host novamente. Se corresponder, registre a data, o prompt, o serviço e o endereço completo. Compare a imagem com todas as versões do seu inventário de arquivos. Por vezes, essa comparação revela uma cópia esquecida da velha câmera.

Cada serviço pode apresentar fontes de forma diferente. Uma visão pode incluir uma pequena imagem, enquanto outra lista um domínio sozinho. O ícone não pode explicar por que uma fonte específica fez uma resposta. Nosso artigo sobre [preparando um site para pesquisa em IA](../sajt-dlya-nejrosetej-geo/) analisa o conteúdo da própria página.

Copie o destino do resultado. Se ele leva a um subdomínio da escola, repita a verificação na página inicial desse subdomínio. Ele pode ter seu próprio ícone, mesmo quando os horários parecem idênticos.

## O que enviar à equipe de desenvolvimento

A escola agora pode escrever um pedido preciso. "As guias homepage e lição mostram uma abertura vermelha. Os resultados da pesquisa para a lição ainda têm uma câmera preta. A fonte da página inicial faz referência a dois arquivos antigos e o endereço PNG da escola abre o menu de navegação. Anexados estão o inventário de URL, uma captura de tela do resultado e os novos arquivos de abertura. Estamos verificando o cronograma em seu host separado.

Após a correção, registre quando você verificou cada endereço e quando o próximo rastreamento ocorreu. Da próxima vez que alguém vir um novo ícone em uma aba e um antigo em outro lugar, você pode mostrar qual cópia ainda precisa de trabalho ou qual serviço ainda precisa atualizar seu resultado.