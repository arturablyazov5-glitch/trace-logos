---
title: Logotipo e arte do canal do YouTube — Tamanhos e Requisitos para 2026
description: YouTube canal avatar, banner e marca d'água — tamanhos exatos, área segura banner, requisitos de arquivos e erros comuns
tags: YouTube, Como- Como, Marcação
---
Canal de arte ligado [YouTube](../../logos/media/youtube/) são apenas três imagens — avatar, banner e marca d'água. No entanto, quase todos entendem errado o banner: [YouTube](../../logos/media/youtube/) mostra diferentes fatias dele para diferentes dispositivos, de modo que um logotipo que parecia ótimo na maquete termina fora da tela em uma TV e semi-cortado em um telefone. Aqui estão todos os tamanhos e áreas seguras.

:::note TL;DR
**Avatar** — 800x800 px (sempre mostrados como um círculo). **Banner** — 2560×1440 px, mas manter tudo importante dentro do **1546×423 px área segura no centro**: é a única região que todos os dispositivos mostram. **Marca de água** — 150×150 px. Formatos: PNG ou JPG; PNG para o avatar e marca d'água. Mantenha o mestre do logotipo em SVG e exportar raster por slot.
:::

## Avatar de Canal

Tamanho exigido — **800×800 pixels**, sempre exibido como um **círculo** de 32 px (comentários) a 176 px (canal header).

- **Desenho para o círculo.** Um logotipo quadrado com detalhes de canto perde-os para a colheita. A marca deve caber no círculo com ~10% de margem.
- **Não há mensagens pequenas.** Em comentários, o avatar é de 32 pixels; apenas uma marca simples sobrevive. [Tipos de logotipos](../vidy-logotipov/): monogramas e marcas escala, bloqueios completos não.
- **Formato — PNG.** JPG produz artefatos de borda em preenchimentos planos (formatos comparados em [PNG vs JPG](../png-ili-jpg-chto-luchshe/)). Transparência não é necessária: [YouTube](../../logos/media/youtube/) adiciona um fundo de qualquer maneira — melhor definir o seu próprio.
- **Mestre em vector.** Mantenha o logotipo como SVG e exporte um 800×800 sem perdas — como isso funciona [vetor vs raster](../vektor-i-rastr-raznica/).

## Banner: a grande armadilha

O arquivo enviado é **2560×1440 px** (16:9, até 6 MB). Mas apenas os televisores mostram tudo. O tela mostra uma faixa horizontal de ~2560×423; os telefones mostram um fragmento central ainda mais estreito.

:::warning A área segura é 1546×423
A única região **cada** dispositivo é garantido para mostrar é o **1546×423 pixel retângulo centro morto** do arquivo 2560×1440. O logotipo, nome do canal e agenda de upload deve sentar-se inteiramente dentro dele. Tudo fora é fundo decorativo que você pode dar ao luxo de perder.
:::

O fluxo de trabalho prático:

1. Criar uma tela 2560×1440 dentro [Figma](../../logos/design/figma/), [Canva](../../logos/design/canva/) ou [Adobe Photoshop](../../logos/design/photoshop/) ([Canva](../../logos/design/canva/) tem um modelo pronto com as zonas marcadas).
2. Adicionar guias para o retângulo central 1546×423.
3. Logotipo e texto vão dentro dele apenas; estique o fundo através da tela cheia.
4. Após o envio, verifique a visualização: [YouTube](../../logos/media/youtube/) mostra como o banner fica na TV, desktop e móvel.

## Composição da bandeira: o que entra em 1546×423

A área segura é uma estreita faixa horizontal de aproximadamente 3.7:1, e que dita a composição:

- **O esquema clássico:** logo esquerdo ou centrado, nome do canal ao lado dele, um breve descritor ("finanças pessoais em palavras simples") abaixo, e o cronograma ("novos vídeos toda quarta-feira") em um canto da zona.
- **Contraste contra o fundo.** Fora da zona, o fundo pode ser tão decorativo quanto você gosta, mas dentro dele o texto deve ler: colocar uma placa semi-transparente sob a letra ou escurecer o centro da imagem de fundo.
- **Não dupliques o avatar.** O logotipo já está ao lado do nome do canal — se também preencher o centro do banner, o cabeçalho parece um armazém de uma marca. O banner é melhor servido pelo wordmark ou um slogan.
- **Verifique os dois temas.** Um banner serve a interface de usuário escura e clara: texto branco abraçando a borda inferior da zona pode derreter no tema de luz.

## Miniaturas como extensão do logotipo

Na alimentação, um canal é reconhecido por miniaturas, não pelo avatar — então as miniaturas precisam de um sistema, como um logotipo faz:

1. **Um canto fixo para a marca.** Escolha um canto (geralmente inferior-direita, longe da hora) e coloque o logotipo encolhido lá em cada vídeo.
2. **Uma paleta sua.** Duas três cores de marca em placas e contornos fazem uma linha de miniaturas reconhecíveis antes de os títulos são lidos — escolhendo-os é coberto em [psicologia da cor em logotipos](../psihologiya-cveta-v-logotipe/).
3. **Uma tipografia.** Grande (legível a 120 px), negrito, sem sombras de arco-íris. Pontos de bónus se corresponder ao tipo de letra do logotipo — veja [escolhendo uma fonte de logotipo](../shrift-dlya-logotipa/).
4. **Um modelo.** Compilar uma disposição- mestre [Figma](../../logos/design/figma/) com camadas fixas (fundo, foto, placa, texto, logotipo) — cada nova miniatura leva cinco minutos, e o canal feed lê como um produto.

## Marca de água

O logotipo semitransparente no canto inferior direito de cada vídeo; ao passar o mouse torna-se um botão de assinatura. Requisitos: **150×150 px**, quadrado, até 1 MB.

- Use uma marca de uma cor simples simplificada — branca ou luz: ela se senta em cima das filmagens e não deve lutar contra a imagem.
- PNG com fundo transparente é obrigatório — caso contrário, a marca obtém uma placa quadrada sob ela (como obter transparência — [logo com um fundo transparente](../logotip-s-prozrachnym-fonom/)).
- Nas configurações de exibição escolher "vídeo inteiro" - a marca d'água funciona como assinatura permanente do canal.

## Tamanho da folha de fraude

| Fenda | Tamanho do arquivo | Realmente visível | Formato |
| --- | --- | --- | --- |
| Avatar | 800×800 px | círculo 32-176 px | PNG |
| Banner | 2560×1440 px | 1546×423 px área segura | JPG/PNG, até 6 MB |
| Marca de água | 150×150 px | ~30 px no canto de vídeo | PNG transparente |
| Miniatura | 1280×720 px | a partir de 120 px na alimentação | JPG/PNG, até 2 MB |

As miniaturas tecnicamente não são "arte de canal", mas mostram seu logotipo aos espectadores mais frequentemente do que qualquer outra coisa — mantenha a marca no mesmo canto de cada miniatura para reconhecimento de feed.

## Erros comuns

- **Logotipo no canto do banner.** Bonita na maquete — fora da tela em um telefone. Zona central apenas.
- **Uma imagem para cada plataforma.** A [YouTube](../../logos/media/youtube/) banner, o [VK](../../logos/social/vk/) cobertura e a [Telegram](../../logos/social/telegram/) o avatar do canal são três formatos diferentes com diferentes culturas; a lista de tamanho completo está em [Tamanhos de logotipo para sites e redes sociais](../razmery-logotipa-dlya-sajta-i-socsetej/), e [Telegram](../../logos/social/telegram/) canal arte tem [seu próprio guia](../logotip-dlya-telegram-kanala/).
- **Um mestre só de raster.** Um logotipo que existe apenas como um 500×500 PNG terá que ser esticado para o banner — Olá borrão (o que fazer sobre isso — [como vetorizar um logotipo](../kak-perevesti-logotip-v-vektor/)).
- **Um pequeno texto sobre o avatar.** Um slogan, ano de fundação, "oficial" — a 32 pixels é tudo barulho.

## Lista de verificação de arte de canal

1. Avatar 800×800, marca se encaixa no círculo com margem, não pequeno texto.
2. Banner 2560×1440, tudo importante dentro do centro 1546×423.
3. Visualização do banner verificada na TV / desktop / móvel.
4. Marca d'água 150×150, PNG transparente, definido como "vídeo inteiro".
5. Modelo de miniatura construído, logotipo no mesmo canto em cada vídeo.
6. O mestre do logotipo é SVG; as exportações por lote são PNG.
7. Avatar e banner alinhados com suas outras plataformas — uma imagem ao longo [Telegram](../../logos/social/telegram/), [VK](../../logos/social/vk/) e o site.

## Em suma

Três arquivos: um avatar 800×800 projetado para uma colheita circular, um 2560×1440 banner com tudo de importante dentro do central 1546×423, e uma marca d'água 150×150 transparente. Mestre em vetor, exportar PNG por slot. [catálogo de logotipos](../../logos/) — já em SVG e PNG.
