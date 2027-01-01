---
title: Como publicar uma pesquisa que outras pessoas possam citar
description: O branco ocupa, em média, 38% de quê? Delimitamos a amostra de logos, explicamos o cálculo e mostramos os dados para que o leitor confira o resultado.
tags: Pesquisa, Dados, Metodologia
---
“Em média, 38% da área de um logotipo é branca.” Eu cortaria esse título da minha própria pesquisa. A conta está certa. O problema é que nossos dados não permitem tirar essa conclusão sobre os logotipos em geral.

Escolhemos 20 arquivos SVG, aplicamos um fundo branco e renderizamos cada um num quadrado de 256 pixels de lado. Em oito das imagens, mais da metade dos pixels era de um branco puro. A proporção média de pixels brancos nos 20 arquivos foi de 37,96%. A mediana ficou bem abaixo disso, em 17,61%. Cada um desses resultados pode ser útil para quem vai citar a pesquisa.

Vamos acompanhar uma dúvida que surgiu na equipe de design até chegar a uma planilha aberta ao público. Vamos procurar falhas no método, mudar uma das condições e ver quais conclusões se sustentam. Para repetir o teste, baixe o [CSV com as contagens originais](/assets/blog/issledovanie-dlya-citirovaniya/pixels.csv). São 20 linhas e só uma coluna exige familiaridade com os nomes dos arquivos. Para conferir o resto, basta uma calculadora comum.

## Por que contar pixels brancos?

Imagine uma galeria de exemplos de aplicativos. Cada exemplo tem uma telha branca quadrada com uma marca nele. Alguns azulejos se assemelham a botões coloridos. Outros quase desaparecem contra a página branca. Um designer propõe uma linha fina em torno de cada azulejo. Um desenvolvedor pergunta quantas vezes esse problema realmente ocorre.

Poderíamos abordar a questão de várias maneiras. Verifique se um fundo branco toca cada borda. Meça o contraste entre as áreas mais leves e a página. Peça a um grupo de pessoas para organizar as marcas por tamanho percebido. Começamos com uma pergunta menor. Em quantos azulejos acabados pelo menos metade da área corresponde ao fundo da página em cores?

Isso nos diz imediatamente o que medir. Uma abertura branca em uma carta também entra na contagem. Se houver uma sombra cinza pouco visível perto da borda, esses pixels não correspondem exatamente. Ambos os detalhes podem ser importantes para o designer, então vamos deixar a decisão sobre a fronteira aberta por enquanto.

![Vinte quadrados com a porcentagem de pixels de branco puro em cada um. Apple, Nike, Figma e Notion estão entre os oito com mais da metade da área em branco.](/assets/blog/issledovanie-dlya-citirovaniya/tiles.webp "As renderizações foram reduzidas para comparação. Os números abaixo deles vêm das versões 256 por 256 antes de montarmos esta ilustração.")

## Como delimitar a amostra

Procuramos deliberadamente construções diferentes. Pegamos vários aplicativos com fundos coloridos, várias silhuetas pretas em campos claros e marcas feitas de peças coloridas separadas. Adicionamos serviços com cartas reconhecíveis. É um conjunto conveniente para encontrar casos extremos. O resultado depende de quantos exemplos de cada tipo foram para a pasta.

Olha para [Spotify](../../logos/media/spotify/) e [Apple](../../logos/tech/apple/). Em um arquivo, um campo colorido ocupa a maior parte do quadrado. No outro espaço branco, uma silhueta é cercada. Colete vinte exemplos de apenas um desses tipos e você obteria uma média muito diferente. Dar apenas o tamanho da amostra sem explicar a seleção deixaria os leitores com a falsa impressão de uma amostra aleatória.

:::widget icon-row
media/spotify
tech/apple
design/figma
market/avito
:::

Mantivemos o nome de cada arquivo do catálogo. Extraia a lista da primeira coluna. Inclui [Figma](../../logos/design/figma/) e [Avito](../../logos/market/avito/). Para um teste próprio, substitua quatro entradas com quatro novos arquivos da [coleção de ferramentas de design](../../collections/design-tools/). Anote por que você escolheu esses quatro antes de fazer a aritmética. Então calcule a medida novamente. Isso se torna sua extensão da pesquisa com uma amostra diferente.

Uma marca muitas vezes tem várias versões. Um nome completo, um emblema compacto e uma aplicação de cor única podem diferir muito na área. Nós usamos os arquivos primários nomeados no CSV. Uma rota para a versão certa e a data da cópia são mais importantes aqui do que uma longa descrição promocional da empresa. Coletamos os dados em uma cópia local do catálogo em 26 de dezembro de 2026. Se a fonte mudou, compare o desenho em si primeiro. O número antigo pertence ao arquivo antigo.

## Quatro condições para repetir o teste

Comece com o [Figma](../../logos/design/figma/) fonte. O nome na tabela é `figma.svg`. Abrimos com Sharp 0.34.5 a uma densidade de entrada de 300. Definimos um quadrado de 256 por 256 de saída, usamos o ajuste `contain` e especificamos um fundo branco. Este ajuste preserva proporções e acomoda o espaço restante em um quadrado. Colocamos áreas transparentes sobre o branco. Convertemos o resultado para sRGB e lemos os três canais de cada pixel.

Para a primeira contagem, um pixel branco precisa de três valores de canal de 255. No segundo, cada canal deve ter pelo menos 245. Um pixel com valores 255, 255 e 244 fica aquém em um canal. Não faz nenhuma contagem. Verificar apenas a média dos três canais teria admitido como quase branca. Um método que diz apenas "cores claras" deixa muito espaço para interpretação.

Aqui está um pequeno cálculo para um arquivo. Salve-o em um projeto com Sharp instalado e coloque o SVG relevante ao lado dele. Se o seu processo já tiver convertido o arquivo para PNG, comece comparando as dimensões e a cor de fundo. Caso contrário, você pode gastar tempo tentando descobrir onde as margens extras entraram.

```js
const sharp = require('sharp')
async function count(file) {
  const png = await sharp(file, {density: 300})
    .resize(256, 256, {fit: 'contain', background: 'white'})
    .flatten({background: 'white'})
    .removeAlpha().toColourspace('srgb').png().toBuffer()
  const rgb = await sharp(png).raw().toBuffer()
  let exact = 0, near = 0
  for (let i = 0; i < rgb.length; i += 3) {
    const low = Math.min(rgb[i], rgb[i+1], rgb[i+2])
    if (low === 255) exact++
    if (low >= 245) near++
  }
  return {file, exact, near, total: rgb.length / 3}
}
count('figma.svg').then(console.log)
```

Cada arquivo nos deu 65.536 pixels. Em `figma.svg` exatamente 50.909 eram brancos puros. Divida esse número por 65.536 e multiplique por cem. O resultado é de cerca de 77,68%. Quanto mais permissiva a condição elevou a contagem para 51.509. Um detalhe útil para qualquer pessoa que esteja preparando um gráfico é que ambas as colunas incluem pixels brancos puros. A adição das colunas contaria esses pixels duas vezes.

Se receber dois formatos, veja [o que muda ao passar de SVG para PNG](../svg-ili-png-dlya-logotipa/). A miniatura pode ter passado por uma suavização das bordas antes da primeira medição.

## O que a média e a mediana dizem sobre a metade da área

Ordene a planilha por `exact_white`. As menores entradas pertencem ao `tiktok.svg` e `puma.svg`. O primeiro tem 4.846 pixels e o segundo 4.919. Na outra extremidade fica `nike.svg` com 54.124. Há uma diferença considerável entre eles. Para responder à nossa pergunta de azulejos, só precisamos das linhas com um valor acima de 32.768.

São oito em vinte. Se um arquivo tivesse exatamente meio pixel branco, teríamos que explicar separadamente. No início, perguntamos sobre "pelo menos metade". Em um resultado curto, relatamos "mais da metade". Verifique a coluna. Não há laços exatos aqui. Em outra amostra, uma palavra pode mudar a resposta.

| Pergunta editorial | Cálculo | Resultado |
| --- | --- | --- |
| Quantos ícones passaram da metade? | Linhas acima do limite | 8 de 20 |
| Qual é a porcentagem de pixels brancos no total? | Total de pixels brancos dividido por 1.310.720 | 37,96% |
| Onde fica o centro da lista ordenada? | Média das posições 10 e 11 | 17,61% |

O meio tem uma propriedade conveniente aqui. Todas as células têm área igual. Você pode calcular cada uma das vinte porcentagens primeiro e, em seguida, tomar a sua média, ou dividir o total de pixels brancos por área total imediatamente. Você terá a mesma resposta. Misture arquivos com lados de 32 e 1.024 pixels na pasta e o arquivo grande ganha muito mais peso na área combinada. Há pouca razão para dar essa vantagem em uma pergunta sobre telhas iguais.

A mediana é fácil de verificar à mão. O décimo lugar pertence ao `duolingo.svg` com 10.114 pixels e o décimo primeiro ao `youtube.svg` com 12.968. A média desses dois números é de 11.541. Dividir pela área. A diferença da média global surgiu porque oito arquivos com extensos campos brancos aumentaram substancialmente o total. No meio da lista ordenada ainda temos fotos com relativamente pouco branco.

## Como pôr o resultado à prova

"Você contou apenas branco puro. Arestas e áreas lisas perto de contornos de luz terão pixels quase idênticos." Isso é uma objeção justa. Mude para a coluna `near_white`. A média sobe para 38,69% e a mediana para 17,71. Oito arquivos ainda cruzam a marca do meio. Para a pergunta original sobre a contagem de azulejos, a resposta manteve até esta mudança particular de limiar.

Aqui está uma objeção mais forte. Pegue um quadrado escuro sólido e corte um grande buraco branco no meio. Agora coloque um pequeno quadrado escuro no centro de um campo branco. Ajuste seus tamanhos até que as quantidades de fósforo branco. Em uma página branca as bordas do primeiro azulejo se destacarão perfeitamente e as do segundo desaparecerão. Poderíamos medir a área até o último pixel e ainda dar o conselho errado sobre uma fronteira.

Para o próximo experimento, eu contaria fósforos separadamente ao longo do perímetro externo. Um quadrado com um lado de 256 tem 1.020 pixels distintos se você contar cada canto uma vez. Então eu tentaria uma tira de vários pixels de largura. Isso responde a outra pergunta e merece sua própria coluna. A maneira exata que você escolhe margens internas de um SVG também pode afetar o resultado.

## Vamos tirar da tabela o logotipo com mais branco

O revisor pode suspeitar que uma imagem impressionante foi deliberadamente escolhida para levar toda a conclusão. É fácil de testar em nossa exportação. Pegue a linha com os pixels mais brancos, remova-a temporariamente e veja se a declaração antiga ainda tem uma base.

Retire `nike.svg`. Sete de dezenove imagens passam do limite, cerca de 36,8%. Que área o branco ocupa? A coluna `exact_white` soma 443.368 pixels em 1.245.184, ou 35,61%.

Devolva o arquivo e retire `tiktok.svg` da outra ponta. Passam oito de dezenove, cerca de 42,1%. Agora são 492.646 pixels brancos em 1.245.184, ou 39,56%. Nesse segundo teste, “mais de quarenta por cento” vale para a quantidade de imagens e falha para a área. Uma palavra decide se o título passa na checagem.

Como você pode usar esse intervalo? Suponha que a equipe tivesse concordado em criar um modo de exibição especial se pelo menos quatro telhas em dez acabassem brancas. Com a amostra completa, a condição mantém exatamente no limite. Mude uma única entrada e a decisão pode mudar. Primeiro eu pediria a lista de azulejos reais na tela planejada. Se você sabe quais quatro marcas aparecerão na primeira linha, verifique essas quatro diretamente e pule as suposições sobre a média.

Mantenha os dois ensaios separados da mesa principal. Não contém novas observações. Nós simplesmente mostramos como a resposta depende do conteúdo de uma pequena coleção. Não há motivos para apresentar esses dois limites como uma estimativa estatística para todo o catálogo. Eles ajudam um editor a ver por que o título precisa manter as palavras em torno de vinte arquivos selecionados.

Este exercício tem outro benefício prático. Quando você mede novamente em um mês, adicionar um novo logotipo e substituir o arquivo de origem de uma marca existente fornece explicações diferentes para uma figura alterada. Mantenha a lista de arquivos para cada exportação e uma data de verificação separada. Você poderá separar ambas as causas e relatar a contribuição de cada uma.

## O que oferecer a quem vai citar uma única frase

Para este artigo poderíamos dizer, "Em um Logotipos Trace verificação de vinte SVGs primárias deliberadamente selecionados, oito imagens continham mais de metade puro pixels brancos depois de se encaixar em quadrados brancos de 256 por 256." Se o espaço permitir, inclua a data do conjunto de dados e um link para o CSV. Se um editor cortar as palavras sobre o fundo, a frase não contém mais informações suficientes para verificar o resultado.

Nosso estudo de proporções de logotipo unidades diferentes usadas. A questão era se uma palavra em particular se encaixaria em seu espaço alocado. É tentador levar essas descobertas para a cor do espaço vazio. Uma marca tipográfica larga deixará faixas acima e abaixo. Sem o arquivo em si, porém, não sabemos a cor de seu fundo. A nova pergunta nos obrigava a abrir as fontes novamente.

Antes de publicar, dê a planilha a alguém que não participou do cálculo. Peça-lhes para encontrar a oitava linha acima do limiar, nomear os dois arquivos do meio e explicar o que acontece com um pixel transparente. Se eles podem fazer todos os três, os leitores têm mais do que uma manchete pronta. Eles podem verificar a conclusão, levantar uma objeção precisa e calcular um resultado próprio.