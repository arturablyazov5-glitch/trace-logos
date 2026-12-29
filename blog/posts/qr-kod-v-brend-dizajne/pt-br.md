---
title: Como definir o tamanho do QR Code e testar na embalagem
description: Planeje a legenda, calcule a margem livre e teste o código impresso no saco ou na caixa com o produto dentro. Diferencie falhas de leitura de problemas no destino.
tags: QR Code, Design, Embalagens
---
Um pacote de café promete uma receita de café coado. Você aponta o celular para o QR Code e cai na página inicial da torrefação. A câmera leu o código de primeira. Onde estão as instruções para preparar aqueles grãos específicos?

Siga um cliente durante todo o caminho através dessa jornada antes de aprovar a embalagem. Peça-lhes para encontrar a receita, preparar a primeira xícara e mostrar-lhe onde eles encontraram a quantidade de água para usar. Você verá quais problemas o designer de embalagens pode corrigir, onde a impressora pode ajudar e quais perguntas pertencem ao editor do site.

Pegue uma gama fictícia de três cafés com uma receita diferente para cada um. A equipe quer um modelo de rótulo comum, um nome de variedade proeminente na frente e um código QR que se encaixa na identidade visual. Eles precisam de uma prova de impressão que eles podem assinar e um teste que eles podem repetir quando os grãos de café, endereços de página ou material de saco mudar.

## Comece pela promessa

Coloque um saco e um telefone na mesa. Termine a frase "Eu tirei meu telefone porque eu queria..." Um cliente pode querer saber quanto café para moer por xícara. Outro quer reordenar os mesmos grãos. Um terceiro quer verificar a data de assado. Anote suas palavras exatas. Em seguida, decida quais respostas cabem no saco. A data pode ir ao longo da costura. Uma única linha pode dar a proporção de café para água. Uma receita passo a passo com fotografias ganha a viagem para uma tela.

Isso dá-lhe uma legenda como "Como preparar este café em um pour-over." Você tem uma ação, um método e uma razão para usar o código nesta bolsa. Compare isso com "Scan me." Um cliente tem que tirar um telefone e abrir o link para descobrir o que a segunda mensagem significa. Teste a legenda cobrindo a praça com papel. Pergunte o que as pessoas esperam ver. Se eles esperam um vídeo e você escreveu instruções, tente "Uma receita de cinco passos".

Deixe um endereço curto ao lado do código para quem quiser digitá-lo. Peça a um colega para lê-lo em voz alta por telefone. Se eles tiverem que explicar letras maiúsculas, distinguir um zero de um O e repetir os hífens duas vezes, pergunte a quem gerencia o site para um caminho mais simples. Adicione um link regular para a listagem de produtos para os compradores que já estão olhando para a bolsa em um telefone.

Use o nome no rótulo como o título da página. Mostre o método, o peso do café e o volume de água imediatamente abaixo dele. A oferta de comprar outro saco pode esperar até depois das instruções. Se o terceiro café tiver apenas um guia geral de preparo do café, ajuste a legenda nesse rótulo antes que o designer duplique o layout em toda a faixa.

## Três sacos para três destinos

Atribua a cada versão um número de produção curto. Carregue-o através do rótulo, da arte finala do código e da lista de páginas do editor. Esses caminhos de exemplo são relativos ao site. Codifique o URL completo, incluindo o domínio em cada quadrado.

| Prova | Legenda | Caminho | Destino esperado |
| --- | --- | --- | --- |
| 01 | Café coado em cinco passos | /brew/sun | Pacote claro, receita de café coado |
| 02 | Preparo na xícara | /brew/hill | Pacote verde, receita na xícara |
| 03 | Métodos de preparo | /brew/lake | Pacote azul, escolha de métodos |

Uma mistura é fácil de perder se você verificar cada arquivo isoladamente. Todos os três códigos escaneiam e todas as três páginas carregam. Embaralhar as provas e entregá-las a uma pessoa. Dê a mesa para outra. O primeiro lê o número no papel e o título na tela. O segundo corresponde o par à mesa. Isso pegará um modelo no qual alguém mudou a cor e a legenda e deixou o código anterior no lugar.

Um caminho estável permite ao editor atualizar uma receita no mesmo endereço. Se o site se mover, o proprietário terá que manter o URL original funcionando ou redirecioná-lo para a nova receita. Descubra quem controla o domínio e quem pode mudar o destino daqui a um ano. A praça impressa ainda estará nas prateleiras da cozinha muito depois que o empreiteiro sair.

## Inclua a margem livre nas medidas

Amplie o primeiro código. Cada quadradinho da grade é um módulo. Um QR Code padrão precisa de uma margem livre de quatro módulos de cada lado. O [guia de dimensões do desenvolvedor](https://www.qrcode.com/en/howto/code.html) inclui um exemplo com os cálculos. Meça a partir da borda da matriz. Mantenha texto, bordas, padrões de fundo e as bordas das fotografias fora dessa faixa.

Suponha que a primeira matriz tenha 29 módulos de diâmetro. O designer escolhe uma largura do módulo de 0,5 mm para a prova. O padrão ocupa 14,5 mm. Cada margem adiciona 2 mm. Permitir 18,5 mm em ambas as direções. A legenda e qualquer quadro saem desse quadrado. Escolhemos o tamanho do módulo para a aritmética. A equipe concordará com o tamanho da produção com a impressora após o teste.

![Grade do QR Code com margem de quatro módulos](/assets/blog/qr-kod-v-brend-dizajne/example.webp "O desenho ocupa 29 módulos. Com mais quatro de cada lado, a impressão precisa de espaço para 37.")

Verifique se a arte fornecida já inclui as margens. Se a imagem completa mede 18,5 mm e você pode contar quatro células vazias em torno do padrão, o subsídio já está lá. Se alguém planta o fundo branco para os quadrados escuros, restaure o espaço claro no layout. É fácil perder esse erro em uma prancheta branca. Deslize um retângulo brilhante atrás da arte e veja o quão perto ela chega da grade.

O segundo rótulo tem um endereço mais longo. Suponha que a nova grade tenha 33 módulos. No mesmo passo, precisa de 20,5 mm, incluindo margens. Ajustá-lo no quadrado original reduz o tamanho do módulo para cerca de 0,45 mm. Faça uma nova prova. O tamanho da grade depende da versão do código, quantidade e tipo de dados e nível de correção de erro. Verifique as [tabelas de versão e capacidade](https://www.qrcode.com/en/about/version.html) para obter os detalhes.

:::warning O que mede o percentual de correção
[Especificação de correção de erro](https://www.qrcode.com/en/about/error_correction.html) descreve a recuperação em termos de palavras-chave, unidades de dados. Essa porcentagem não pode dizer quanta superfície você pode cobrir com artes. Se o briefing exigir uma marca dentro da matriz, siga o guia separado para [fazer um código QR com um logotipo](../qr-kod-s-logotipom/) e peça uma prova de controle sem a inserção.
:::

## Onde a marca pode aparecer

Para esta gama o logotipo fica fora da margem clara. Acima da praça, definir o método de preparo do café no mesmo tipo que o nome do café. Coloque o endereço abaixo. Estenda o painel colorido até a borda do rótulo no lado do texto. Imprima o código em tinta escura em um fundo claro. As instruções estarão em um lugar familiar, seja qual for o café que o cliente escolher na próxima vez.

Suponha que o diretor de arte queira módulos verde escuro e cantos arredondados. Faça um controle preto e uma prova verde com geometria idêntica. Para a terceira prova, volte ao preto e mude apenas a forma. Numerar as costas. Se você mudar a cor, a forma e o papel juntos, uma varredura fracassada diz pouco sobre qual mudança reverter.

Segure o saco no comprimento do braço. O que chama sua atenção primeiro, a receita ou o quadro decorativo? Vire o saco e tente ler a legenda. Nosso guia para [logos na embalagem](../logotip-na-upakovke/) cobre o nome na frente. Aqui você precisa de uma superfície que um cliente pode segurar confortavelmente na frente de uma câmera.

## Como ganhar espaço em um rótulo estreito

Volte para o segundo cálculo. Há exatamente 20 mm antes da dobra. Um quadrado de 20,5 mm irá cruzá-lo. Verifique o endereço para um nome de campanha longo. O editor pode substituí-lo por um caminho permanente curto no mesmo site? Gerar um código novo e contar os módulos novamente. Mesmo um endereço muito mais curto pode deixar a grade inalterada se os dados ainda se encaixam na mesma versão.

Se isso falhar, corte duas tiras de papel na largura do rótulo. Coloque a legenda ao lado do código em um e acima dele no outro. O primeiro cruza a dobra. O segundo empurra a história do torrador para baixo do saco. Corte a frase que repete a frente e veja quanta altura isso libera. Verifique as informações do produto com a pessoa responsável pela rotulagem. Mantenha o espaço reservado para os detalhes necessários.

A receita poderia ir em um cartão na caixa de transporte? Repita o nome da variedade no cartão. Peça a um empacotador para montar uma ordem de dois cafés diferentes com as inserções certas. Se eles tiverem que reabrir a caixa para verificar o emparelhamento, a decisão adiciona trabalho a cada remessa. Um endereço impresso curto na bolsa e um link direto no e-mail de confirmação podem ser mais fáceis.

Sacos de varejo chegam sem essa caixa. Liste as peças que os clientes realmente levam para casa através de cada canal de vendas. Apenas a bolsa vai para todos os lugares neste exemplo. A equipe move o painel para a etiqueta traseira mais ampla e pede uma prova para cada café.

## Que problemas a prova plana esconde

Encha o saco ao seu peso de venda normal e sele-o. O rótulo estava plano na mesa. Agora sua borda envolve um guisset lateral. Se ele leva ambas as mãos para suavizar o saco, como o cliente segurará o telefone? Mova o painel em direção ao centro da área plana e repita. Abra a bolsa, despeje metade do conteúdo e tente mais uma vez.

Para uma caixa, monte o branco e grave a fita em branco e a aba fechada. Suponha que a fita cruze um canto do código. Uma faixa de brilho aparece sob uma lâmpada. Mova a fita primeiro, mantendo o código no lugar. Em seguida, tente outro lado da caixa. Que arranjo a equipe pode reproduzir à mão centenas de vezes? Tire uma foto de uma caixa acabada mostrando onde a fita deve parar.

Com uma etiqueta transparente, verifique o que mostra através dos quadrados pálidos. Coloque uma amostra em papel branco e outra em um frasco cheio. Se o contraste cair no frasco, peça à impressora um suporte opaco. Solicite o mesmo acabamento que você planeja encomendar. Uma impressão de escritório fosca diz muito pouco sobre reflexões sobre filme brilhante.

## Anote em que ponto a tentativa parou

Experimente vários telefones que seus clientes realmente usam. Comece com a câmera normal e deixe o cliente pegar o saco naturalmente. Permita que eles terminem sem treinamento. Grave se eles se movem para uma janela, vire a bolsa ou mude a distância. Repita com o controle no mesmo local.

- **Não encontraram o código.** Observe onde eles cuidam depois de ler o nome do café. Mova a legenda para mais perto das instruções ou dê-lhes uma pista clara na parte de trás.
- **A câmera não mostrou nenhum link.** Compare com o controle. Verifique dobras, reflexões, margens claras e o tamanho do módulo impresso.
- **O endereço apareceu, mas a página não carregou.** Copie-o da tela, abra-o manualmente e compare-o com a mesa do editor. Verifique a conexão e os redirecionamentos.
- **A receita era para outro café.** Retenha esse rótulo. Combine o número no arquivo de design, arquivo de impressão e saco acabado.

"Trabalha bem" dá o próximo turno pouco para continuar. Tente um registro que alguém pode reproduzir um mês depois. "Prova 02, saco cheio, luz aérea. Link apareceu depois de virar o saco. O brilho cobriu o canto superior na posição inicial. Prova fosca digitalizada imediatamente. Instruções de copo abertas." Esta nota fictícia já diz qual amostra mostrar à impressora.

## O que guardar para a próxima tiragem

Arquivo [artes de arte do vetor](../vektor-i-rastr-raznica/), dimensões incluindo margens, uma foto do saco preenchido e a tabela de endereços com o layout aprovado. Grave o material testado. Coloque um painel de amostra com uma legenda e espaço para o endereço curto no [sistema de design da marca](../dizajn-sistema-brenda/). O designer pode substituir o conteúdo e recalcular a grade para a próxima variedade.

Quando a entrega chegar, puxe diferentes variedades de várias caixas. Combine-as com as provas assinadas e abra as receitas dos rótulos de produção. Salve um saco de cada variedade para o próximo movimento do site. O editor pode então repetir a jornada exata disponível para alguém em casa.

O que acontece quando os grãos de café se esgotam? Mantenha a receita online e rotule o lote esgotado. Ofereça uma variedade semelhante através de um link separado. Quem abriu a última bolsa esta manhã ainda quer saber quanta água deve ser derramada.