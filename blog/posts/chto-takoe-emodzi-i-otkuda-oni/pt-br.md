---
title: O que são emojis e de onde eles vieram
description: A história do emoji, dos 176 ícones de Shigetaka Kurita em 1999 para 3700+ personagens Unicode — que os inventaram, como chegaram ao iPhone, e porque não são iguais aos emoticons.
tags: Emoji, Histórico, Unicode
---
A palavra "emoji" soa inglês, e quase todos assumem que é um parente de "emoção". A coincidência enganou toda uma geração: é realmente japonês puro, onde . (e) significa "foto" e 文 (moji) significa "caractere". Um personagem de imagem. E a etimologia funciona como um indicador da verdade sobre sua origem: emoji foi inventado no Japão, por uma pessoa específica em um ano específico. Eles nunca cresceram gradualmente fora de emoticons, embora as pessoas assumem exatamente isso.

Desde que começamos a desmascarar, vamos corrigir a distinção principal imediatamente, caso contrário, toda a história que se segue lê errado.

:::tip Isto não são emoticons.
Os emoticons são combinações de caracteres do teclado, como `:)`, `;-)` e `<3`. Já eram usados nos anos 1980, bem antes dos emojis. A diferença está no código. Para escrever `:)`, você digita dois caracteres. Já 😊 é **um único caractere gráfico** com seu próprio número no Unicode, `U+1F60A`. A história a seguir é a desses códigos.
:::

## Uma pessoa e 176 fotos

Desde que emoji foram inventados, eles têm um autor. Foi Shigetaka Kurita: em 1999, um designer japonês trabalhando no i-mode serviço de internet móvel para porta-aviões NTT DoCoMo. Sua tarefa era totalmente concreta. As telas dos primeiros telefones celulares eram minúsculas e monocromáticas, e transmitir emoção ou contexto em uma mensagem curta com texto sozinho era quase impossível: os personagens eram escassos e o tom se perdeu.

Kurita encontrou a resposta nas imagens. Desenhou 176 ícones em 12×12 pixels: um sol, um guarda-chuva, um coração, um rosto sorridente, sinais de zodíaco, transporte. A sua inspiração veio do que estava à mão na cultura visual japonesa: pictogramas simplificados do mangá, sinais de estrada, símbolos meteorológicos dos jornais. A descoberta chave foi técnica. Cada ícone tomou o espaço de exatamente um caractere, para que pudesse ser inserido diretamente no texto, como uma letra. Um sinal na linha, sem nada para enviar como anexo.

Isso selou o destino do formato, mas até agora, só no Japão.

## Por que as imagens japonesas quase ficaram japonesas

Para os anos seguintes, o emoji era um fenômeno local, e havia uma razão para que eles pudessem ter ficado assim. Cada operador japonês (DoCoMo, au, SoftBank) tinha seu próprio conjunto incompatível de imagens. Uma mensagem com o emoji enviado de uma rede para outra transformou-se em um mush de pontos de interrogação: em vez de um coração o destinatário viu "não sabemos o que é este símbolo". Enquanto todos desenhavam seu próprio alfabeto, nenhuma língua comum emergiu.

Para que as fotos funcionassem para todos, as transportadoras teriam que **acordar num código único**, E só há um padrão global para caracteres de texto.

## Como emoji se tornou parte do padrão global

Esse padrão é o Unicode, o sistema que atribui um número único a cada sinal de texto no planeta, desde latim e cirílico até hieróglifos e símbolos matemáticos. Adicionar emoji a ele significava colocá-los ao lado de letras. O ponto de viragem levou três anos:

1. **2007.** [Google](../../logos/search/google/) começou a adicionar suporte para emoji japonês em [Gmail](../../logos/office/gmail/) para o mercado japonês e viu como era popular.
2. **2009–2010.** [Google](../../logos/search/google/) e [Apple](../../logos/tech/apple/) em conjunto propôs ao Consórcio Unicode que emojis fossem incluídos na norma em par com alfabetos.
3. **2010.** O Unicode 6.0 adicionou oficialmente o primeiro 722 emoji. A partir daquele momento, os símbolos deixaram de ser "uma característica japonesa portadora" e tornou-se parte da infraestrutura de texto da internet, como o Cyrilic.

Com um padrão comum, qualquer fabricante podia incluir os símbolos no teclado. Em 2011, a [Apple](../../logos/tech/apple/) liberou o teclado de emojis para todos os usuários do iOS. Até então, era uma opção oculta conhecida sobretudo no Japão. Um ano depois, o [Google](../../logos/search/google/) incluiu o suporte no Android. Centenas de milhões de pessoas passaram a ter os emojis na ponta dos dedos. Em 2015, o dicionário Oxford escolheu o «rosto com lágrimas de alegria» 😂 como palavra do ano. Os tons de pele chegaram naquele ano. Depois vieram mais opções de gênero e profissão. Todo ano são aprovados novos emojis.

O que naturalmente levanta a questão: quem decide que emoji pode existir?

## Quem decide o que um emoji será

Os novos emojis não são desenhados por uma pessoa: são **proposto** através de um processo formal no Consórcio Unicode, e qualquer pessoa pode submeter — um usuário comum, uma empresa, um designer. Mas querer não é suficiente. Uma proposta deve provar que o símbolo é realmente necessário, através de estatísticas de pesquisa, a frequência de palavras semelhantes, ou uma lacuna clara no conjunto. É assim que o wok, o sinal "sob construção" e dezenas de pratos nacionais entraram no padrão: seus autores conseguiram justificar a lacuna.

E aqui esconde uma sutileza que explica uma das queixas mais comuns sobre emoji. **código e descrição curta** do símbolo, mas não a sua aparência. Como exatamente desenhar o " rosto sorridente" aprovado cada plataforma decide-se. Então o mesmo código parece diferente no iPhone, Android e [Windows](../../logos/tech/windows/), É um grande tema, coberto de [«Por que emoji exibir diferente»](../pochemu-emodzi-otobrazhayutsya-po-raznomu/).

## De onde vêm as caixas vazias

Separar o código da imagem também explica um segundo quebra-cabeça diário: por que um retângulo vazio às vezes aparece no lugar de um emoji. Esse retângulo tem um nome — tofu, por sua semelhança com um pedaço de tofu.

Os mecânicos são diretos. O dispositivo recebeu o código do símbolo, encontrou- o no texto e tentou desenhá- lo, mas a fonte instalada não tinha nenhuma imagem para esse código. Isto acontece com o novo emoji aprovado na atualização padrão do ano passado: o seu telefone já conhece o símbolo enquanto o telefone do seu correspondente, rodando firmware de dois anos, ainda não. O símbolo em si não está perdido; ele senta- se honestamente na mensagem e irá renderizar assim que o tipo de letra atualiza.

Daí uma prática takeaway para qualquer um colocando emoji em boletins e interfaces: símbolos frescos dão resultados irregulares em uma audiência mista, enquanto um conjunto de cinco anos atrás renderiza quase em todos os lugares. [emoji em marketing](../emodzi-v-marketinge/). Você pode verificar um símbolo específico em Emojipedia: cada emoji lista o ano em que ele entrou no padrão e mostra a arte de cada vendedor. Um símbolo mais velho do que cinco anos renderiza quase em todos os lugares, enquanto um sinal da última atualização atinge apenas dispositivos recentes.

## Como vários códigos se reúnem em um único símbolo

Há também o caso inverso, onde a imagem é um e os códigos por trás dele são vários. Bandeiras, famílias e profissões com tons de pele são tecnicamente montados a partir de símbolos base colados juntos pelo conector ZWJ invisível (zero-largura junta).

Funciona assim: "mulher" mais ZWJ mais "rocket" produz uma mulher astronauta. Se o dispositivo compreende a sequência, desenha um sinal sólido. Se não, a cola se desfaz e o seu correspondente vê dois emoji separados em uma fileira — uma mulher e um foguete. É exatamente por isso que os símbolos compostos quebram mais frequentemente do que os simples, e as bandeiras comportam-se especialmente caprichosamente: cada um é construído a partir de um par de indicadores regionais, e um dispositivo sem a imagem certa mostra duas letras em vez de uma bandeira.

Saber isso economiza tempo de depuração: se um sinal se transformou em dois, o problema é o suporte ZWJ do lado do destinatário, e reescrever o texto não vai ajudar.

## Podes fazer o teu próprio emoji?

Como um consórcio aprova os símbolos, uma pergunta justa segue: você pode adicionar seu próprio sinal, um logotipo da empresa, por exemplo. No padrão — não. Unicode deliberadamente se recusa a registrar marcas e símbolos comerciais, porque o padrão descreve os sistemas de escrita da humanidade, e um logotipo não tem lugar lá. Uma proposta carregando uma marca é rejeitada na primeira fase.

Existe uma solução alternativa, porém, e é mais conveniente de qualquer forma. As plataformas permitem que seus próprios conjuntos estejam em cima do padrão: emoji personalizado no Slack e no Telegram, pacotes adesivos, reações em chats corporativos. Tecnicamente, estas são imagens comuns ligadas a um código de texto como `:logo:`, e eles trabalham apenas dentro de sua própria plataforma. Em troca, você pode desenhar um em uma hora e atualizá-lo sempre que quiser, enquanto a rota proposta Unicode leva anos e termina com um símbolo que não é seu.

A prática takeaway para marcas: uma empresa assina vive em adesivos e emoji personalizado, enquanto o conjunto padrão é usado como é, sem nenhuma tentativa de extendê-lo.

## Quantos emojis há agora?

Desde que o conjunto cresce anualmente, a contagem passou há muito tempo os milhares. Unicode 15 detém mais do que **3700 emoji**, símbolos compostos incluídos. A cada ano acrescenta mais 30-100, desde objetos domésticos a símbolos culturais que estavam faltando.

:::success Porque é que sabes disto?
Uma tomada prática segue de toda a história: emoji trabalhar como um sistema de símbolo com significado fixo. Isto ajuda você a escolher mais precisamente para o marketing (um símbolo passa por anos de seleção e carrega um significado definido, aprovado), dizer emoji além de emoticons na escrita de design, e entender por que o mesmo sinal parece diferente para diferentes destinatários.
:::

## Onde baixar PNGs emoji

Se, afinal de contas, a teoria que você precisa do símbolo como um arquivo, o [Catálogo emoji do Trace Logo](../../emoji/) ofertas [Apple](../../logos/tech/apple/) e [Google](../../logos/search/google/) versões para cada um. Em uma página emoji você pode copiar o símbolo em um clique, baixar o PNG do fornecedor que você deseja, e ver o código e categoria Unicode. Procure funciona em russo e inglês, então você vai encontrar um emoji pelo nome ou apenas por significado.

## O que lembrar

Emoji foi inventado por um designer japonês em 1999 para as telas minúsculas dos primeiros celulares, e desde o início eram sinais em uma linha de texto, igual em status para letras. Eles não ficaram locais apenas porque em 2010 eles entraram Unicode e receberam um único código que qualquer dispositivo entende; então, eles não ficaram locais porque eles entraram no Unicode e conseguiram um único código que qualquer dispositivo entende; [Apple](../../logos/tech/apple/) e [Google](../../logos/search/google/) Coloque-os no teclado, e o crescimento nunca parou. A partir dessa mesma divisão entre código e imagem, todas as suas esquisitices diárias crescem: um olhar diferente em diferentes plataformas, caixas de tofu no lugar de novos símbolos, e sinais compostos caindo aos pedaços.

Preparados PNGs de cada fornecedor [catálogo emoji](../../emoji/).
