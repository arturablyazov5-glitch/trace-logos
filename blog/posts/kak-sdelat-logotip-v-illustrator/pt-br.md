---
title: Como fazer um logotipo no Adobe Illustrator — passo a passo
description: Desenhando um logotipo no Adobe Illustrator: configuração de documentos, formas e Pathfinder, grades e guias, delineando texto, exportando SVG, PDF e PNG
tags: Como- Como, Ferramentas, Desenho
---
Adobe [Illustrator](../../logos/design/illustrator/) é o padrão profissional de design de logotipo: praticamente todas as marcas em nosso [catálogo](../../logos/) passou por ele ou seus pares. Para um iniciante, o programa parece aterrorizante — centenas de ferramentas, das quais um logotipo precisa talvez de dez. Aqui está toda a rota: de um novo documento para um kit de arquivos, tanto a loja de impressão quanto o desenvolvedor aceitarão.

:::note TL;DR
A rota: um documento RGB para tela (a versão CMYK vem mais tarde) → a marca é **montados a partir de formas e Pathfinder**, não desenhado com a caneta → grades e guias para alinhamento → tipo → **Criar Contornos** antes de exportar → Exportar para SVG/PNG, Salvar Como para PDF. Sem Ilustrador? O mesmo processo funciona no Inkscape livre e em [Figma](../kak-narisovat-logotip-v-figma/).
:::

## Como Illustrator difere da Figma para este trabalho

Ambos são editores de vetores, e uma marca simples pode ser construída em ambos — veja [nosso guia de Figma](../kak-narisovat-logotip-v-figma/). Illustrator ganha onde precisão e matéria de impressão: CMYK completo e Pantone (e [Aqui está porque isso importa.](../logotip-dlya-pechati/)), booleanos Pathfinder de grãos finos, ferramentas para curvas complexas (Width Tool, por-corner arredondamento), exportação EPS para fornecedores conservadores que precisam [o formato certo para o trabalho certo](../vektornye-formaty-eps-ai-pdf-svg/). O preço — a subscrição e a curva de aprendizagem.

## Passo 1. O documento

Criar um **1000×1000 px RGB** documento — modo de tela é mais conveniente para o design; a versão CMYK impressão é uma conversão no final. Adicione mais duas placas de arte imediatamente: 48×48 e 16×16 — controles para testar a marca no ícone e [favicon](../kak-sdelat-favicon/) tamanho. Ligar guias inteligentes (`⌘U`) — sem eles o alinhamento é tortura.

## Passo 2. A marca: formas + Pathfinder

A regra universal aplica-se: logotipos limpos são **montados a partir de formas simples**, não desenhados à mão livre. As ferramentas:

1. **Formas**: Elipse (`L`), Rectângulo (`M`), Polygon. Mantenha Shift para proporções reais.
2. **Separador de caminhos** (Janela → Pathfinder) — o coração do processo: Unir formas, Menos Frente subtrai o topo, Intersect mantém a sobreposição. Um crescente = círculo menos círculo; uma folha = a interseção de dois círculos.
3. **Arredondamento**: arraste os widgets dos Cantos ao Vivo — o raio de cada canto se ajusta separadamente, o que muitos editores não podem fazer.
4. **A caneta** (`P`) — apenas para formas formas que as formas não podem produzir. Regra: pontos de âncora mínimos; cada ponto extra é potencial oscilar.
5. **Guias de formas**: construir uma grade de círculos (como no [Marcar ChatGPT](../istoriya-logotipa-chatgpt/) ou [Maçã](../istoriya-logotipa-apple/) Apple), selecione e converta para guias (`⌘5`) — os arcos são trued contra eles.

:::tip Compensação óptica
Illustrator é matematicamente perfeito — mas o olho não é: um círculo ao lado de um quadrado de mesma altura parece menor; uma linha horizontal de peso igual parece mais grossa do que uma vertical. Profissionais corrigem estes por olho em cima da geometria — é isso que separa uma marca viva de uma máquina — um bom estudo de caso é [os arcos no logótipo do Spotify](../istoriya-logotipa-spotify/).
:::

## Passo 3. O marcador de palavras

Define o nome com a ferramenta Tipo (`T`). A escolha do rosto é a sua própria disciplina com armadilhas legais: a fonte deve ser licenciada para uso comercial — [o guia de fonte completo](../shrift-dlya-logotipa/) Ajustar o seguimento e o kerning à mão (`Alt+arrows` entre letras): o ajuste padrão quase sempre precisa de correções em alguns pontos.

**Antes da exportação — Tipo → Criar Contornos (`⇧⌘O`):** o texto torna-se curvas e pára dependendo das fontes instaladas. Mantenha uma cópia com texto ao vivo — não há como voltar das curvas.

## Passo 4. Cor e versões

Atribuir cores e salvá-las como Swatches globais (a caixa de seleção Global) — mudando um tom, então, atualiza cada objeto de uma vez. [como construir uma paleta de cores da marca](../kak-podobrat-cvetovuyu-palitru-brenda/). Produzir imediatamente o kit obrigatório - [Aqui está porque parece que está](../vidy-logotipov/): versão de cor, preto, branco (verifique em um quadro escuro), a marca compacta sem texto.

## Passo 5. Verificações

- Copie a marca para os painéis de controle 48 e 16 px: a silhueta deve sobreviver.
- Ver → **Antevisão do Pixel**: é assim que telas verão a marca — linhas de cabelo que se espalham em pixels mostram instantaneamente.
- Converta uma cópia para escala de cinza (Edit → Editar Cores → Converta para escala de cinza): a composição deve funcionar sem cor.
- Objeto → Caminho → **Limpar**: remove pontos perdidos e objetos de lixo que mais tarde inchariam o SVG.

## Passo 6. Exportação: três portas

| Destino | Como | Configuração |
| --- | --- | --- |
| Web, desenvolvedores | Arquivo → Exportar → Exportar como → **SVG** | Estilhaço: Atributos de Apresentação; Decimal: 3; texto já delineado |
| Impressão | Arquivo → Salvar como → **PDF** | converter cores para CMYK ([detalhes](../logotip-dlya-pechati/)) |
| Social, documentos | Exportar como → **PNG** | 1x/2x/4x, controlo transparente ([Por que a transparência](../logotip-s-prozrachnym-fonom/)) |

Execute o SVG exportado através de um otimizador — Illustrator escreve metadados redundantes, e nós cobrimos [como limpar um SVG como esse](../kak-optimizirovat-svg/). Arquive o arquivo de IA trabalhando com texto ao vivo — essa é sua fonte mestre, e vale a pena saber [o que deve estar no kit](../kak-zakazat-logotip-u-dizajnera/) Um designer entrega.

## Erros de principiante do Illustrator Comum

1. **Os derrames não estão descritos.** Objeto → Caminho → Esboço de curso antes de finalizar: traços escalar diferentemente do preenchimento.
2. **Olhos a olhar sem rede.** Os desalinhamentos de meio pixel são invisíveis em um modelo e vislumbre na sinalização.
3. **Transparência e efeitos em SVG.** Sombras, efeitos raster e modos de mistura quebra SVG — a marca deve ser preenchimentos puros.
4. **Um quadro para todas as versões.** Cada versão recebe seu próprio quadro de arte: exportação em lote, nada se perde.
5. **Um documento CMYK para uma marca de tela.** As cores ficam sem graça na fase de desenho. A ordem é o inverso: RGB para o design, CMYK por conversão para impressão.

Próximo: execute a marca através da [lista de verificação de erros](../oshibki-v-dizajne-logotipa/), montar o [paleta](../kak-podobrat-cvetovuyu-palitru-brenda/) e uma mini diretriz — explicamos [o que um livro de marca realmente é](../chto-takoe-brendbuk/) Alternativas livres para tudo o que está acima — Inkscape e [Figma](../kak-narisovat-logotip-v-figma/); a rota generativa — [um logótipo da IA](../logotip-nejrosetyu/) polido no mesmo Illustrator.
