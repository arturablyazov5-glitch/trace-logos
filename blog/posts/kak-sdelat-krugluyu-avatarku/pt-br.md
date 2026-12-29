---
title: Como fazer um Avatar Redondo — sem nada que seja cortado
description: Preparando um avatar para culturas circulares: zona segura, tamanhos para Telegram, VK, YouTube e WhatsApp, ferramentas de corte, erros de logo-in-circle
tags: Como- Como, Redes sociais, Desenho
---
Você carrega um logotipo puro para um perfil — e a plataforma o cultiva em um círculo, deixando restos: cantos cortados, texto correr fora, meia letra além da borda. A colheita circular é o padrão de quase todas as plataformas, ainda **tudo carrega como um quadrado**, então toda a ciência resume-se a uma coisa: colocar o conteúdo corretamente dentro do círculo futuro. Aqui estão as zonas seguras, tamanhos de plataforma, ferramentas e erros típicos.

:::note TL;DR
Regra um: **um quadrado é carregado, um círculo é mostrado** — tudo o que é importante deve caber num círculo de ~80% do lado do quadrado; os cantos são sempre cortados. **800×800** mestre (suficiente para cada plataforma), a marca centrada em margens, o fundo próprio de si — não transparente. Verifique o resultado no tamanho mais pequeno — na lista de chats, não na página de perfil.
:::

## A geometria: o que é cortado

Um círculo inscrito num quadrado cobre ~78.5% da sua área — significando **um quinto da sua imagem é resíduos garantidos**, todos os cantos. Fica pior: algumas plataformas recortar com uma margem, e elementos de UI (o ponto on-line, as histórias anel) sobrepõem-se a borda do círculo. Daí a fórmula prática zona segura:

- **O centro (60% do lado)** — a zona de garantia: a marca e o essencial são apresentados aqui.
- **O anel de 60-80%** — a zona de risco: elementos de fundo que podem ser aparados.
- **Cantos e bordas** — dispensáveis: apenas o fundo.

## Tamanhos das plataformas

| Plataforma | Tamanho do envio | Notas |
| --- | --- | --- |
| [Telegram](../../logos/social/telegram/) | 512×512+ | círculo em toda parte; ~ 40 px na lista de conversas ([guia de canal](../logotip-dlya-telegram-kanala/)) |
| [VK](../../logos/social/vk/) | 400×400+ | círculo; detalhes no [guia comunitário](../logotip-dlya-vk-soobshchestva/) |
| [YouTube](../../logos/media/youtube/) | 800×800 | círculo; também mostra em vídeos em ~ 24 px ([guia](../logotip-dlya-youtube-kanala/)) |
| [WhatsApp](../../logos/social/whatsapp/) | 500×500 | círculo em chats |
| [Instagram](../../logos/social/instagram/) | 320×320+ | círculo + as histórias anel sobre a borda |
| [X](../../logos/social/x/) | 400×400 | círculo |

Uma **800×800** O mestre cobre tudo: plataformas de desnível por si só, enquanto subir sem perdas uma pequena imagem é impossível — [explicamos porquê](../pochemu-logotip-razmytyj/) separadamente.

## Fazer um avatar a partir de um logotipo

1. **Use a marca compacta, não o logotipo completo.** O texto dentro de um círculo de 40 pixels é ilegível — você precisa da versão do ícone — veja [ícone vs logotipo](../ikonka-i-logotip-raznica/) e [por que existem diferentes versões](../vidy-logotipov/) para mais.
2. **Uma tela quadrada, a marca centrada.** In [Figma](../../logos/design/figma/): um quadro 800×800, a marca em 55-65% da largura, centro morto. Sobreponha um modelo de círculo para confirmar nada cutuca para fora.
3. **Defina um fundo.** Plataformas inundam fundos transparentes com sua própria cor (escuro em tema escuro — e uma marca preta desaparece). Confiável: uma cor de fundo da marca + uma marca contrastante — veja [escolher esse par](../kak-podobrat-cvetovuyu-palitru-brenda/) Por como.
4. **Não desenhes o círculo sozinho.** Um erro comum é colocar a marca em um círculo branco no quadrado "para ser seguro": a cultura da plataforma pousa ligeiramente de forma diferente, produzindo um anel de artefato na borda.
5. **Exportar PNG** a 800×800 – [por que não JPG](../png-ili-jpg-chto-luchshe/) para gráficos como este.

## Fazendo um avatar a partir de uma foto

Para perfis pessoais e marcas pessoais, as regras de retrato aplicam-se:

- **A face no círculo é dois terços superior**, olhos a cerca de um terço do topo: uma cultura apertada da cintura-up lê pior do que uma cabeça com ar.
- **Não confies na auto-cultura.**: a plataforma toma o centro da praça, não o da face.
- **Contraste com o fundo.** Uma face num fundo ocupado funde-se a 40 pixels — [remover ou borrar o fundo](../kak-ubrat-fon-s-kartinki/), adicione um suporte sólido.
- Ferramentas: o recorte circular existe em cada editor — desde macOS Preview até cortadores online; em Figma, uma moldura com raio de 50% de canto pré-visualiza a colheita.

## A verificação: três tamanhos

Um avatar vive em três escalas, e todos precisam de ser verificados:

1. **A página do perfil** (~100-160 px) — quase tudo parece bem aqui.
2. **A lista de conversas / fonte** (~40-48 px) — texto e linhas finas morrem aqui; esta é a verificação principal.
3. **Microcontextos** (~24 px): comentários, reações, "tipagem..." — apenas um patch de cor e uma silhueta sobrevivem. [cor é o principal activo do avatar](../kak-podobrat-cvetovuyu-palitru-brenda/), como com [favicons](../kak-sdelat-favicon/).

:::tip O teste de vizinhos
Abra o seu perfil numa lista de diálogos entre uma dúzia de outros e responda honestamente: o seu avatar foi encontrado dentro de meio segundo? Se não for, simplifique a marca e fortaleça a cor. Recomendamos o mesmo teste para [ícones do mensageiro](../logotipy-messendzherov/) — um avatar compete na mesma rede.
:::

## Erros comuns

1. **O logotipo completo com texto** — letras cortadas pelo círculo, as restantes ilegíveis.
2. **Essenciais nos cantos** — cortados por geometria, sem excepções.
3. **Um contexto transparente** — a plataforma escolhe a cor de fundo para si.
4. **Um pequeno arquivo fonte** — em qualquer dimensão acima da lista de bate-papo.
5. **Diferentes avatares em diferentes plataformas** — o reconhecimento constrói-se através da repetição: uma marca em toda a parte — ver [construção desse sistema](../chto-takoe-firmennyj-stil/) Por como.

Guias adjacentes: [um logotipo para um canal de Telegram](../logotip-dlya-telegram-kanala/), [para o YouTube](../logotip-dlya-youtube-kanala/), [para uma comunidade VK](../logotip-dlya-vk-soobshchestva/) e [Tamanhos de logotipo para cada plataforma](../razmery-logotipa-dlya-sajta-i-socsetej/). As versões compactas de marca aptas para avatares acompanham a maioria das marcas na [catálogo](../../logos/).
