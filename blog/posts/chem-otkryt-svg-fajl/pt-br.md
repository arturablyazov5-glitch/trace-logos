---
title: Como abrir e editar um arquivo SVG em qualquer dispositivo
description: Como visualizar e editar arquivos SVG no Windows, no macOS e no celular com um navegador, o Figma ou o Inkscape.
tags: SVG, Ferramentas, Como-fazer
---
Você baixa um logotipo e, quando abre o arquivo, aparece um editor cheio de código. O sistema também pode perguntar qual aplicativo você quer usar. As duas situações são normais: **um SVG guarda uma imagem como texto**. O aplicativo certo depende de você querer visualizar o desenho ou editar o arquivo.

:::note TL;DR
**Apenas vê-o.** — arrastar o SVG para qualquer navegador: [Chrome](../../logos/search/chrome/), [Safari](../../logos/search/safari/), [Yandex Browser](../../logos/search/yandexbrowser/). **Editar** — [Figma](../../logos/design/figma/) (livre, in- browser), Inkscape (livre, offline) ou [Illustrator](../../logos/design/illustrator/). **Aberto como texto** — não uma quebra: um SVG é texto; o sistema acabou de ligar a extensão a um editor de texto.
:::

## Por que SVG abre "como código"

Vamos começar com essa parede de código, já que assusta mais as pessoas. Um SVG é um documento XML: dentro são `<svg>`, `<path>`, `<circle>` etiquetas com coordenadas de formato. Um navegador lê estas etiquetas e desenha uma imagem; um editor de texto mostra- as honestamente como texto — porque para isso, é o que elas são. Nem está errado; o sistema enviou o arquivo para o programa errado ao carregar duas vezes.

Daí a correção, sem "conversão" de qualquer: clique com o botão direito do mouse no arquivo → "Abrir com" → escolha um navegador → verifique "Sempre aberto com este aplicativo." O arquivo não muda por um único byte — apenas o programa que o sistema mostra em faz. E agora que está claro que nada está quebrado, vamos dividir as duas tarefas.

## Tarefa 1: basta ver

Se você só precisa ver o logotipo, o visualizador mais universal já está no seu dispositivo — o navegador.

Arraste o arquivo para um [Chrome](../../logos/search/chrome/), [Safari](../../logos/search/safari/), [Firefox](../../logos/search/firefox/) ou [Yandex Browser](../../logos/search/yandexbrowser/) janela — a imagem aparece instantaneamente, e a roda do rato aumenta- a sem perda de nitidez (todo o ponto do vector). Funciona da mesma forma em qualquer sistema, por isso o que se segue são apenas atalhos por plataforma mais rápidos do que arrastar.

- **[Windows](../../logos/tech/windows/) 10/11.** O Explorer nem sempre mostra miniaturas SVG — depende das extensões instaladas. Se não houver nenhuma, o navegador é mais seguro; ou instala uma extensão de miniaturas gratuita da Microsoft Store, e uma pasta de ícones fica visível sem abrir cada arquivo.
- **MacOS.** O mais fácil aqui: pressione espaço no arquivo em [Finder](../../logos/system/finder/) — O olhar rápido mostra o SVG fora da caixa. [Preview](../../logos/design/preview/) abre-o também, mas apenas para visualização: ao salvar transforma vetor em raster.
- **Telefone.** Tanto o iOS como o Android abrem SVG no navegador integrado — envie o arquivo para si mesmo em um mensageiro e toque nele. Não é necessário nenhum aplicativo separado.

Para um único arquivo, você nem precisa sair desta página — solte-o na caixa abaixo. Tudo é executado no seu navegador: o arquivo nunca é carregado, e você vê imediatamente suas dimensões, seu código fonte e o que estiver errado com ele.

:::widget svg-viewer
:::

:::widget ad-rtb-12
:::

O interruptor "Image / Code" é a parte mais reveladora: um pressiona o mesmo arquivo de um logo em marcação e volta. Essa é a natureza dupla que faz um SVG abrir como uma imagem em um momento e como uma parede de código no seguinte. E as notas sob a resposta de antevisão a pergunta inteira deste artigo é sobre: se o arquivo não abriu, ou olha para fora, eles dizem exatamente por quê.

A visualização cobre uma boa metade dos casos. Mas se o logotipo precisa de recoloração, corte ou correção de forma, o navegador não é suficiente — e aqui entra a segunda metade da natureza dupla do SVG.

## Tarefa dois: editá- lo

Como um SVG é também um texto que descreve formas, ele pode ser alterado. A ferramenta depende do quão profundo você vai.

### Figma – instalação gratuita e sem instalação

Para 90% das tarefas de logotipo [Figma](../../logos/design/figma/) é bastante: ele é executado no navegador e é gratuito para uso pessoal. Arraste o SVG para a tela — ele pousa como um vetor totalmente editável: recolore, remodele, exclua elementos, export back to SVG ou PNG. Um ponto de entrada sensível para quem precisa apenas corrigir o logotipo de outra pessoa sem habilidades de design.

### Inkscape — um editor offline gratuito

Quando você precisa de um editor de desktop sem internet, há Inkscape ([Windows](../../logos/tech/windows/), macOS, Linux) — um editor vetorial de código aberto. SVG é o seu formato nativo, com o suporte mais completo de todos: raster trace, trabalho de nó fino, substituição de cores em todo o arquivo. [Figma](../../logos/design/figma/)Mas na capacidade, rivaliza com pacotes pagos.

### Adobe Illustrator — o padrão profissional

Se já tiver [Illustrator](../../logos/design/illustrator/), instalar nada extra — abre e salva SVG. Uma nuance para lembrar: com uma simples "Salvar como," [Illustrator](../../logos/design/illustrator/) adiciona dados de serviço e incha o arquivo. Para a web, salve através de "Exportar como" com "Minificar" verificado — você receberá um SVG limpo e leve.

### Um editor de texto — sim, realmente

E como um SVG é literalmente texto, pequenas edições são mais rápidas no código, sem editor gráfico em tudo. Mude uma cor — encontre `fill="#FF0000"` e substituir o valor. Altere o tamanho — ajuste `width` e `height` (ou apagar ambos: então o layout do site controla o tamanho via CSS, enquanto `viewBox` O VS Code com um plugin de antevisão torna-o confortável: código à esquerda, uma actualização de imagem ao vivo à direita.

Então você não tem tudo isso na cabeça, aqui está o garfo inteiro em uma mesa, por tarefa:

| Tarefa | Ferramenta | Preço |
| --- | --- | --- |
| Ver | qualquer navegador | livre |
| Recolorar, ajustar | [Figma](../../logos/design/figma/) | livre |
| Edição offline grave | Imagem de Tinta | livre |
| Trabalho profissional | [Illustrator](../../logos/design/illustrator/) | subscrição |
| Edição de uma linha | editor de texto | livre |

Reparem no que falta na mesa — e isso não foi acidente.

:::warning O que NÃO abrir SVG com
- **Pintar e as "Fotos" por omissão** - ou não o abre ou rasteriza ao salvar, matando o vetor.
- **[Photoshop](../../logos/design/photoshop/)** — abre-o mas imediatamente transforma-o em raster: é um editor raster, vetor não sobrevive lá.
- **Palavra e PowerPoint** — pode inserir um SVG num documento, mas não editar o vector interior.
A lógica é uma: qualquer coisa que transforma formas em pixels em salvar destrói a propriedade principal do formato.
:::

:::widget ad-rtb-13
:::

## Questões comuns

A natureza dupla do SVG gera algumas perguntas recorrentes — vamos resolvê-las para que você não ache.

**Porquê um quadrado preto em vez de uma fotografia?** Provavelmente as formas não têm nenhum conjunto de preenchimento e o renderizador usado preto por padrão, ou o arquivo usa variáveis CSS apenas o site de origem entende. Abra- o em [Figma](../../logos/design/figma/) — mostra a estrutura da camada e as cores reais.

**A SVG está segura?** De uma fonte confiável — sim. Mas tecnicamente um SVG pode conter scripts, então o SVG de outra pessoa de um lugar aleatório não deve ser incluído em seu site — mais no artigo sobre [incorporar SVG em um site](../kak-vstavit-svg-na-sajt/).

**Como abrir SVG em Word ou PowerPoint?** Modern Office insere SVG diretamente: Inserir → Fotos → escolha o arquivo; as operações básicas seguem (tamanho, rotação, mudança de cor). As versões pré-2016 não entendem SVG — converta para PNG para eles.

**Um SVG da Internet não abre nada.** Verifique se o próprio arquivo transferido: uma página HTML salva frequentemente no seu lugar ("Salvar o link como" às vezes salva a página). Abra- o num editor de texto: se começar com `<!DOCTYPE html>`, é uma página — procure o direto `.svg` link.

## É seguro abrir o SVG de outra pessoa

Uma pergunta vem antes da escolha do programa: é seguro abrir um arquivo que alguém lhe enviou. A natureza dupla do formato funciona contra o usuário aqui, porque um arquivo de texto pode carregar código executável. SVG permite `<script>` etiquetas e manipuladores de eventos dentro, e um navegador irá executá-los.

Na prática, o risco divide-se em dois. Abrir o arquivo localmente arrastando-o para um navegador é quase inofensivo: o script é executado no contexto de uma página em branco sem nada para roubar. O cenário perigoso é diferente — inserindo o SVG de outra pessoa no seu próprio site, onde o código ganha acesso à página e aos dados dos seus visitantes. `<img>` tag, que bloqueia scripts dentro, ou executa através do SVGO primeiro, que remove nós de script. Mais sobre métodos de incorporação em [o artigo sobre SVG em sites](../kak-vstavit-svg-na-sajt/).

## De onde vêm os SVGs "quebrados"

Vale a pena saber separadamente porque um arquivo exteriormente correto se comporta de repente mal - ele economiza horas de diagnóstico. Cada causa se resume ao "texto descreve a imagem" link sendo quebrado em algum lugar:

- **As cores foram movidas para as classes CSS.** Alguns editores escrevem cores em um `<style>` bloco com classes. O arquivo é válido, mas alguns programas (e o Office antigo) ignoram os estilos — a imagem fica preta. Corrigir: salvar novamente [Figma](../../logos/design/figma/), que move estilos em atributos de forma.
- **Texto ao vivo em vez de curvas.** Se a `<text>` A tag fica no SVG e a fonte necessária não está na máquina, a legenda muda ou renderiza numa fonte errada. Um logotipo devidamente preparado armazena o texto convertido para curvas.
- **Ligações externas.** SVG pode referenciar imagens e fontes por URL — mover o arquivo ou perder a internet faz essas peças desaparecer.
- **Um cortado `viewBox`.** Após edições manuais, as formas podem acabar fora da área visível — o arquivo parece vazio embora os dados estejam lá. [Figma](../../logos/design/figma/) mostra todo o conteúdo, incluindo o que está fora de contexto.

## A linha de fundo

Toda a aparente agitação do SVG é o lado oposto de sua conveniência: é uma imagem e texto de uma vez, então você vê-lo com o que tira de tags (um navegador) e editá-lo com o que entende vetor ([Figma](../../logos/design/figma/), Inkscape, [Illustrator](../../logos/design/illustrator/)). E "aberto como texto" é simplesmente a natureza do formato. Ao contrário da maioria dos gráficos, trabalhar com SVG requer comprar nenhum programa em tudo.

E a razão mais comum para abrir um SVG — apenas para mudar a cor de um logotipo — é manuseada sem nenhum editor: em nosso [catálogo de logotipos](../../logos/) o editor de cores é construído diretamente na página de cada marca.
