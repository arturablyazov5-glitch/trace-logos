---
title: PNG vs JPG — As diferenças e quais escolher para cada tarefa
description: PNG vs JPG em palavras simples — compressão sem perdas vs. transparência, peso, artefatos. Uma tabela de o quê, além de onde o WebP se encaixa.
tags: Formatos, Gráficos, Básico
---
Salvar como PNG ou JPG? A pergunta surge cem vezes por dia — exportando uma maquete, enviando uma foto do produto, enviando varreduras. A maioria das pessoas responde aleatoriamente, e isso custa a elas: o formato errado significa um arquivo cinco vezes mais pesado do que o necessário, ou manchas sujas em torno do texto. A regra real é simples e simples.

:::note TL;DR
**JPG é para fotografias**: milhões de tons, transições suaves, pequeno tamanho graças à compressão perdida. **PNG é para gráficos**: logos, screenshots, diagramas, texto em imagens — qualquer coisa com bordas afiadas ou transparência. Misture-os e você obtém um arquivo inchado (foto como PNG) ou artefatos (logo como JPG).
:::

## A diferença do núcleo: como comprimem

**JPG comprime com perda.** O algoritmo descarta detalhes que o olho mal registra: micro-transições, ruído de alta frequência. Em uma foto a perda é invisível, e o arquivo encolhe 5-10×. Qualidade 80–90% é o ponto doce da web.

**PNG comprime sem perdas.** Cada pixel é restaurado exatamente. O preço da honestidade é o peso: uma foto salva como PNG pesa várias vezes o seu gêmeo JPG sem diferença visível.

Essa é toda a lógica de decisão: onde a perda é invisível (fotos) — JPG economiza peso; onde cada borda importa (gráficos) — PNG mantém-nos limpos.

## Por que um logotipo como JPG é sempre um erro

O JPG funciona em blocos de 8x8 pixels e lida com limites afiados pior de tudo: "sujeira" característica — artefatos de compressão — aparece em torno de letras, linhas e contornos. Além disso, dois limites estruturais:

- **Não há transparência.** O logotipo é soldado em um retângulo branco para sempre — o que fazer a respeito: [o artigo de fundo transparente](../logotip-s-prozrachnym-fonom/).
- **A perda acumula-se.** Cada gravação é outra rodada de compressão. Um arquivo que passou por cinco edições parece visivelmente pior do que o original.

Para logotipos e ícones, a hierarquia de formatos é: SVG (vector — a melhor opção), PNG e nunca JPG. Por que vetor está além da competição: [SVG vs PNG](../svg-ili-png-dlya-logotipa/).

## Por que uma foto como PNG também é um erro

O caso inverso é inofensivo, mas é um desperdício: uma foto PNG pesa entre 5 e 20 MB, onde um JPG entregaria 500 KB sem diferença visível. Em um site que é lento de carregamento e uma penalidade de Vitais da Web Core; em e-mail — mensagens trocadas; em um telefone — armazenamento desperdiçado. O único caso para fotos PNG: versões intermediárias durante edição multi- etapas, para evitar empilhar perda de JPG.

## A mesa onde-o-quê

| Tarefa | Formato |
| --- | --- |
| Foto para web/social | JPG (ou WebP) |
| Logotipo, ícone | SVG; se impossível — PNG |
| Imagem da interface | PNG |
| Gráfico, diagrama | PNG ou SVG |
| Imagem com texto (meme, banner) | PNG |
| Digitalização de documentos | JPG (ou PDF) |
| Imagem com transparência | PNG |
| Foto para impressão | JPG / TIFF de qualidade máxima |

## E o WebP e o AVIF?

Formatos modernos que fazem ambos os trabalhos: compressão com perdas melhor do que JPG (25–35% mais leve em qualidade igual) e sem perdas com transparência melhor do que PNG. Cada navegador atual suporta-los, e para o **Web** WebP é o padrão certo — não por acidente nosso catálogo serve pré-visualizações de logotipo como WebP.

Por que JPG e PNG ainda estão vivos? Compatibilidade além do navegador: software legado, portais governamentais, mercados e lojas de impressão ainda exigem os clássicos. O esquema de trabalho: manter originais em PNG / JPG (ou arquivos de fonte verdadeira), converter para WebP para o site automaticamente.

## Convertendo para trás e para a frente

- **JPG → PNG:** sempre possível, sem sentido para a qualidade — as perdas do JPG já aconteceram e não retornarão. Normalmente feito para transparência após a remoção de fundo.
- **PNG → JPG:** direito para fotos acidentalmente salvas como PNG. Áreas transparentes inundam branco - verifique se não há nenhuma.
- Ferramentas: qualquer editor, [Preview](../../logos/design/preview/) no Mac, Fotos sobre [Windows](../../logos/tech/windows/), conversores on-line, Squoosh para lotes.

:::tip A verificação pré-carregamento
Veja a imagem em 100% e veja os limites de objetos e textos. Sujo borrão — um JPG supercomprimido; encontre uma fonte melhor. Uma foto sobre 1-2 MB — converta para JPG/WebP a 80-85% de qualidade: ninguém verá a diferença exceto o medidor de velocidade de página.
:::

## Por baixo do capô: porque o JPG é "bloqueio" e o PNG é "honesto"

Um pouco de mecânica — explica todo efeito visível.

**JPG** corta a imagem em blocos de 8x8 pixels e descreve cada uma através de uma transformação de frequência (DCT): transições suaves levam alguns coeficientes, saltos agudos levam muitos. A compressão corta os blocos de alta frequência "caros" – invisíveis numa foto, mas na borda de uma letra torna- se zumbido e sujidade. O mesmo mecanismo provoca bloqueio nas sombras de fotos fortemente comprimidas: os blocos vizinhos 8x8 deixam de concordar com o brilho.

**PNG** funciona como um arquivador: ele prediz cada pixel de seus vizinhos e deflata-comprime a diferença (o mesmo algoritmo que ZIP). Nada é descartado — áreas tão grandes planas e padrões repetitivos comprimem-se soberbamente, enquanto o ruído fotográfico (cada pixel imprevisível) mal comprime.

A mesma imagem de texto: PNG — 80 KB, letras perfeitas; JPG a 80% — 120 KB e care em torno do tipo. A mesma foto do pôr-do-sol: JPG a 85% — 400 KB sem perda visível; PNG — 6 MB. Escolha o formato para a natureza da imagem, não "o que é melhor em geral".

## PNG pontos finos poucas pessoas sabem

- **PNG-8 vs PNG-24.** Palette PNG (≤256 cores) é várias vezes mais leve — para gráficos planos sem gradientes é um corte de peso legítimo. [Figma](../../logos/design/figma/) e [Photoshop](../../logos/design/photoshop/) Os exportadores oferecem a escolha.
- **A transparência vem em notas.** PNG-8 só faz pixels de liga/desliga (como GIF) — sombras suaves precisam PNG-24 com um canal alfa real.
- **Metadados pesam.** As imagens do telefone carregam EXIF; otimizadores (TinyPNG, Squoosh, oxipng) desmontá-lo e reembalar a compressão — 20–70% off, sem perdas.
- **PNG não é para CMYK.** O formato vive apenas em RGB — as impressoras com separação precisam de TIFF ou PDF.

## Pontos finos do JPG que salvam os nervos

- **Qualidade 100 ..perda.** Mesmo no máximo, o JPG executa a imagem através do DCT — perda menor, mas perda. "100" simplesmente incha o arquivo; o intervalo de trabalho é de 80–90.
- **JPG progressivo** carrega embaçado-para-a-fio em vez de linha por linha — subjetivamente mais rápido em redes lentas; a caixa de seleção está em cada exportador.
- **Cada salvamento degrada-se.** A regra de uma compressão: edit in the source (PSD, PNG, RAW), exporte para JPG uma vez no final.
- **A rotação sem perdas existe.** 90° rotação JPG sem recompressão é possível (jpegtran e alguns espectadores) — uma pequena coisa que importa no processamento de varredura a granel.

## Em suma

Uma regra abrange 95% dos casos: **fotos — JPG, gráficos — PNG, web — WebP, sempre que possível, logotipos — idealmente SVG completamente**. Não salve logotipos como JPG, não guarde fotos como PNG, e suas imagens deixarão de ser pesadas ou sujas.

Em nossa [catálogo de logotipos](../../logos/) a escolha de formato já é feita corretamente para você: vetores como SVG, versões raster como PNG transparente, e visualização de catálogos servidos como WebP leve.
