---
title: Por que Emoji olhar diferente no iPhone, Android e Windows
description: O mesmo emoji parece diferente no seu telefone e do seu amigo? Como funciona o Unicode, porque cada plataforma desenha sua própria arte, e quando causa problemas reais.
tags: Emoji, Unicode, Tecnologia
---
Você envia um sorriso puro de um iPhone — e no Android do seu amigo parece diferente: outros olhos, outra sombra, outro humor. O telefone velho de uma avó mostra um quadrado em vez. A pistola emoji é uma pistola de água para metade do mundo. Estes não são falhas: é como o sistema emoji é construído. Vamos ver como um personagem se torna muitas imagens, e quando realmente importa.

:::note TL;DR
Um emoji é **não uma imagem, mas um código de caracteres** no padrão Unicode. O padrão define o significado ("cara de grinning com olhos grandes"); cada plataforma desenha sua própria obra de arte — a Apple deles, o Google deles, o Samsung deles. Quando você envia um emoji você envia o código; o destinatário vê a renderização do sistema.
:::

## A mecânica: código vs imagem

Quando você escolhe 😀 no teclado, insere o caractere Unicode U+1F600, “rosto sorridente”. Assim como acontece com a letra A, cada fonte desenha esse código à sua maneira.

A cadeia:

1. O seu sistema exibe o carácter com **sua** Emoji set — digamos, Apple Color Emoji.
2. Só o código viaja através da rede.
3. O sistema do destinatário renderiza esse código com **sua** set — Google Noto no Android, Segoe UI Emoji on [Windows](../../logos/tech/windows/).

Assim, "emoji idêntico" em plataformas não existem em princípio — apenas significado idêntico, como escrito no padrão.

## Quem os desenha

| Definir | Onde vive |
| --- | --- |
| Emoji de Cor Apple | iPhone, iPad, Mac |
| Google Noto Emoji | Android, [Chrome](../../logos/search/chrome/) OS, muitos aplicativos |
| Segoe UI Emoji | [Windows](../../logos/tech/windows/) |
| Samsung One UI | Telefones Samsung |
| Twemoji | X/Twitter, vários serviços web |
| Conjuntos personalizados | Telegrama (animado), WhatsApp, Facebook |

Note que os messengers podem sobrepor o emoji do sistema com o seu próprio: WhatsApp no Android envia seu próprio conjunto, Telegram anima os populares. Mesmo em um telefone, emoji diferem entre aplicativos.

## Quando as diferenças mordem

**Significa deriva.** Os casos famosos: A Apple transformou a pistola em uma pistola de água em 2016, enquanto outros mantiveram armas realistas por anos. "Olhos rolados" diz como ironia leve em uma plataforma e desprezo em outra. Linguistas documentaram verdadeiros mal-entendidos.

**O quadrado de tofu.** Se o sistema do destinatário não conhece um caractere (o OS antigo, emoji de uma versão padrão recente), eles veem uma caixa vazia □. Novos emoji chegam anualmente; as atualizações do sistema operacional não chegam a todos. Vendo os quadrados você mesmo? Esse é um problema separado com suas próprias causas e correções — veja [Porque é que o Emoji não mostra](../pochemu-ne-otobrazhayutsya-emodzi/).

**Design e marketing.** Um emoji em uma notificação de pressão ou botão UI parece diferente entre os segmentos de audiência. Mexendo com a Apple art? Lembre-se que metade dos usuários verá a versão do Google ou Samsung — cores diferentes, geometria diferente.

:::warning Vê emoji que carregam significado.
Se um emoji faz trabalho semântico — em um assunto de newsletter, um nome de produto, um botão — visualizá-lo nas principais plataformas. O mesmo código pode ler amigável na Apple e ímpar na Samsung. Catálogos emoji que mostram todos os fornecedores lado a lado tornam isso fácil.
:::

## Porque não os desenhas de forma idêntica?

Resposta curta: emoji faz parte da marca de cada plataforma. Apple investe em detalhes brilhantes, Google em simplicidade amigável, Telegram em animação. Unification foi discutido, mas plataformas não têm incentivo: seu conjunto emoji é tanto identidade de marca quanto suas fontes e ícones. O Unicode Consortium padroniza apenas códigos e descrições curtas — arte permanece livre interpretação.

Curioso de onde veio o emoji e como o Unicode se tornou a sua casa? [O que são emojis e de onde vieram](../chto-takoe-emodzi-i-otkuda-oni/).

## Retiradas práticas

1. **Conversas pessoais** — não fazer nada; as diferenças são inofensivas e todos estão habituados a elas.
2. **Boletim informativo e empurrões** — teste no iPhone e Android no mínimo; evite emoji recém-agregado, que se transformam em quadrados para parte do público.
3. **Interfaces** — não confie em emoji de sistema para elementos importantes. Precisa de renderização idêntica para todos? Incorpore o emoji como uma imagem de uma plataforma específica.
4. **Maquetes** — utilizar o PNG do vendedor, não o carácter, pelo que o desenho fica congelado para sempre.

## Famosas disputas de renderização: uma pequena coleção

A história do Emoji inclui divergências que fizeram a notícia:

- **Burger-gate (2017).** O Google colocou o queijo SOB a patty, Apple acima dele. A disputa chegou ao CEO da Google, que prometeu publicamente "deixar tudo" para resolver a questão do queijo. Google moveu o queijo.
- **A pistola (2016-2018).** A Apple trocou o revólver por uma pistola de água primeiro; por alguns anos, uma mensagem lida como uma ameaça ou uma piada dependendo do telefone — até que outras plataformas seguissem.
- **A dança.** Na Apple, 💃 era uma dançarina de flamenco. Por anos, a Samsung mostrou um homem em uma pose ambígua. O sentido do gesto mudava.
- **A careta 😬.** Em algumas plataformas parecia constrangimento e em outras, quase um sorriso. Pesquisadores da Universidade de Minnesota observaram uma variação recorde nas emoções que os participantes atribuíram a esse rosto.

A moral da coleção: divergência não é um risco teórico, mas uma realidade de fogo regular. Quanto mais importante a mensagem, menos emoji fresco e ambíguo que deve carregar.

## Como emoji composto funciona: magia ZWJ

Outra fonte de diferenças são os emojis compostos. Um único desenho pode reunir vários códigos ligados por um conector invisível de largura zero (ZWJ). A família 👨‍👩‍👧 combina “homem + ZWJ + mulher + ZWJ + menina”. As bandeiras nacionais usam pares de letras e muitas profissões combinam uma pessoa e um objeto. Se a plataforma desconhece a combinação, mostra as partes separadas. No lugar da família aparecem três pessoas. É o comportamento alternativo previsto. Em mensagens importantes, prefira símbolos simples, que falham menos do que famílias, profissões com tons de pele e outras combinações recentes.

## Ferramentas de verificação

- **Nossa [catálogo emoji](../../emoji/)** — Arte de arte da Apple e do Google lado a lado em cada página emoji: uma verificação instantânea das duas plataformas principais.
- **Emojipedia** — a referência entre plataformas, a versão cruzada: como o símbolo era em cada sistema operacional de cada ano.
- **Dispositivos reais** — para campanhas sérias, envie um teste para si mesmo no iPhone e Android: renderização ao vivo bate qualquer referência.

## Em suma

Um emoji é um código; a imagem é a interpretação da plataforma. Você envia significado, não pixels. Tudo bem para chats diários; no marketing e design, uma razão para visualizar as principais plataformas.

Compare como o mesmo emoji parece na Apple vs Google e faça download de qualquer versão como PNG em nosso [catálogo emoji](../../emoji/) — as obras de arte de ambas as plataformas ficam lado a lado na página de cada emoji.
