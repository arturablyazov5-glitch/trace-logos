---
title: Como otimizar SVG — Corte o tamanho do arquivo 2-10× com perda de qualidade zero
description: Por que SVGs exportados pesam mais do que deveriam — editor de lixo, pontos em excesso, raster incorporado. SVGO, SVGOMG e técnicas de otimização manual.
tags: SVG, Otimização, Sítios Web
---
SVG conta como um formato leve e permanece um até a exportação. Abra um arquivo exportado de [Illustrator](../../logos/design/illustrator/) ou [Figma](../../logos/design/figma/) em um editor de texto: lá você encontrará metadados do editor, comentários de cartões de negócios, coordenadas com oito casas decimais e estilos duplicados em cada uma das quarenta formas. Nenhuma dessas linhas afeta a imagem, mas todas elas viajam para o usuário. Uma exportação típica comprime 2-10×, e nem um único pixel muda na tela. Vamos olhar para onde o peso extra vem e como removê-lo de modo que ele aconteça por si mesmo.

:::note TL;DR
Executar o arquivo através **SVGO** (ou a sua versão web **SVGOMG**) — que cobre 90% do trabalho automaticamente: ele tira metadados, coordenadas redondas, colapsa grupos. Os 10% restantes são manuais: verifique se há raster incorporado, formas invisíveis e texto que não foi convertido para curvas. E para manter o passo de ser esquecido, afiá-lo na construção do projeto.
:::

## De onde vem o peso extra

SVG é um formato de texto, e os editores escrevem nele o que lhes convém; o navegador não tem uso para essas linhas. O lixo acumula-se de cinco maneiras típicas:

- **Metadados do editor:** a `<metadata>` bloco, um "Gerador: Adobe [Illustrator](../../logos/design/illustrator/)" comentário, privado `sodipodi:` e `inkscape:` atributos. O navegador não tem uso para nada disso.
- **Precisão excessiva:** a coordenada `12.000000381469727` em vez de `12`. Zero diferença visível, peso tangível uma vez que há milhares de pontos.
- **Grupos e defs vazios:** sobras de camadas, gradientes não utilizados, embalagens sem conteúdo.
- **Estilos duplicados:** `fill="#21A038"` em cada uma das 40 formas em vez de uma declaração sobre o grupo.
- **Objetos ocultos:** formas com `display:none` ou fora da viewBox — traços do processo de desenho que o fez para a exportação.

Observe que todos os cinco são mecânicos: podem ser encontrados e removidos por sinais formais, sem entender a imagem. É por isso que a automação faz a maior parte do trabalho.

## Automação: SVGO e SVGOMG

**SVGOMG** é uma interface Web: arraste o arquivo para dentro, mova as teclas, baixe o resultado; o peso antes e depois mostra imediatamente. Para tarefas únicas, é ideal.

**SVGO** é um utilitário de linha de comando para fluxos de arquivos e compila:

```
npx svgo logo.svg              # optimize a file
npx svgo -f ./icons -o ./dist  # a whole folder
```

Os padrões são seguros e não devem ser alterados sem causa. Duas opções requerem cuidados:

- **Precisão (redondo).** 2–3 dígitos são seguros; um valor de 1 visivelmente distorce detalhes finos e curvas lisas.
- **Remover caixa de visualização.** Deixe-o desligado: sem um viewBox o arquivo para de escalar via CSS. Essa é a causa clássica de "Eu incorporei o SVG e ele não vai redimensionar".

:::warning Verifique o resultado com os olhos
Abra o arquivo otimizado ao lado do original e compare detalhes e gradientes finos. Configurações agressivas ocasionalmente quebram arquivos complexos: máscaras, filtros, preenchimentos de padrões. Se algo quebra, dê um passo atrás na precisão.
:::

## O que a automação não pode fazer

SVGO trabalha na forma do registro, mas não entende o conteúdo. Assim, quatro casos permanecem que precisam de um humano, e o primeiro explica mais "por que meu SVG pesa 800 KB" histórias.

### Encontrem a raster lá dentro.

A causa mais comum de enorme peso: uma base64 imagem raster fica dentro do vetor (`<image href="data:image/png…`). A extensão é vetor, o conteúdo é raster, com cada limitação de pixel. `<image>` tag: se estiver lá, o arquivo tem que ser retraído como um vetor honesto, e nenhuma otimização ajudará.

A verificação leva segundos: abra o arquivo em um editor de texto e procure pela string `data:image`. Encontrei-o, e há um raster dentro carregando quase todo o peso. O mesmo sinal aparece indiretamente no tamanho: um SVG de 800 KB de uma imagem simples fisicamente não pode consistir de coordenadas sozinho, apenas uma imagem codificada por base64 ocupa tanto.

### Resolver a questão do texto

A `<text>` A marca renderiza na fonte do visualizador: nenhuma fonte, e a legenda salta para outra e muda. Para os logotipos, o texto é convertido em curvas (Outline ou Flatten no editor). Isto tem um preço: cada curva de letras leva dezenas de pontos, e as legendas longas inflam o arquivo. Por isso, a regra: logos e ícones vão para curvas, diagramas com dezenas de etiquetas mantêm `<text>` com fontes do sistema.

### Simplificar os caminhos

In [Figma](../../logos/design/figma/): selecione a forma → Planeje, e depois apague os pontos excedentes. Na Inkscape: Caminho → Simplifique (Ctrl+L) reduz a contagem de nós com agressividade ajustável. A técnica ajuda especialmente após raster auto-tracing, que adora colocar um ponto em cada pixel.

### Mesclar preenchimentos idênticos

Quarenta formas em uma cor? Agrupar- as e definir `fill` uma vez no grupo. Recolorar também fica mais simples — o tipo [editor de cores do logotipo](../kak-izmenit-cvet-logotipa/) Depende.

O mesmo movimento corrige a situação do espelho, onde uma cor é escrita de três maneiras ao mesmo arquivo: `fill="#FF0000"`, `fill="red"` e `style="fill:rgb(255,0,0)"`. O navegador desenha formas idênticas, uma pesquisa de código encontra uma grafia em três, e recolorar por substituição de string funciona a meio caminho. Após a normalização a cor tem uma única grafia em todo o arquivo.

## O que isto dá em kilobytes

| Arquivo | Antes | Após SVGO | Polimento manual |
| --- | --- | --- | --- |
| Ícone de [Figma](../../logos/design/figma/) | 4 KB | 1.5 KB | 1 KB |
| Logotipo de [Illustrator](../../logos/design/illustrator/) | 25 KB | 8 KB | 5 KB |
| Auto- trace PNG | 300 KB | 150 KB | redesenhar → 10 KB |

Kilobytes parecem trivias até que existam trinta ícones em uma página: lá o espaço entre "instante" e "carregamento visível" torna-se tangível, especialmente no celular. E o SVG em linha vai direto para o HTML, então seu peso é adicionado ao peso de cada página.

## Autópsia de arquivo: o que é exactamente eliminado

Para tornar os números da tabela concretos, aqui está uma linha de exportação de ícones típica por linha:

```
<?xml version="1.0" encoding="UTF-8"?>            ← not needed for the web
<!-- Generator: Adobe Illustrator 27.0 -->        ← business-card comment
<svg xmlns:xlink="..." xml:space="preserve"        ← unused attributes
     width="24.000000px" height="24.000000px">     ← surplus zeros
  <g id="Layer_1_copy_2">                          ← layer name from the editor
    <path fill="#FF0000" d="M12.000000,2.000000    ← 6 decimal places
      C12.000000,2.000000 11.999999,2.000001..."/>  ← micro-movements of the curve
  </g>
</svg>
```

Após SVGO a essência permanece:

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
  <path fill="red" d="M12 2C12 2 12 2..."/>
</svg>
```

Cada linha de lixo é inofensiva por si só. Mas existem centenas em cada arquivo e dezenas de arquivos — é assim que 4 KB se tornam 1 KB sem nenhuma mudança visível.

## Como verificar que realmente melhorou

O tamanho do arquivo no seu gerenciador é uma medida grosseira: ele não diz nada sobre o que aconteceu com a imagem ou quanto trabalho o navegador ainda tem. Três verificações fecham a pergunta.

A primeira é uma comparação visual com um zoom de 400%, onde arredondamentos a um único decimal comem visivelmente arredondamentos e juntas curvas. A segunda é a contagem de nós: abra o arquivo otimizado em [Figma](../../logos/design/figma/) e veja o número de pontos no contorno. Depois de fazer o auto- rastreamento, podem existir vários milhares deles numa marca simples, e depois um desenho ajuda enquanto as configurações do SVGO não mudam nada. O terceiro é a página Rede no DevTools, onde a coluna Tamanho mostra tanto o tamanho original do arquivo como o que passou pelo fio.

Ícones em linha merecem um olhar separado. `<path>` dentro do HTML torna-se um nó DOM, então um conjunto de trinta ícones complexos pesa tanto carga e renderização.

## Gzip e Brotli: o multiplicador final

Como o SVG permanece texto, ele comprime lindamente na hora. Um servidor configurado corretamente serve arquivos com Brotli ou Gzip — que é outro 60-80% fora do tamanho transferido em cima de toda a otimização acima. Você pode verificar em DevTools → Rede → a coluna Tamanho: se transferido é muito menor do que o tamanho, a compressão está funcionando.

A ordem importa: a compressão funciona em cima da otimização. Um arquivo executado através do SVGO pesa menos depois de Brotli do que um não otimizado após o mesmo Brotli, porque metadados repetidos comprime bem, mas nunca até zero.

## Como fazer a otimização acontecer por si só

Tudo acima funciona para um arquivo único. Em um projeto com dezenas de ícones, uma execução manual será eventualmente esquecida, então o passo será conectado ao processo:

- **Uma configuração no repositório.** An `svgo.config.js` o arquivo corrige as configurações para toda a equipe — por exemplo, remova o ViewBox e a precisão 3:

```
module.exports = {
  plugins: [
    { name: 'preset-default',
      params: { overrides: { removeViewBox: false } } },
  ],
};
```

- **Um gancho ou passo CI:** executando svgo sobre arquivos alterados no pré-compromisso — então um SVG fisicamente não otimizado não pode entrar no repositório.
- **Colhedores:** Vite e Webpack têm plugins que otimizam SVG em tempo real na importação; em projetos de React SVGR combina otimização com transformar ícones em componentes.
- **[Figma](../../logos/design/figma/) 'plugins'** (Compressor SVGO e similar) otimizar diretamente na exportação — útil para designers entregando arquivos para desenvolvedores.

Um princípio: a otimização tem que acontecer automaticamente. "Lembrar de executar SVGOMG" para de trabalhar para cada equipe ao longo do tempo.

## Quando a otimização não é necessária

A automação não compensa em todo o lado, e três casos honestamente não são abrangidos pela regra:

- **Um único logotipo em uma landing page estática** — uma diferença de 3 KB não moverá nenhuma métrica mensurável.
- **SVG para impressão ou para entrega a um designer** — aí a estrutura da camada importa, e a otimização agressiva colapsa-a. Otimize uma cópia para a web, mantenha a fonte como está.
- **Arquivos que ainda serão editados** — a optimização simplifica irreversivelmente a estrutura: desaparecimento dos nomes, grupos e guias das camadas.

Todas as três exceções reduzem a uma regra: um SVG otimizado é um artefato de produção, como o JS minimizado. A fonte vive separadamente.

## Em suma

O peso extra no SVG aparece mecanicamente, na exportação, por isso também é removido mecanicamente: o SVGO com padrões é um passo obrigatório para qualquer arquivo que se dirija para um site. Verifique manualmente quatro coisas: se o raster está lá dentro, o que fazer sobre o texto, se os caminhos são sobrecomplicados após o rastreio, se os preenchimentos são duplicados. E deixe a área de visualização em paz. Acima de tudo, mova a execução para o pré-commit ou o seu empacotador: um passo que você terá de recordar será esquecido.

Cada SVG em nosso [catálogo de logotipos](../../logos/) já está otimizado e normalizado: baixar ou copiar o código sem metadados, sem lixo e sem surpresas dentro.
