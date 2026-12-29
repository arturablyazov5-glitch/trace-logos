---
title: Tamanhos do Logo para sites e mídias sociais — a folha de 2026 Cheat
description: Qual o tamanho de um logotipo deve ser em um cabeçalho do site, Telegram, VK e YouTube avatars, OG antevisões e e-mails. Tamanho tabelas e regras de preparação de arquivos.
tags: Logotipos, Tamanhos, Redes sociais
---
«Enviar-nos o logotipo para o site» — em que tamanho? Não há uma única resposta em pixels: um cabeçalho do site mostra o logotipo em 120-200 px, um avatar do Telegram aperta-o em um círculo, resultados de pesquisa encolhem-no para 16 px. A mesma marca vive em uma dúzia de tamanhos ao mesmo tempo. Aqui está a folha de fraude para cada colocação principal, além das regras de preparação de arquivos.

:::note TL;DR
Para os sítios Web — **SVG a 28–40 px height no cabeçalho**; sendo vetor, é afiado em todos os lugares. **PNG quadrado de 512×512 ou maior** com uma marca grande centrada: plataformas cortam-na em seus próprios tamanhos. O erro # 1 é carregar um logotipo de texto horizontal como um avatar: após a colheita circular, um toco ilegível permanece.
:::

## Logotipo em um site

| Colocação | Recomendação |
| --- | --- |
| Cabeçalho (desktop) | altura 28–40 px, largura até ~200 px |
| Cabeçalho (móvel) | altura 24–32 px |
| Rodapé | pode ser menor, muitas vezes monocromático |
| Favicon | 16–48 px, uma marca simplificada separada |

Três regras:

1. **Formato — SVG.** Um arquivo cobre cada densidade da tela. PNG-only? Use o dobro do tamanho do display, ou telas da retina irá desfocá-lo (ver [porque os logotipos parecem borrados](../pochemu-logotip-razmytyj/)).
2. **Defina a altura, não a largura.** Logotipos de diferentes proporções se alinham por altura em um cabeçalho — é isso que parece equilibrado ao lado da navegação.
3. **Não o estiques pelo cabeçalho.** Um logotipo gigante grita 2008. Deve ser perceptível, não dominante.

## Avatares das redes sociais

As plataformas pedem um quadrado, mas frequentemente exibem um círculo. A marca deve viver confiantemente dentro de um círculo: sem detalhes importantes nos cantos.

| Plataforma | Tamanho do envio | Visualização |
| --- | --- | --- |
| [Telegram](../../logos/social/telegram/) | 512×512+ | círculo |
| [VK](../../logos/social/vk/) | 400×400+ | círculo |
| [YouTube](../../logos/media/youtube/) | 800×800 | círculo |
| [WhatsApp](../../logos/social/whatsapp/) | 500×500 | círculo |
| [X (Twitter)](../../logos/social/x/) | 400×400 | círculo |

:::danger O erro clássico
Enviando o logotipo horizontal completo "marca + nome" como um avatar. Depois da colheita circular o texto é cortado ou microscópico. **apenas marca** — ícone, letra, símbolo — preenchendo 60 a 80% do quadrado.
:::

Para as especificações de um avatar de canal Telegram (cultura circular, legibilidade a 40 px) ver [o guia dedicado de avatar de canal Telegram](../logotip-dlya-telegram-kanala/). Para a marca de canal completo do YouTube — cobertura, marca d'água, áreas seguras — consulte o guia de marca do canal do YouTube.

## Capas e antevisão

| Colocação | Tamanho |
| --- | --- |
| Visualização de OG (cartões de ligação em social/mensageiros) | 1200×630 |
| [VK](../../logos/social/vk/) cobertura comunitária | 1920×768 |
| [YouTube](../../logos/media/youtube/) banner de canal | 2560×1440 (área segura 1546×423) |

A visualização do OG é um touchpoint subestimado: é o que as pessoas veem quando seu link é compartilhado [Telegram](../../logos/social/telegram/) ou [VK](../../logos/social/vk/). Mantenha o logotipo na zona segura central — as bordas são cortadas em diferentes dispositivos.

## Logotipos em e- mail

Os clientes de email são território de restrição: o suporte SVG é pobre, então esta é a exceção para "sempre vetor".

- Formato: **PNG transparente**.
- Largura de disposição 120–200 px; o próprio arquivo 2× que (240–400 px) para retina.
- Definir sempre o `width` atributo e texto alt: muitos destinatários têm imagens desligadas por padrão e veja o alt em vez do logotipo.

## Imprimir: um sistema de coordenadas diferente

O tamanho da impressão usa unidades físicas a 300 dpi, não pixels. Cartão de visita, cabeçalho, sinalização — sempre entregue vetor (SVG, EPS, PDF) e a questão de tamanho desaparece: vetores escalam para qualquer meio. Qual formato para o quê — em [o guia de formato de logotipo](../v-kakom-formate-nuzhen-logotip/).

## Um kit completo em 10 minutos

1. Pegue o mestre SVG do logotipo e um SVG separado da marca sozinho (sem texto).
2. A partir da marca, exportar 512×512 e 1024×1024 PNGs — cobre cada avatar. O mesmo 1024×1024 é o que App Store requer para um ícone de aplicativo móvel — regras e gotchas dentro [o guia de ícones da aplicação](../ikonka-prilozheniya/).
3. Do logotipo completo — um PNG de 400 px para e-mails e documentos.
4. Verifique todas as versões em fundo claro e escuro; se a marca desaparecer no escuro, você precisa de uma variante clara.

:::tip Regra da margem
Armazene versões raster em 2× o que as plataformas exigem. Downscaling leva um segundo; upscaling sem perdas é impossível. Melhor ainda, armazenar o vetor e gerar raster sob demanda.
:::

## Seu logotipo em resultados de pesquisa e trechos

Mais duas casas para o seu logotipo que são esquecidos:

- **O favicon nos resultados da pesquisa** — Yandex e Google mostram o ícone do site ao lado do trecho; sem um, um globo cinza toma o assento. [o guia de favicon](../kak-sdelat-favicon/).
- **O logotipo da organização para motores de busca** — arrancadas de `Organization` microdados (a) `logo` campo) e perfis de negócios. Recomendações: quadrado-ish, 112×112, no mínimo, em uma URL estável. Este é o logotipo que se encontra em painéis de conhecimento.
- **Marcação de OG** — as antevisões de ligações são construídas a partir de `og:image` (1200×630). Sem uma imagem OG explícita, as redes sociais pegam uma imagem aleatória da página — defina-a deliberadamente, logo na zona segura central.

## Atendendo corretamente as densidades: srcset

Se tiver de utilizar PNG na marcação (por exemplo, um logótipo fotográfico), sirva duas densidades através de `srcset` e deixe o navegador escolher:

```
<img src="/logo-200.png"
     srcset="/logo-200.png 1x, /logo-400.png 2x"
     width="200" height="60" alt="Company logo">
```

SVG não precisa de nada disso — uma URL cobre cada densidade, que mais uma vez argumenta por vetores.

## A lista de verificação do operador: salvar isto

| Transportador | Arquivo | Tamanho |
| --- | --- | --- |
| Cabeçalho do site | SVG | 28–40 px altura em disposição |
| Favicon | SVG + ICO + PNG | 32/180/192 |
| Avatares sociais | PNG quadrado | 1024×1024 (marcar em 60–80%) |
| Visualização do OG | PNG/JPG | 1200×630 |
| E- mail | PNG | 240–400 px de largura (mostrado 120–200) |
| Decks | SVG ou PNG | PNG de 800 px de largura |
| Mensageiras | PNG | 512×512 |
| Imprimir | vetor (PDF/EPS/SVG) | qualquer tamanho físico |
| Logótipo dos dados estruturados | PNG | 112×112+, quadrado |

Reúna-os uma vez em uma pasta com nomes sãos — e "qual o tamanho logo que eu preciso para..." deixa de ser uma pergunta. [o guia de formato de logotipo](../v-kakom-formate-nuzhen-logotip/).

## Em suma

Website — SVG a 28–40 px height; social — um PNG quadrado de 512+ px com a marca apenas; email — PNG em tamanho duplo; impressão — vector. E nunca coloque um logotipo horizontal num avatar circular.

Nossa [catálogo de logotipos](../../logos/) torna o dimensionamento fácil: cada marca ships como SVG e PNG, e o PNG pode ser baixado em qualquer tamanho — do ícone para 4K.
