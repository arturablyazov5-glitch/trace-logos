---
title: O que é WebP, como abrir o arquivo e quando escolher PNG ou JPG
description: Abra arquivos WebP, salve em PNG e compare a compressão de fotos, capturas de tela e imagens transparentes. Veja como escolher as opções de exportação para um catálogo.
tags: Formatos, Web, Otimização
---
Baixou uma imagem da internet e o editor não abre o arquivo .webp? Para uma imagem estática, o jeito mais rápido costuma ser abrir em um editor compatível e exportar em PNG. Guarde o original até conferir a cópia, principalmente se a imagem tiver animação ou fundo transparente.

**WebP** armazena a imagem em pixels. O mesmo formato aceita uma foto comprimida com alguma perda de detalhes, uma captura sem perdas, um recorte com sombra suave ou uma animação curta. A extensão por si só diz muito pouco sobre qual daqueles você tem.

## Como abrir um WebP e salvar em PNG

Comece pelo navegador. As versões atuais de [Chrome](../../logos/search/chrome/), [Safari](../../logos/search/safari/), [Firefox](../../logos/search/firefox/), [Edge](../../logos/search/edge/) e [Opera](../../logos/search/opera/) exibem imagens WebP. Arraste o arquivo da pasta de downloads para uma aba vazia e observe se a imagem se move. Uma exportação PNG de rotina de uma animação pode dar-lhe apenas um quadro ainda.

Para um ainda, abra o arquivo em um editor que lê WebP. Escolha Exportar ou Salvar como, selecione PNG e mantenha as dimensões de pixel originais. Se o editor se oferecer para achatar a imagem em uma cor, deixe isso de fora quando precisar de transparência. Abra a cópia na aplicação que rejeitou o original.

Quando o editor não conseguir ler o WebP, experimente o [dwebp utilitário](https://developers.google.com/speed/webp/docs/dwebp). Uma vez instalado, abra um terminal na pasta que contém o arquivo e execute o `dwebp photo.webp -o photo.png`. A cópia aparecerá ao lado do original. Este comando é para imagens estáticas.

Alterar a extensão no nome do arquivo não fará a conversão. Renomear `photo.webp` para `photo.png` e os dados dentro ainda são WebP. Alguns programas inspecionam o conteúdo e conseguem abrir o arquivo renomeado. Outros dependem da extensão para escolher um decodificador e relatar um erro.

### Por que o arquivo cresceu se a imagem continua igual?

Imagine uma fotografia de produto em uma página de loja. Alguém já comprimiu antes da publicação. Um decodificador pode reconstruir a imagem que você viu no site. PNG pode preservar esses pixels decodificados, incluindo qualquer textura suavizada ou bordas ásperas deixadas pela primeira compressão. Armazenar esse resultado sem perdas pode ocupar consideravelmente mais espaço.

Para um grande cartaz, peça a fotografia original. Para uma pequena foto em um relatório, a conversão pode ser suficiente. Dê uma olhada nas bordas do objeto. Se você precisar de transparência, uma exportação JPG irá substituí-lo por um fundo sólido. Nosso [guia PNG ou JPG](../png-ili-jpg-chto-luchshe/) compara as duas opções.

## Qual modo do WebP testar no site

Como proprietário do site, você está abordando o problema do outro lado. Você tem a fonte e uma escolha de exportações. Comece com o detalhe que um visitante precisa ver. Você pode tolerar uma ligeira mudança no grão de uma mesa de madeira muito mais facilmente do que um ponto decimal ausente em uma captura de tela de um preço.

| Imagem | Primeiro exportação para tentar | Onde procurar |
| --- | --- | --- |
| Fotografia interior | WebP Lossy | Superfícies e sombras de madeira na parede |
| Produto de corte | WebP com transparência | Delinear contra vários fundos |
| Screenshot | WebP e PNG sem perdas | Etiquetas, divisores finos e pequenos números |
| ilustração plana | PNG, WebP sem perdas ou o SVG original | Bordas entre cores contrastantes |
| Animação curta | Animated WebP | Primeiro quadro, último quadro e loop |

Modo indesensível o codificador pode usar áreas vizinhas para prever o que vem a seguir. Armazenar a diferença entre a previsão e a fonte pode ser mais barato do que gravar tudo diretamente. Como precisamente o codificador retém essa diferença afeta o que você vê quando abre o resultado.

Em modo sem perdas, você pode fazer uma pergunta mais exata. Coloque a versão decodificado e a fonte em camadas separadas, alinhe-as perfeitamente e use uma mistura de diferença para procurar mudanças visíveis. Verifique a transparência separadamente. Para uma comparação precisa, decodifique ambos no mesmo espaço de cor e compare os canais de pixel, incluindo alfa.

## Quanto dá para economizar nas fotos

Em sua [visão geral do formato](https://developers.google.com/speed/webp/), [Google](../../logos/search/google/) relata que os arquivos WebP sem perdas em suas comparações eram 26% menores que os PNGs. Forty WebP em comparação com JPEG com qualidade comparável, a redução relatada foi de 25 a 34 por cento.

São dois experimentos diferentes. Em um você pode comparar pixels decodificados. No outro você tem que decidir o quão perto as imagens parecem sob a medida de qualidade escolhida. Os resultados também dependem de quanto trabalho foi feito no arquivo original. Tente [otimizar o PNG](../kak-umenshit-ves-png/) antes de decidir o que uma mudança de formato compra.

Pegue uma página de loja hipotética com doze fotos de produtos. Cada azulejo costumava tirar 180 kilobytes e agora leva 120. Isso economiza 720 kilobyte se alguém navega a página inteira e baixa todos os doze arquivos. Se o site inicialmente carrega apenas três fotos, a economia na chegada é de 180 kilobytes.

Agora coloque uma grande fotografia da vitrine da loja acima da grade. Trazendo isso de 900 a 600 kilobytes economiza 300 kilobyte na primeira tela. A redução percentual é idêntica para cada imagem. Para um comprador que abre o primeiro produto e deixa a listagem, o trabalho na fotografia da janela economizará mais.

## Como preparar uma foto de produto com fundo transparente

Suponha que a loja venda lâmpadas de mesa. O fotógrafo fornece um recorte em um fundo transparente em um PNG 2.400 pixels de largura. A grade mostra a lâmpada com 300 pixels de diâmetro e a página do produto permite que os compradores aumentem o zoom. Para uma venda, o fundo branco ficará azul pálido.

Mantenha a fonte em uma pasta separada. Faça uma cópia de 600 pixels para a grade se quiser cobrir telas com o dobro da densidade de pixels. A imagem grande pode esperar pela visualização do zoom. Um visitante que percorre a grade tem pouco uso para a fotografia completa de cada lâmpada.

Salve a cópia redimensionada como PNG primeiro. Esta será a referência. Comparar um novo WebP diretamente com o original de 2.400 pixels também contaria uma redução de quatro vezes ao longo de cada lado. Um pixel agora ocupa o lugar de dezesseis pixels de origem. Seria difícil dizer quanto o próprio formato salvou.

### Três exportações do mesmo original

[o utilitário cwebp](https://developers.google.com/speed/webp/docs/cwebp) facilita a repetição de uma comparação. Ligue para o arquivo de referência de 600 pixels `lamp.png`. Execute cada exportação a partir desse mesmo arquivo e mantenha os resultados lado a lado.

- `cwebp -lossless lamp.png -o lamp-lossless.webp` dá-lhe uma versão sem perdas.
- `cwebp -q 85 lamp.png -o lamp-85.webp` faz uma primeira amostra de perda.
- `cwebp -q 65 lamp.png -o lamp-65.webp` mostra o que acontece com a compressão de cores mais forte.

Os números 85 e 65 são configurações de codificador. Eles não dizem qual porcentagem do detalhe original permanece. Um slider JPEG com o mesmo número pode lhe dar um resultado bastante diferente. Abra as imagens.

A nossa lâmpada tem um fino cordão preto, uma sombra fosca e uma sombra fraca sob a base. Coloque a referência no branco e azul pálido. Se uma franja branca já corre ao longo do cordão em azul, olhe para [como o fundo foi removido](../kak-ubrat-fon-s-kartinki/) antes de alterar a compressão.

A sombra é um bom teste para transições suaves. Compare duas versões em seu tamanho pretendido e procure etapas no gradiente. Amplie uma área suspeita para encontrar a diferença e volte para a grade de produtos para decidir se isso importa. Certifique-se de que uma sombra fraca não se transformou em um patch sujo ao redor da base.

:::note Quando a cor exata dos pixels invisíveis importa
Um pixel completamente transparente tem uma cor que você não pode ver na tela. Alguns fluxos de trabalho de edição precisam preservá-lo para processamento posterior. Para uma exportação sem perdas com cwebp, adicione a opção `-exact` se esses valores de cores ocultos precisarem sobreviver e verificá-los no arquivo decodificado.
:::

### O que anotar junto com o resultado

Mantenha uma pequena tabela na pasta. Para cada largura de registro de arquivo, tamanho em bytes, configurações de codificador, fundo e o primeiro defeito visível. Se a versão mais pequena quebrar o cordão e a do meio parecer bem, agora você tem uma razão para manter a do meio. Um colega pode reproduzir a escolha quando outra cor chegar.

Experimente as mesmas configurações em uma lâmpada branca com uma sombra de tecido e em uma de metal polido. Tecer fino e reflexos afiados podem se comportar de forma diferente de uma superfície lisa. Antes de automatizar todo o catálogo, inclua os exemplos difíceis de cada família de produtos.

## Confira o que o visitante recebe

Após o upload da imagem, abra a página pública como visitante. Nas ferramentas de desenvolvimento do navegador, abra o painel de rede, recarregue a página e filtre as imagens. Selecione o pedido para a lâmpada. Verifique o tipo de resposta, tamanho transferido e visualização. Um serviço pode entregar `image/webp` a partir de um endereço que ainda termina em.jpg.

Se você precisar de um fallback, o HTML oferece o elemento `picture`. Um `source` dentro dele pode especificar o `type="image/webp"` e o endereço da cópia WebP no `srcset`. O elemento `img` fornece uma imagem de fallback e a alternativa de texto. Teste a página real depois que qualquer serviço de imagem ou editor de site tiver processado.

Abra a página em um telefone. Ele fez o download da fotografia de 2.400 pixels para um pequeno azulejo? Agora abra o produto e zoom. Se a [imagem parece embaçada](../pochemu-logotip-razmytyj/), o espectador pode ter recebido a cópia da grade. As dimensões corretas na pasta de origem não garantem que a página selecionada tenha o arquivo correto.

Vá do produto de volta para a lista. Alguns arquivos já podem estar no cache do navegador. Compare uma primeira visita com uma visita repetida e mantenha os números separados. O artigo sobre [redução de transferência de dados do site](../ekologichnyj-veb-dizajn/) explica por que multiplicar o tamanho do arquivo por visualizações de página pode exagerar as economias.

## Quanto espaço a mesma imagem ocupa em dois formatos

Pegamos o ícone [GitHub](../../logos/dev/github/) do catálogo e a capa deste artigo. Rendemos o ícone em três tamanhos e decodificámos a capa em sua resolução nativa. Cada raster foi salvo duas vezes com afiado 0.34.5, usando o nível de compressão PNG 9 com filtragem adaptativa e WebP no modo sem perdas. Após decodificar cada par, comparamos cada byte RGBA, incluindo alfa. Todos os quatro pares correspondiam.

![Tamanho em bytes da capa em PNG e WebP sem perdas](/assets/blog/chto-takoe-webp/example.webp "A diferença é de 495.239 bytes. Após a decodificação, todos os valores de cada canal coincidiram.")

| Tamanho em pixels | PNG, bytes | WebP, bytes |
| --- | --- | --- |
| 64 × 64 | 1,479 | 686 |
| 256 × 256 | 5,981 | 2,522 |
| 512 × 512 | 13,745 | 5,118 |
| 1200 × 675 | 1,191,401 | 696,162 |

Com 64 pixels de largura, o ícone encolheu mais da metade. Isso salvou apenas 793 bytes. A capa salvou 495.239 bytes. Em uma página com um de cada, a capa merece sua atenção primeiro.

Começamos com a imagem de capa decodificada. Esta comparação não diz nada sobre detalhes perdidos quando a ilustração original foi comprimida pela primeira vez. Uma fotografia diferente pode dar economias bastante diferentes.

## E se o WebP ficar maior?

Primeiro verifique se as duas imagens têm as mesmas dimensões de pixel. Um editor pode mostrar ambas as visualizações na largura da janela enquanto exporta uma ao dobro da resolução. Verifique as propriedades do arquivo e as configurações de redimensionamento salvas com a predefinição de exportação.

Se as dimensões corresponderem, olhe para os modos. Um JPG fortemente comprimido já perdeu informações. Um WebP sem perdas pode gastar alguns bytes preservando cada bloco minúsculo e halo deixado por aquele passe anterior. Volte ao arquivo da câmera e faça um novo par de exportações.

Um ícone simples pode dar um resultado semelhante. Um PNG de duas cores com uma paleta eficiente já pode ser muito pequeno. Se parecer certo e ganhar em bytes, mantenha-o. Para artes desenhadas como caminhos, inclua o vetor original na comparação.

### Vale incluir o AVIF?

Se o seu editor oferece AVIF, adicione-o nos mesmos termos. Faça uma cópia de 600 pixels da lâmpada, coloque-a em ambos os fundos e inspecione o mesmo cabo e sombra. Compare com o melhor resultado anterior. Inclua o tempo necessário para preparar imagens quando uma remessa chegar.

Se alguém fizer cada versão extra à mão, conte com que frequência as fotos do produto mudam. Uma pequena redução em uma página que poucas pessoas alcançam pode custar horas de trabalho todos os meses. Uma imagem principal frequentemente solicitada com uma exportação automática merece um cálculo diferente.

## Por que o catálogo oferece três tamanhos de WebP

[O nosso catálogo](../../logos/), uma miniatura e um download fazem trabalhos diferentes. Um visitante verifica muitas pequenas marcas para encontrar uma marca, em seguida, abre um para escolher um arquivo para o seu próprio projeto. Fazer com que cada peça leve um arquivo de produção tornaria a primeira tarefa desnecessariamente cara.

Para a grade principal, preparamos WebP com um lado máximo de 192 pixels. Um bloco mostrando outros logotipos na categoria usa 120 pixels. As visualizações menores de outras categorias têm um limite de 48 pixels. Estes são três destinos. Um único azulejo precisa de apenas um deles.

Para downloads que mantemos [SVG e PNG](../svg-ili-png-dlya-logotipa/). Alguém colocando um logotipo em um grande sinal precisa de um original diferente de alguém comparando uma linha de ícones em um telefone.

Use a mesma distinção para as lâmpadas. Dê à grade a cópia mais leve que preserva o cabo e a sombra em ambos os fundos. Deixe o visualizador do produto solicitar a fotografia maior quando alguém quiser um olhar mais atento. Mantenha o original do fotógrafo para o próximo trabalho.