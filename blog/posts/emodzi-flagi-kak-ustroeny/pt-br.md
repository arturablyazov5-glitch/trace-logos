---
title: Por que o Windows mostra letras no lugar das bandeiras?
description: Como o sistema exibe bandeiras de países, da Escócia e do arco-íris. O que fazer se aparecer BR no lugar de 🇧🇷 e onde baixar a imagem em SVG ou PNG.
tags: Emoji, Básico, Formatos
---
No celular, você recebe uma mensagem com 🇧🇷. Ao abrir a mesma conversa no computador, vê as letras BR. O texto chegou intacto. A diferença está na forma como cada aplicativo exibe os dois caracteres que identificam o Brasil.

:::note Em resumo
Uma fonte pode exibir **dois indicadores regionais**, 🇧 e 🇷, como uma única bandeira. Para manter o mesmo desenho em todas as telas, baixe o SVG ou o PNG no [catálogo de bandeiras](../../emoji/flags/).
:::

## Como duas letras formam uma bandeira

O Unicode define 26 indicadores regionais, de 🇦 a 🇿. A letra B tem o código U+0042 e o indicador 🇧 tem o código U+1F1E7. É por isso que digitar BR no teclado comum produz duas letras até em um celular que exibe bandeiras.

Muitos pares correspondem aos códigos de países e territórios da norma ISO 3166-1, como BR para o Brasil e JP para o Japão. Há também casos como 🇪🇺 para a União Europeia. O Unicode define a sequência e quem cria a fonte desenha a bandeira. Isso explica [por que o mesmo emoji muda de um aparelho para outro](../pochemu-emodzi-otobrazhayutsya-po-raznomu/).

Você pode fazer o teste sem instalar um editor. Digite BR com letras comuns em uma mensagem. Em outra, cole 🇧🇷 da [página do Brasil](../../emoji/flags/flag-brazil/). Copie as mensagens, uma de cada vez, para o leitor. Na primeira, não há emoji para identificar. Na segunda, o leitor reconhece a bandeira e mostra U+1F1E7 U+1F1F7. Mesmo quando as mensagens parecem iguais na tela, a busca de emojis consegue distinguir as duas.

Teste agora 🇧 🇷 com um espaço no meio. Os dois indicadores continuam ali, mas deixaram de formar um par de caracteres consecutivos. Esse espaço pode entrar quando você copia símbolos de duas células de uma planilha. Apague o espaço e cole o par na mensagem. Se as letras continuarem aparecendo, confira a fonte.

Também dá para fazer o caminho inverso. Imagine que você recebeu uma lista de códigos de duas letras para um site e precisa das imagens. Digite BR na busca da [página de bandeiras](../../emoji/flags/), abra o resultado e confira o país. Depois tente CA. Nessa página, o código leva ao Canadá. Para uma lista curta, é mais fácil buscar cada código do que distinguir dezenas de bandeiras pequenas no teclado.

## Por que o Windows exibe letras?

No [Windows](../../logos/tech/windows/), o resultado depende do aplicativo e da fonte. A Segoe UI Emoji pode exibir BR onde você esperava ver 🇧🇷. Um navegador ou aplicativo de mensagens com fonte própria pode mostrar a bandeira no mesmo computador. Compare os exemplos do [guia de exibição de emojis](https://learn.microsoft.com/en-us/globalization/fonts-layout/emoji).

Num seletor de países, escreva o nome ao lado de cada bandeira. Assim a pessoa ainda lê “Brasil” se aparecer apenas BR. Quando o desenho for importante, use uma [imagem vetorial](../../logos/flag/). Num seletor de idiomas, escreva “Português”. Quem mora fora do Brasil também pode querer ler em português.

Imagine que você está montando a tabela de um torneio internacional. Ao lado do horário de cada jogo, há duas bandeiras. Envie uma linha para você pelo mesmo canal que o público vai usar. Se for um site, abra o link da página. Se for um e-mail, faça um envio de teste. Num grupo, envie uma mensagem comum. Uma captura de tela do layout ajuda pouco aqui. Ela leva os pixels da sua tela, então o público verá as mesmas bandeiras que você viu.

Comece com dois aparelhos. Em um, abra o original. No outro, veja a mensagem recebida. Se os nomes das seleções couberem na linha mesmo sem as imagens, dá para entender a tabela. Se sobrarem só dois códigos, pense na função das bandeiras. A legenda “Japão” resolve o problema na tabela de jogos. Em um quiz de adivinhar o país, entrega a resposta.

Para o quiz, prepare uma imagem. Confira o resultado no fundo que a pergunta vai ter. O branco da bandeira do Japão pode se misturar com o branco do cartão e deixar só um círculo vermelho à vista. Uma borda cinza fina no espaço da imagem preserva o contorno da bandeira sem mudar o arquivo.

## Escócia, País de Gales e as etiquetas invisíveis

A [bandeira da Escócia 🏴󠁧󠁢󠁳󠁣󠁴󠁿](../../emoji/flags/flag-scotland/) começa com uma bandeira preta 🏴. Em seguida vêm cinco caracteres invisíveis que formam o código gbsct e uma marca de fim. Se a fonte reconhecer só o primeiro caractere, você verá a bandeira preta.

As bandeiras da [Inglaterra](../../emoji/flags/flag-england/) e do [País de Gales](../../emoji/flags/flag-wales/) seguem o mesmo padrão com os códigos gbeng e gbwls. As três fazem parte da lista de sequências recomendadas desde o Emoji 5.0.

Dá para ver a diferença na seção Unicode da página de cada bandeira. A [bandeira preta](../../emoji/flags/black-flag/) tem um código, U+1F3F4. A da Escócia começa igual, seguida de U+E0067, U+E0062, U+E0073, U+E0063, U+E0074 e U+E007F. O último encerra a sequência. Você vê uma bandeira em cada exemplo, mas a segunda ocupa sete pontos de código.

Essa diferença importa num campo com limite de tamanho. Um formulário pode aceitar um caractere visível e salvar só o primeiro ponto de código. A bandeira da Escócia aparece no rascunho e fica preta depois que você salva. Para descobrir em que momento as marcas sumiram, copie o símbolo antes e depois de salvar. Cole as duas versões separadamente no leitor e compare os códigos. Trocar a fonte não recupera caracteres que o formulário descartou.

## Como se forma a bandeira do arco-íris

Outras bandeiras usam um **conector de largura zero** (ZWJ, U+200D) entre dois símbolos visíveis. Quando o aplicativo reconhece a sequência, exibe um único desenho.

- A [bandeira do arco-íris 🏳️‍🌈](../../emoji/flags/rainbow-flag/) une uma bandeira branca 🏳️ a um arco-íris 🌈.
- A [bandeira trans 🏳️‍⚧️](../../emoji/flags/transgender-flag/) combina a bandeira branca 🏳️ com o símbolo transgênero ⚧️.
- A [bandeira pirata 🏴‍☠️](../../emoji/flags/pirate-flag/) reúne uma bandeira preta 🏴 e uma caveira com ossos cruzados ☠️.

Os [emojis de famílias e profissões](../chto-takoe-emodzi-i-otkuda-oni/) usam o mesmo conector. Se a bandeira branca e o arco-íris aparecerem lado a lado, [confira quais emojis o aplicativo reconhece](../pochemu-ne-otobrazhayutsya-emodzi/).

A bandeira do arco-íris tem outro detalhe invisível. Depois da bandeira branca U+1F3F3 vem U+FE0F. Esse seletor pede que o caractere apareça como emoji. Em seguida vêm o conector U+200D e o arco-íris U+1F308. Se você trocar o conector por um espaço, a mensagem muda. A pessoa vai ver uma bandeira branca e ao lado dela um arco-íris separado. Os dois desenhos até podem ilustrar uma conversa sobre o tempo, mas já não identificam a mesma bandeira.

Para entender o seletor, procure a bandeira branca na [tabela de símbolos de texto e emojis](../../emoji/text-symbols/). Copie primeiro a versão de texto e depois a de emoji. Cole as duas no mesmo campo. Se o aplicativo tiver os dois estilos, você pode ver a diferença na hora. Se os desenhos forem iguais, confira o último código. O aplicativo pode exibir o mesmo desenho mesmo que a primeira sequência termine em U+FE0E e a segunda em U+FE0F.

Se você desenvolve formulários, use essa bandeira para testar como o sistema trata o texto. Envie uma mensagem com a bandeira do arco-íris pelo mesmo campo que o visitante usa. Se o programa remover caracteres invisíveis ao salvar, confira se U+200D continua na mensagem. Apagar esses caracteres sem considerar o contexto pode mudar o sentido de uma mensagem comum.

## Quantas bandeiras há?

| Tipo | Como se forma | Quantidade | Exemplos |
| --- | --- | --- | --- |
| Países, territórios e organizações | Pares de indicadores regionais | 259 | 🇯🇵 🇧🇷 🇪🇺 |
| Regiões | Bandeira e códigos invisíveis | 3 | 🏴󠁧󠁢󠁳󠁣󠁴󠁿 🏴󠁧󠁢󠁷󠁬󠁳󠁿 🏴󠁧󠁢󠁥󠁮󠁧󠁿 |
| Bandeiras compostas | Bandeira e símbolo unidos por ZWJ | 3 | 🏳️‍🌈 🏳️‍⚧️ 🏴‍☠️ |
| Símbolos individuais | Um caractere de base | 5 | 🏁 🚩 🎌 🏳️ 🏴 |

O grupo Flags da [lista do Emoji 18.0](https://www.unicode.org/Public/18.0.0/emoji/emoji-test.txt) reúne **270 emojis**. Para [encontrar uma bandeira](../../emoji/flags/), pesquise pelo nome, código, cor ou desenho. Tente “folha de bordo”.

:::tip Como separar os indicadores
Os espaços mantêm os indicadores separados, como em 🇹 🇷 🇦 🇨 🇪. Antes de usá-los no perfil, confira como o serviço trata os [símbolos no nome](../simvoly-i-emodzi-dlya-nika/).
:::

E se você só tiver uma captura de tela? Como não dá para copiar o código da imagem, comece pelo detalhe mais fácil de reconhecer. No caso do Canadá, é a folha. Na página de bandeiras, selecione vermelho e branco e depois a folha. Abra a [página do Canadá](../../emoji/flags/flag-canada/) e compare a posição das faixas. Você já pode copiar o emoji e levar para o texto o par que corresponde a CA.

Com duas faixas, vale olhar mais de perto. Na [Polônia](../../emoji/flags/flag-poland/), a metade de cima é branca e a de baixo é vermelha. Na [Indonésia](../../emoji/flags/flag-indonesia/) e em [Mônaco](../../emoji/flags/flag-monaco/), as cores aparecem na ordem inversa. Se você indicar só as cores e a direção das faixas, as três bandeiras estarão nos resultados. Veja a cor de cima. Se for vermelha, sobram duas opções parecidas nesse grupo.

Num ícone pequeno, a diferença de proporções pode sumir, principalmente se alguém ajustou todas as bandeiras da tabela à mesma largura e altura. Antes de escrever uma legenda, procure o nome de uma cidade, seleção ou país ao lado da imagem. Se tiver a mensagem original, existe um atalho. Cole o emoji no leitor e confira o país. A Indonésia usa ID e Mônaco usa MC. Os símbolos se parecem, mas levam a páginas diferentes.

O contrário também acontece. A bandeira pode parecer ondulada no celular de quem enviou a mensagem e plana no computador de quem recebeu. Os dois desenhos correspondem ao mesmo código. Se você testa um formulário de cadastro, compare o código salvo com o país escolhido. Se prepara uma ilustração para impressão, compare o desenho em si com o modelo.

Há outro motivo para guardar o código original. O Emoji 16.0 incluiu a [bandeira de Sark](../../emoji/flags/flag-sark/) com o código CQ. Um aplicativo antigo pode mostrar só os dois indicadores. O código permite achar a página certa mesmo quando a fonte ainda não exibe o desenho. Consulte o ano de cada emoji no [histórico de versões](../../emoji/versions/).

## Como conferir a bandeira antes de enviar

1. **Copie a bandeira inteira.** Cole no [leitor de emojis](../../emoji/combinations/). Se o leitor identificar o país, os dois indicadores estão presentes.
2. **Teste a bandeira em outro aplicativo.** Para um layout, baixe a [bandeira em SVG](../../logos/flag/).
3. **Confira o código.** O Unicode tem [regras próprias para bandeiras](https://blog.unicode.org/2022/03/the-past-and-future-of-flag-emoji.html). Mesmo numa fonte nova, um par qualquer de indicadores pode aparecer como duas letras.
4. **Confira os caracteres da sequência.** A [introdução aos emojis](../chto-takoe-emodzi-i-otkuda-oni/) explica como vários caracteres podem formar um único desenho.
