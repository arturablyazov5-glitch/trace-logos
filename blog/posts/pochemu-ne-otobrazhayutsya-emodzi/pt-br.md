---
title: Por que aparecem quadrados, interrogações ou letras no lugar dos emojis?
description: Descubra se falta uma fonte ou se o caractere se perdeu. Confira o código, teste a versão em cores e identifique bandeiras que aparecem como letras no Windows.
tags: Emoji, Resolução de Problemas, Tecnologia
---
A mensagem diz “Encontro você ao lado do” e termina com um quadrado vazio. Quem enviou diz que ali há um farol. Copie o quadrado da mensagem e cole no [leitor de emojis](../../emoji/combinations/). Se aparecer o farol 🛙 com o código U+1F6D9, o caractere chegou intacto. Agora dá para investigar por que o aplicativo não exibe o desenho.

:::note Em resumo
**Um quadrado vazio** costuma indicar que falta o desenho na fonte. **Um losango com uma interrogação** pode ser o caractere de substituição U+FFFD inserido durante a leitura do texto. **Duas letras no lugar de uma bandeira** no [Windows](../../logos/tech/windows/) dependem de como o aplicativo interpreta os indicadores regionais.
:::

## Como o emoji chega à tela

Uma mensagem de texto carrega um caractere Unicode ou uma sequência deles. O aplicativo pode buscar o desenho na fonte do sistema, carregar outra fonte ou usar seu próprio conjunto de imagens. Isso explica [por que o mesmo emoji muda de um aparelho para outro](../pochemu-emodzi-otobrazhayutsya-po-raznomu/).

Para separar o texto da imagem, abra o [coração branco 🤍](../../emoji/smileys/white-heart/) e copie o caractere. Cole em uma nota ao lado da palavra “Obrigado”. Baixe o PNG da mesma página e adicione à nota como anexo. Talvez você veja dois corações idênticos. Selecione a palavra com o primeiro coração e tente levar os dois para um campo de busca.

O primeiro coração entra na busca junto com as letras. Você pode usá-lo para localizar a página, digitar outro igual e apagar como parte do texto. Um anexo tem outras propriedades. Você pode ampliar a imagem, recortar e enviar como arquivo. Quando você seleciona o texto, a imagem pode ficar na nota. O mesmo vale para a captura de tela. Se alguém mandar a foto de uma tela com um quadrado vazio, peça a linha numa mensagem de texto para conferir os códigos.

Essa diferença ajuda a localizar o erro. Se só o caractere sumiu da nota, comece pela fonte. Se o primeiro coração continua lá e no lugar do anexo há uma moldura vazia, abra o arquivo e confira se a imagem terminou de carregar.

## Por que aparece um quadrado vazio □ ou ▯

Quando falta o desenho, o programa pode mostrar o contorno de um retângulo. Emojis antigos continuam funcionando e os novos aparecem como quadrados. Isso acontece até dentro de um mesmo grupo. Uma fonte pode ter o [rosto derretendo 🫠](../../emoji/smileys/melting-face/) do Emoji 14.0 e ainda não incluir o [rosto rachando 🫫](../../emoji/smileys/cracking-face/) do Emoji 18.0.

**Como verificar a fonte**

1. **Abra o texto em outro aplicativo no mesmo aparelho.** Por exemplo, copie a frase do navegador para uma nota. Se o emoji aparecer na nota, confira a fonte do primeiro aplicativo.
2. **Veja se há atualizações do aplicativo e do sistema.** No [Android](../../logos/tech/android/) e no [Windows](../../logos/tech/windows/), por exemplo, os aplicativos podem receber desenhos novos em datas diferentes.
3. **Compare com a imagem do catálogo.** O [catálogo de emojis](../../emoji/) usa arquivos de imagem separados. Você pode ver o desenho mesmo quando o símbolo ainda não está no teclado.

Ao enviar instruções, escreva o nome do ponto de referência. Um farol ao lado do nome do cais pode chamar a atenção. Um quadrado no fim da frase deixa a pessoa na dúvida. A ideia também vale para [boletins e anúncios](../emodzi-v-marketinge/).

## O que significa o losango com interrogação

O sinal � tem um código próprio, U+FFFD. É o [caractere de substituição do Unicode](https://unicode.org/versions/Unicode18.0.0/core-spec/chapter-23/). Ao ler dados, um programa pode inserir � quando não consegue converter uma parte em texto. O mesmo pode acontecer com um trecho de uma palavra comum.

**O que dá para recuperar.** Se a cópia salva contém só U+FFFD, esse código não identifica o emoji original. Procure o primeiro e-mail, abra o arquivo de origem com a codificação correta ou peça à pessoa que copie o caractere da mensagem original. Encaminhar a cópia com erro vai manter o losango.

Esse teste também ajuda no trabalho. Imagine uma pesquisa em que os clientes avaliam o atendimento com uma entre três carinhas. No sistema de respostas, você vê as três expressões. Depois de exportar os dados para uma planilha, aparecem losangos idênticos. Contar os losangos como uma quarta opção mudaria o resultado do relatório.

Escolha uma linha fácil de encontrar tanto no original quanto na exportação. Copie a resposta do formulário e confira o código. Abra uma cópia do arquivo exportado como texto simples e procure a mesma linha. Por fim, compare o resultado com a planilha. Se o arquivo ainda tiver a carinha original, tente importar de novo com a codificação usada pelo serviço para criar o arquivo.

Se os losangos já aparecerem no arquivo exportado, volte ao formulário e baixe os dados em outro formato disponível. Guarde o arquivo original à parte até conferir o resultado. Salvar um texto lido com a codificação errada pode tornar permanente um erro que ainda dava para corrigir.

Para conferir o relatório, procure pelo menos um exemplo de cada uma das três carinhas. Assim você confirma que voltou a ser possível distinguir as três.

## Por que aparecem letras em vez de bandeiras

A bandeira de um país combina dois indicadores regionais. No [Windows](../../logos/tech/windows/), uma fonte pode mostrar letras e outra desenhar a bandeira. Este [exemplo com duas fontes](https://learn.microsoft.com/en-us/globalization/fonts-layout/emoji) mostra como o navegador influencia o resultado.

**Como identificar o país**

- Abra a [busca de bandeiras](../../emoji/flags/) e digite o código de duas letras. Para o Brasil é BR.
- Se tiver a mensagem original, copie o símbolo inteiro e confira os códigos. As letras comuns BR podem se parecer com os dois indicadores.
- A bandeira da Escócia exige outro teste. O [guia de bandeiras](../emodzi-flagi-kak-ustroeny/) explica como localizar os códigos invisíveis se aparecer só uma bandeira preta.

## Por que o emoji aparece em preto e branco

Alguns símbolos aceitam dois estilos. O rosto ☺ tem o código U+263A. A versão de texto ☺︎ acrescenta U+FE0E e a de emoji ☺️ acrescenta U+FE0F. O rosto parecido 😊 tem um código próprio, U+1F60A. Para passar de um rosto para o outro, troque o caractere de base.

Copie as duas formas da [tabela de texto e emojis](../../emoji/text-symbols/) para uma mensagem. O seletor indica o estilo desejado. O resultado depende das fontes disponíveis e do suporte do aplicativo. Use uma imagem se todos precisarem ver a mesma cor.

Na tela do celular, os dois sorrisos podem parecer quase iguais. A diferença importa numa busca exata. Um modelo de e-mail pode terminar em “Até logo ☺️” e outro em “Até logo 😊”. Ao buscar a palavra “logo”, você pode encontrar os dois. Uma busca que compare os caracteres exatos do emoji vai localizar só um. Para reunir todos os modelos com sorriso, confira os dois sinais.

Também dá para verificar qual seletor você copiou. Cole as duas versões do sol lado a lado, ☀︎ e ☀️. O leitor mostra duas linhas que começam com U+2600 e mudam no último código. Copie a opção desejada com o botão ao lado dela. Isso ajuda quando os dois sóis aparecem iguais no editor e fica difícil selecionar um caractere invisível com o cursor.

## Como distinguir os problemas

| O que aparece | Possível causa | Primeiro teste |
| --- | --- | --- |
| Quadrado vazio □ | Falta o desenho na fonte | Cole o caractere em outro aplicativo |
| Losango com interrogação � | Erro na leitura do texto | Confira o arquivo original |
| JP ou BR | Os indicadores aparecem separados | Confira o código do país |
| Símbolo em preto e branco ☺︎ | Estilo de texto | Compare com ☺️ |
| Dois desenhos em vez de um | O aplicativo não reconhece a sequência | Procure o conector U+200D |

### Quando um emoji se separa em vários desenhos

Comece com 👩‍💻 e 👩💻. Na primeira sequência, o conector invisível U+200D fica entre a mulher e o notebook. Na segunda, os dois símbolos estão lado a lado. Um aplicativo com o desenho da [mulher no computador](../../emoji/people/woman-technologist/) mostra um retrato à esquerda e duas imagens à direita. Outro programa pode exibir as mesmas duas imagens nos dois casos.

Como saber se o conector sumiu ou se o aplicativo só o ignorou ao desenhar o emoji? Copie apenas o exemplo da esquerda. A sequência completa é U+1F469 U+200D U+1F4BB. Se o leitor encontrar só a mulher e o notebook em linhas separadas, confira se o original ainda tem o conector. Às vezes basta copiar de novo o emoji inteiro da página.

Algo parecido acontece com o tom de pele. O emoji 👍🏽 tem dois códigos, U+1F44D e U+1F3FD. Se você colar U+1F3FD sozinho, só dá para identificar o tom. Ele pode ter acompanhado o polegar para cima ou outro gesto. Peça à pessoa que copie o gesto inteiro. Deixe a [lista de tons do polegar para cima](../../emoji/people/thumbs-up/#skin-tones) aberta ao verificar várias opções. Escolha a que procura e compare o fim da sequência.

## Como conferir um emoji específico

1. Procure o símbolo no [catálogo de emojis](../../emoji/). A página mostra o nome, o ano e os códigos.
2. Compare os códigos com os da mensagem. Confira também o fim da sequência. Pode haver um seletor de estilo ou um modificador de tom de pele.
3. Abra a mensagem recebida no celular e no computador. Se os códigos forem iguais e os desenhos mudarem, compare as fontes.

Ao falar com o suporte, informe o nome e a versão do aplicativo, o modelo do aparelho e o lugar onde o desenho sumiu. Inclua um exemplo curto que dê para colar em um campo de teste. “Até logo 👩‍💻” basta para conferir a diferença entre um retrato e dois símbolos. O resto da conversa particular pode ficar de fora.

Acrescente uma captura da mesma linha na sua tela. A equipe terá o conteúdo exato do campo e o resultado que você viu. Se abrir o exemplo no próprio aplicativo e aparecer um único retrato, poderá comparar as configurações de exibição. Se U+200D também desaparecer ao salvar, já saberá qual passo repetir para reproduzir o problema.

## Quando pedir o original

Se você copiou o próprio quadrado □, o leitor mostra U+25A1. É um símbolo geométrico com código próprio. Assim como U+FFFD, ele não revela qual emoji a outra pessoa quis enviar. Se apareceu U+1F6D9, você encontrou o farol do primeiro exemplo.

Abra a [página do farol](../../emoji/travel/lighthouse/) para conferir a imagem. Se precisar do ponto de encontro exato, peça o nome do lugar.
