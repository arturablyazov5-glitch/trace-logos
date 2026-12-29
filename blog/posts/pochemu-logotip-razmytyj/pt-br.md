---
title: Por que seu logotipo parece borrado e como corrigi - lo — todas as causas explicadas
description: Logotipo parece suave em seu site, em um baralho ou em impressão? Nós quebramos seis causas de borrão — de PNGs upscaled para telas de retina — e corrigir cada um.
tags: Logotipos, Qualidade, SVG
---
O logotipo parecia perfeito na maquete — e virou-se para mush no site. Ou no projetor. Ou em cartões de visita da loja de impressão. Um logotipo embaçado é a coisa que os visitantes notam instantaneamente: faz uma marca parecer barata antes de alguém ler uma única palavra. Boas notícias: há apenas seis causas, e cada uma é fixável.

:::note TL;DR
Nove em cada dez vezes, o logótipo está embaçado porque **um pequeno arquivo raster foi esticado para um tamanho maior**. A cura é SVG (vetores não podem borrar, período) ou um PNG pelo menos 2× o tamanho do display — por causa de telas de retina.
:::

## Causa 1. Um pequeno PNG foi esticado

O clássico. O arquivo é 200×200, o slot do site é 400 px de largura. O navegador tem que inventar os pixels faltando — interpolar — e bordas nadar.

**Verificar:** compare o tamanho real do pixel do arquivo com o seu tamanho de exibição. Exibir maior do que o arquivo = diagnóstico confirmado.

**Corrigir:** obter uma fonte maior. "Upscaling sem perda" de um PNG acabado não existe; Upscalers IA ajudam fotos, mas geralmente deixam artefatos em logotipos afiados.

## Causa 2. Telas Retina precisam do dobro dos pixels

Mesmo com uma combinação perfeita de tamanho — um PNG de 200 px em um slot de 200 px — ainda parece suave em iPhones e laptops mais modernos. Estes telas embalam 2-3 pixels físicos em cada pixel CSS: um slot de 200 × 200 realmente renderiza 400 × 400 ou 600 × 600 pontos.

**Corrigir:** A regra 2x. O arquivo deve ser pelo menos o dobro do tamanho do display: 200 px slot → 400 px PNG. Ou SVG, que não se importa com a densidade de pixels em tudo.

## Causa 3. É um JPG

JPG comprime com perda e manipula bordas duras — de que logos são feitos — especialmente mal. O "sujo" em torno de letras e contornos são artefatos de compressão, muitas vezes confundidos com borrão.

**Corrigir:** A recuperação de um JPG não irá ajudar; a perda já aconteceu. Você precisa da fonte PNG ou SVG. Nós cobrimos por que o JPG está errado para logos em [comparação de formato](../svg-ili-png-dlya-logotipa/).

## Causa 4. A plataforma recomprimiu-a

Você carregou um ótimo arquivo, mas a rede social, o mercado ou CMS redimensionou-o e aplicou sua própria compressão JPG. Avatares e capas sofrem mais.

**Corrigir:** Carregue exatamente o tamanho que a plataforma pede (então o seu resizer fica desligado), com qualidade de reserva. Para avatars — um quadrado de 400×400+ sem detalhes finos: a 40 px, linhas finas desaparecem em qualquer formato.

## Causa 5. Tamanhos fracionais e transformadas em CSS

Disposição pode borrar um logotipo também: um elemento com largura fracionada (199,5 px de flexbox), escalando via `transform: scale()`, ou uma imagem esticada por `width: 100%`.

**Corrigir:** dar à imagem dimensões inteiras — ou usar SVG, que encolhe estas. Se um SVG ainda parece macio em tamanhos pequenos, verifique se `filter` ou `opacity` está a forçar o navegador a rasterizá-lo.

## Causa 6. Imprimir: 72 dpi em vez de 300

Ótimo na tela, mush em cartões de visita. Resolução de tela (72-96 dpi) não é suficiente para impressão, que precisa de 300 dpi. Um 1000×1000 px PNG imprime agudamente em apenas ~8.5 cm.

**Corrigir:** enviar vetores para imprimir (EPS, PDF, SVG - o que a loja aceitar). Nenhum vetor? Então raster a 300 pixels por polegada de tamanho físico.

## Folha de fraude

| Sintomas | Causa | Corrigir |
| --- | --- | --- |
| Borrão em todo lugar no local | PNG pequeno esticado | SVG ou 2× PNG |
| Afiado no monitor, suave no iPhone | retina | Regra 2x ou SVG |
| "Dirt" em torno de letras | Artefactos JPG | encontrar a fonte PNG/SVG |
| Borrão apenas em uma plataforma | recompressão da plataforma | enviar tamanho exato |
| Borrão apenas na impressão | 72 ppp | vector ou 300 ppp |

:::tip A resposta universal
Notar o padrão? Quase todas as linhas dessa tabela são curadas pela palavra "SVG". Os vetores não dependem do tamanho do slot, densidade da tela ou dpi de impressão. Se uma plataforma aceita SVG — sempre escolhe-lo, e toda a classe de problemas de "blurry logo" desaparece.
:::

## Diagnóstico passo a passo em cinco minutos

Quando o borrão está lá, mas a causa não é óbvia, anda na corrente:

1. **Abra o arquivo em si, separadamente do site** (arrastar para um navegador, ver em 100%). Arquivo afiado? O problema é como ele é exibido — vá para o passo 3. Arquivo já embaçado — passo 2.
2. **O arquivo está embaçado.** Verifique suas propriedades: extensão (JPG?), dimensões de pixel (mais pequena do que o necessário?). Procure por uma fonte melhor — nenhum processamento irá salvar este arquivo.
3. **Arquivo afiado, local embaçado.** Abra DevTools (clique com o botão direito no logotipo → Inspecione) e compare dois números: o tamanho real do arquivo e seu tamanho exibido. Exibido maior do que o arquivo → causa 1-2. Tamanhos correspondem mas telefones borram → retina, causa 2.
4. **Borrar apenas num lugar** (uma rede social, um mercado, um e-mail) → a plataforma recomprimiu-o, causa 4. Compare seu upload com uma cópia re-download — a diferença vai mostrar.

Esta sequência cobre praticamente todos os casos e, mais importante, mostra **onde** para corrigir: o arquivo, o layout ou as configurações de upload.

## Os upscalers de IA podem salvar um logotipo embaçado?

Os Upscalers (Topaz, Real- ESRGAN, editor built-ins) fazem milagres nas fotos, de modo que a tentação é real. O resultado geralmente desaponta: nas bordas e tipografia nítidas, as redes neurais pintam contornos ondulados, arredondam os cantos das letras e os detalhes "inventam". O caminho correto para um logotipo é diferente — não restaurando pixels, mas **voltar ao vetor**: encontrar o SVG original ou redesenho — ver [como vetorizar um logotipo](../kak-perevesti-logotip-v-vektor/). Um escalonador é aceitável como um stopgap para uma imagem secundária — não para a marca que representa a marca.

## O caso especial: borrar em vídeo e apresentações

Um logotipo de canto em um vídeo ou em um slide borra por suas próprias razões:

- **Compressão de vídeo.** [YouTube](../../logos/media/youtube/) e as plataformas sociais comprimem-se agressivamente, e um pequeno logotipo sofre primeiro. Cura: um logotipo maior em quadro, um fundo contrastante, e — para introdução — animação vetorial em vez de uma imagem estática (ver [logótipos animados](../animirovannyj-logotip/)).
- **Projectores em resoluções estrangeiras.** Um projetor 1024×768 irá esticar o seu deck puro. Insira SVG em slides (PowerPoint suporta-lo) ou PNGs de tamanho duplo.
- **[Zoom](../../logos/videocall/zoom/)/compartilhamento de tela** comprime o fluxo — um logotipo sempre parece pior em uma partilha do que localmente. Esse é o limite do canal, não do seu arquivo.

## Em suma

Borrão é sempre uma escassez de pixels em algum lugar: muito poucos no arquivo, comido por compressão, ou não denso o suficiente para retina ou impressão. A correção é uma das duas coisas: um vetor - ou um raster com uma margem 2×.

Para pular a caça por fontes afiadas através da internet — cada marca em nossa [catálogo de logotipos](../../logos/) vem como um SVG original mais um PNG de alta resolução. Baixe o tamanho que você precisa, sem mush incluído.
