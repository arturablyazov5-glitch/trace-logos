---
title: Como projetar um Logotipo na Figma — Guia passo a passo de um Iniciante
description: Desenhando um logotipo na Figma do zero: configuração de arquivos, formas e operações booleanas, texto e fontes, cor, teste de tamanho, SVG e exportação de PNG
tags: Como- Como, Figma, Desenho
---
[Figma](../../logos/design/figma/) é livre, roda no navegador e ainda tem tudo que um logotipo adequado precisa: curvas vetoriais, operações booleanas, tipografia e exportação para qualquer formato. Aqui está toda a jornada passo a passo — de um arquivo vazio para um kit SVG + PNG pronto para uso.

:::note TL;DR
A rota: criar um arquivo e quadros de tamanho → construir a marca de formas e booleanos (não linhas de mão livre) → adicionar texto e delineá-lo antes de exportar → atribuir cores como estilos → testar em 16, 48 e 512 pixels → exportar SVG para a web e PNG para tudo o mais. Cada passo em detalhe abaixo.
:::

## Por que a Figma trabalha para logotipos

Um logotipo deve ser vector — caso contrário [borra quando escalado](../pochemu-logotip-razmytyj/) (porque é que o Raster funciona assim: [vetor vs raster](../vektor-i-rastr-raznica/)). Figma é um editor vetorial, por isso o requisito é cumprido automaticamente. [Illustrator](../../logos/design/illustrator/) possui menos ferramentas de ilustração especializadas, mas para 90% dos logos — marcas geométricas e composições de tipo — o toolset é mais do que suficiente, e a curva de aprendizagem é incomparavelmente mais suave.

## Passo 1. Configuração do arquivo

1. Criar um novo arquivo de design.
2. Fazer três quadros (`F`): **512×512** — trabalhando, **48×48** e **16×16** — controlo. Os pequenos quadros são os que permitem verificar se a marca sobrevive no ícone e [favicon](../kak-sdelat-favicon/) tamanhos.
3. Habilite uma grade de layout na estrutura de trabalho — uma grade de 8 pixels, digamos: composição de disciplinas de snapping.

## Passo 2. A marca: formas, não desenho

O segredo principal dos logotipos limpos: eles não são desenhados à mão livre, mas **montados a partir de formas simples** — círculos, retângulos, arcos. [Telegram](../../logos/social/telegram/) o plano de papel é triângulos; o [Sber](../../logos/bank/sber/) Chevron é um segmento de círculo.

Os instrumentos de trabalho:

- **Formas** (`O` — elipse, `R` — retângulo) — a base de qualquer composição.
- **Operações booleanas** (painel superior: União, Subtrair, Intersect, Excluir) — subtrair um círculo de outro e obter um crescente; intersectar formas e obter lentes e segmentos. Esta é a ferramenta principal do design de logotipo.
- **Raio do canto** — arrastar o cabo do canto ou fixar um raio no painel direito.
- **Caneta** (`P`) para contornos que as formas básicas não conseguem produzir. Quanto menos pontos de ancoragem, mais limpa fica a curva.

:::tip Os círculos exercitam-se
Um exercício clássico: construir a marca a partir de círculos e suas interseções apenas. Dezenas de grandes logotipos são construídos desta forma — desde o velho pássaro do Twitter até o [Maçã](../istoriya-logotipa-apple/) as disciplinas de restrição formam melhor que o talento.
:::

## Passo 3. O marcador de palavras

1. Ferramenta de texto (`T`), digite o nome. Ao escolher um tipo de letra — com todas as armadilhas de licenciamento — ver [escolhendo uma fonte de logotipo](../shrift-dlya-logotipa/): uso comercial requer uma licença aberta ou adquirida.
2. Ajuste o rastreamento (espaçamento de letras): logos quase sempre se beneficiam de um pouco mais ou menos de rastreamento do que o padrão — compare variantes.
3. **Esboçar o texto antes da exportação final:** botão direito → Esboço de curso / Flatten (`⌘E`). Caso contrário, o SVG abre sem sua fonte em qualquer máquina onde não esteja instalado. Mantenha uma cópia com texto ao vivo para futuras edições!

## Passo 4. Cor

Atribuir cores e salvá-las como Estilos de Cor — isso corrige os códigos HEX exatos para o seu futuro [identidade visual](../chto-takoe-firmennyj-stil/). Orientação: [psicologia da cor no design de logotipo](../psihologiya-cveta-v-logotipe/) e [cores da marca de empresas famosas](../firmennye-cveta-izvestnyh-brendov/). Faça três versões da marca imediatamente: cor, preto e branco (verifique o branco em uma moldura escura) — você vai precisar de monocromático mais frequentemente do que você pensa.

## Passo 5. Teste de tamanho

Copie a marca para os quadros de controle 48×48 e 16×16 (escalas de vetor sem perdas):

- A **48 px**, o símbolo precisa ser reconhecido de imediato.
- A **16 px**, a silhueta ainda precisa ser reconhecível. Detalhes finos se fundem. Se isso impedir o reconhecimento, simplifique. Grandes marcas preparam versões próprias para tamanhos pequenos. Já explicamos [por que simplificam seus logotipos](../pochemu-brendy-uproshchayut-logotipy/).

Também veja a marca em escala de cinza (um plugin ou um preenchimento temporário) — a composição deve funcionar sem a ajuda da cor.

## Passo 6. Exportação

No painel Exportar adicionar formatos:

- **SVG** — o principal desembolsável: o mestre escalável para a web e para a entrega aos designers — explicamos [porque SVG](../svg-ili-png-dlya-logotipa/) Antes de exportar certifique-se de que o texto está delineado, camadas ocultas apagadas, a marca agrupada.
- **PNG** — exportar a 1x, 2x e 4x com fundo transparente para plataformas que rejeitam vectores; [quais tamanhos você precisa](../razmery-logotipa-dlya-sajta-i-socsetej/) para cada plataforma separadamente.

Execute o SVG exportado através de um otimizador – Figma é generoso com atributos redundantes; [como otimizar SVG](../kak-optimizirovat-svg/) é um guia separado.

## Erros de principiante comuns

1. **Arranhões em vez de preenchimentos.** Uma marca construída com um traço comporta-se imprevisivelmente na exportação e escala. Aplaina a versão final (`⌘E`), transformando traços em preenchimentos.
2. **Demasiado detalhe.** O 16×16 frame apara o excesso melhor do que qualquer mentor.
3. **Texto não-delineado.** Um SVG com o tipo vivo quebra no computador de outra pessoa.
4. **Um arquivo em vez de um kit.** A saída deve ser várias versões: completa, compacta, monocromática — o conteúdo do kit está listado em nossa peça sobre [Tipos de logotipos](../vidy-logotipov/).
5. **Copiar as referências verbatim.** Ser inspirado pelo catálogo é bom e encorajado; replicar a marca de alguém [não está](../mozhno-li-ispolzovat-chuzhoy-logotip/).

## O que vem a seguir?

Com o logotipo feito: testá-lo em mídia real (avatar, cabeçalho do site, [ícone da aplicação](../ikonka-prilozheniya/)), montar uma mini diretriz com códigos de cor, e considerar [registo de marca](../kak-zaregistrirovat-logotip/) Se desenhar do zero não é a tua coisa, há o [Geração de IA](../logotip-nejrosetyu/) via com um polimento Figma depois, e um levantamento de todos os caminhos DIY em [como fazer um logotipo você mesmo](../kak-sdelat-logotip-samomu/).
