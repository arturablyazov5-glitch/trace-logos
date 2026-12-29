---
title: Como fazer emoji personalizado e adesivos no Telegram — Guia completo
description: Criando emoji de Telegram personalizado e adesivos: especificações de arquivos, o bot @Stickers, pacotes estáticos e animados, emoji Premium para canais. Passo a passo.
tags: Como- Como, Emoji, Telegrama
---
In [Telegram](../../logos/social/telegram/) Você pode carregar não apenas adesivos, mas seu próprio emoji — pequenas imagens inseridas diretamente no texto de mensagem que também funcionam como reações. Para as marcas é merch livre dentro do mensageiro: seu logotipo como um emoji, reações marcadas em um canal, um pacote adesivo espalhando-se através de chats. Nós cobrimos três rotas: um adesivo de uma foto direita no aplicativo, um pacote de sua própria arte através do @Stickers bot, e emoji personalizado para um canal.

:::note TL;DR
Um adesivo de uma foto é feito na direita no aplicativo: o painel de adesivo em qualquer bate-papo → "+" → uma foto → cortar o assunto → adicionar a um pacote. Embalagens de arte pronta, adesivos animados e emoji personalizado passar pelo oficial **@Stickers** bot. adesivos: PNG/WebP com um lado em **512** pixels (estáticos) ou TGS/WebM (animados). Emoji personalizado: os mesmos formatos, **100×100**. Qualquer um pode criar pacotes de graça; **usando** Emoji personalizado em mensagens requer Telegram Premium, embora todos os vêem em posts de canal.
:::

## Atalhos vs emoji personalizado

| | Adesivos | Emoji personalizado |
| --- | --- | --- |
| Tamanho do arquivo | 512×512 | 100×100 |
| Onde eles vivem | como uma mensagem separada | texto, reações, status |
| Quem pode enviar | Todos, livres | Apenas assinantes premium |
| Em mensagens de canal | — | visível para todos; administradores com Premium podem inserir |
| Formatos | PNG, WebP, TGS, WebM | o mesmo |
| Por embalagem | até 120 | até 200 |

A prática takeaway para marcas: um pacote autocolante é uma ferramenta de alcance em massa (livre para todos), emoji personalizado são uma ferramenta de tyling de canal e status. Emoji como um canal de marketing, veja [emoji em marketing](../emodzi-v-marketinge/).

## Como fazer um adesivo de Telegram em seu telefone em um minuto

A rota mais rápida não precisa de um editor gráfico nem do bot: o Telegram tem um editor de adesivos incorporado. Ele tira qualquer foto da galeria do seu telefone e salva o adesivo acabado diretamente em seu pacote.

1. Abra qualquer bate-papo, Mensagens Gravadas, por exemplo, e toque no ícone do adesivo no campo de entrada.
2. No painel de etiquetas, toque **"+"** e escolher uma foto.
3. O editor corta o assunto principal e remove o fundo em uma única torneira.
4. Corrigir as bordas com as ferramentas de apagar e restaurar. O mesmo tela liga um contorno branco que dá à imagem o visual clássico do autocolante.
5. Adicione texto, desenho, emoji ou outros adesivos no topo.
6. Envie o autocolante para o chat ou adicione-o a um pacote. Para um novo pacote, escolha um nome.
7. Escolha emoji que transmite a emoção do adesivo. Telegrama sugere opções baseadas na imagem, e os emoji escolhidos são como o adesivo é encontrado no painel mais tarde.

Um pacote feito no editor recebe o seu próprio `t.me/addstickers/...` link para enviar para amigos ou alfinetar em um canal. Mais adesivos vão para o mesmo pacote repetindo os passos.

## Como fazer um adesivo de uma foto com um recorte limpo

O recorte automático procura o assunto principal e separa- o do fundo. Quanto mais fácil a borda for encontrar, menos você corrige manualmente, então verifique a foto para três coisas antes de abrir o editor:

- **O assunto é grande e totalmente emoldurado.** Orelhas ou mãos cortadas pela moldura ficar cortada no adesivo.
- **O fundo é contrastante e claro.** Um gato ruivo contra uma parede simples corta mais limpo do que o mesmo gato em um tapete estampado.
- **O tiro é afiado.** Borrões se transformam em um contorno irregular que mostra até mesmo em um pequeno adesivo.

Se o editor escolher o assunto errado ou pegar um pedaço de fundo, faça zoom com dois dedos e apague as sobras à mão. Cabelo, pele e objetos transparentes cortados mais. Para tais fotos, remova o fundo de antemão ([como remover um fundo](../kak-ubrat-fon-s-kartinki/)) e abrir um PNG transparente pronto no editor.

## Editor ou bot: qual rota escolher

O editor lida com "um adesivo de uma foto em um minuto". Um pacote de marca de arte desenhada, animação e emoji são construídos através do bot @Stickers.

| | Editor de aplicativos | @Stickers bot |
| --- | --- | --- |
| Origem | uma foto da galeria | PNG pronto, WebP, TGS, arquivos WebM |
| Preparação | nenhum | arquivos para especificações do Telegram |
| Melhor para | adesivos pessoais de fotos | pacotes de marca, animação, emoji |

O resto do guia cobre a segunda rota: os arquivos para o bot são preparados com antecedência, e Telegram verifica-los estritamente.

## Requisitos em matéria de arquivos

O bot aceita apenas arquivos que se encontram [Requisitos oficiais do Telegrama](https://core.telegram.org/stickers) E rejeita o resto com um erro.

**Adesivos estáticos:** PNG ou WebP, 512×512 pixels (um lado exatamente 512, o outro até 512), fundo transparente. Obtendo transparência: [nosso guia](../kak-ubrat-fon-s-kartinki/); por que não JPG: [o artigo formatos](../png-ili-jpg-chto-luchshe/).

**Adesivos animados** TGS é animação vetorial do Adobe After Effects, exportado com o plugin Bodymovin-TG: uma tela 512×512, até 3 segundos, 60 FPS, looped, sob 64 KB. WebM é vídeo VP9 de qualquer editor de vídeo: um lado em 512 pixels, até 3 segundos, até 30 FPS, sob 256 KB e **sem faixa de áudio**. Uma faixa silenciosa ainda conta como áudio, então despi-la na exportação.

**Emoji personalizado:** tudo o mesmo, mas em uma tela 100×100. A consequência chave do tamanho pequeno: **nenhum detalhe fino** — um emoji emite em letras minúsculas em texto. [porque apenas formas simples sobrevivem a 16 pixels](../kak-sdelat-favicon/).

## Passo 1. Prepare a arte

1. **Desenhar ou reutilizar.** [Figma](../../logos/design/figma/) é conveniente (bases em [como projetar um logotipo na Figma](../kak-narisovat-logotip-v-figma/)), como é Procreate. Construa a versão emoji de um logotipo a partir da marca compacta, não a marca completa wordmark.
2. **Teste a escala.** Encolher o desenho para o tamanho da letra minúscula num telefone: se o objeto parar de ler — simplifique. A regra emoji: um objeto, um significado.
3. **O fundo transparente é obrigatório.** Um adesivo com uma caixa branca em volta é a marca de um pacote desleixado; nós cobrimos [como remover um fundo](../kak-ubrat-fon-s-kartinki/) separadamente.
4. **Exportar**: adesivos — 512×512 PNG/WebP, emoji — 100×100. De Figma: uma moldura do tamanho certo → Exportar PNG.

:::tip Um contorno salva temas escuros
O Telegram tem temas claros e escuros e o seu autocolante deve ler em ambos. A correção clássica — um contorno claro de 6-12 px em torno do assunto (como os autocolantes do próprio Telegram): separa a imagem de qualquer fundo.
:::

## Passo 2. Enviar através de @ Stickers

@Stickers é o bot oficial do Telegram, marcado com uma verificação azul ao lado do nome. O bot tem uma mini aplicação onde você cria pacotes de adesivos e emoji e visualiza estatísticas de uso. As mesmas ações funcionam como comandos de texto; aqui está a ordem para eles.

1. Abrir **@Stickers** e enviar um comando: **/newpack** cria um adesivo estático, **/novovídeo** um pacote de adesivos de vídeo, **/nevemojipack** um conjunto de emoji personalizado.
2. Envie o título do pacote: todos que abrirem o link irão vê-lo.
3. Enviar arquivos um por um **como documentos**, descompactado. Em um telefone: clipe de papel → "Arquivo" → escolha a imagem da galeria ou de arquivos. Enviada como uma foto, a imagem é compactada e perde seu fundo transparente.
4. Depois de cada arquivo, envie um emoji que descreve o adesivo: é assim que o pacote é encontrado no painel.
5. Enviar **/publicar**. O bot oferece para carregar um ícone de pacote 100×100 (skip-lo com /skip) e pede um nome em latim curto sem espaços, em seguida, retorna um link como `t.me/addstickers/...` ou `t.me/addemoji/...`.

Emoji de cor única, como uma marca monocromática, vale a pena fazer adaptativo: enviar o bot **/adaptativo** enquanto cria o conjunto. Nas mensagens, tais emojis tomam a cor do texto, e como status eles tomam a cor do tema do usuário.

:::warning O bot rejeita um arquivo
Verifique o arquivo em relação aos requisitos: um lado exatamente 512 pixels (100×100 para emoji); PNG ou formato WebP, JPG não fará; enviado como um documento em vez de uma foto; um WebM não tem faixa de áudio e não funciona mais de 3 segundos. Corrija o arquivo e envie-o novamente.
:::

Pin o link em seu canal, incorporá-lo em uma publicação ou um [Código QR com um logotipo](../qr-kod-s-logotipom/). Gestão de pacotes também vive no bot: /addsticker, /delsticker, /ordersticker, instalar estatísticas via /packstats.

## Passo 3. Transfira o emoji para o seu canal

Emoji personalizado brilhar em canais e grupos:

- **Em postos** Emoji marcado são visíveis para todos os assinantes, Premium ou não (um administrador Premium insere-os).
- **Reações.** As configurações de canal podem permitir reações personalizadas emoji — seu logotipo em vez de um coração (para canais impulsionados).
- **Estado do Emoji** — Usuários Premium podem definir seu emoji ao lado do nome: o mecânico "usar a mercadoria da marca".
- **Pacote de emojis de grupo.** Um grupo que atinge o nível de impulso 4 pode escolher um pacote emoji personalizado que todos os membros usam, Premium ou não.

Para o olhar completo do canal — avatar, capa, um estilo coerente — veja [um logotipo para o seu canal de Telegram](../logotip-dlya-telegram-kanala/).

## Armadilhas jurídicas

Carregar logotipos, personagens de desenhos animados ou memes de outras pessoas com heróis reconhecíveis é uma violação: Telegram remove tais pacotes em reclamações de titulares de direitos. O que você pode ou não fazer com as marcas dos outros: [pode usar o logotipo de outra pessoa](../mozhno-li-ispolzovat-chuzhoy-logotip/). Emoji padrão são mais simples: os símbolos Unicode são propriedade comum, mas fornecedores específicos **arte** (Apple, Google) está protegido — não reembalem em adesivos. Compare como o mesmo emoji difere entre os fornecedores em nosso [catálogo emoji](../../emoji/), e por que eles diferem em tudo - [neste artigo](../pochemu-emodzi-otobrazhayutsya-po-raznomu/).

## Lista de verificação pré-publicação

- Todos os arquivos no tamanho certo (512×512 / 100×100), transparente, enviado como documentos.
- Cada item lê em tamanho real em um telefone, em temas claros e escuros.
- O pack é nomeado para a pesquisa (nome da marca + "stickers" / "emoji").
- O link do pacote é fixado no canal e adicionado à sua descrição.
- Nada no pacote infringe o IP de ninguém.

Se você precisar de fontes emoji de alta resolução para um pacote — o [Catálogo de emojis de logotipos Trace](../../emoji/) detém mais de 1.900 PNGs, muitos com versões Apple e Google. E sobre de onde emoji veio em primeiro lugar: [o que é emoji](../chto-takoe-emodzi-i-otkuda-oni/).
