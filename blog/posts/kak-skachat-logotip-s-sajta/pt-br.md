---
title: Como baixar o logotipo de qualquer site em SVG ou PNG
description: Cole o endereço no Trace Logos, escolha o símbolo ou o logo completo e baixe o SVG ou PNG. Veja o exemplo do Aviasales e quatro métodos manuais.
tags: Logotipos, Como-fazer, Ferramentas
---
Para baixar o logotipo de um site, abra a [busca do Trace Logos](../../tools/logo-finder/), cole o endereço da página e clique em "Buscar logotipo". Escolha "Baixar SVG" ou "Baixar PNG" abaixo da versão que você quer usar. A busca é gratuita e dispensa cadastro.

## Método 1. Buscar o logotipo pelo endereço no Trace Logos

Imagine que você está preparando um relatório de viagens a trabalho. Ao lado do valor das passagens, cabe um ícone pequeno. Na capa, o leitor precisa ver o nome do serviço de reservas. O [Aviasales](../../logos/travel/aviasales/) tem as duas versões. Com o endereço do site, você consegue as duas na mesma busca.

1. **Digite o endereço.** Copie o link da barra do navegador ou digite `aviasales.ru`. Você pode omitir `https://`. Para repetir o exemplo, clique no nome do serviço abaixo do campo de busca. A busca começa na hora.
2. **Escolha a versão.** O cartão "Símbolo" mostra uma passagem branca sobre um quadrado azul. Use esse ícone ao lado do valor. No cartão "Logo completo", a passagem azul aparece junto ao nome do serviço. Escolha essa versão para a capa.
3. **Confira o fundo.** Clique em "Fundo escuro" acima dos resultados para enxergar os detalhes brancos e as bordas. Clique em "Fundo claro" para voltar. Se o cartão tiver miniaturas, selecione cada uma e compare as opções com a cor de fundo do relatório.
4. **Salve o arquivo.** Clique em "Baixar PNG" para inserir a imagem em um slide. Se você pretende redimensionar o logotipo em vários layouts, escolha "Baixar SVG" quando a opção estiver disponível. Os botões de cada cartão usam a versão selecionada nele.

![Resultado para aviasales.ru. À esquerda aparece o símbolo e à direita o logotipo completo. Cada versão tem seus próprios botões de download.](/assets/blog/logo-finder/pt-br.webp)

### Como colar o logotipo direto no layout

Clique em "Copiar SVG" no cartão da versão vetorial. Abra o layout no [Figma](../../logos/design/figma/), clique em uma área vazia da tela de edição e pressione Ctrl+V ou Command+V no Mac. Se aparecerem linhas de código, o cursor pode ter ficado em uma camada de texto. Desfaça a ação, saia do modo de edição de texto e cole de novo.

Se outra pessoa estiver montando a apresentação, envie o arquivo para ela. Quando aparecer "Copiar link", você também pode compartilhar o link da versão selecionada. Guarde uma cópia do arquivo aprovado na pasta do projeto para que a equipe use a mesma versão nas próximas revisões.

### Por que o cartão mostra 141 × 26 e o arquivo tem 2048 × 378

As medidas do cartão correspondem ao SVG original. No exemplo, o desenho da passagem e das letras usa caminhos vetoriais. O desenho ocupa 141 × 26 unidades e o programa consegue refazer os contornos no tamanho escolhido para a capa.

Ao baixar um PNG a partir do SVG, a ferramenta gera uma imagem com 2048 pixels no lado maior e mantém as proporções. Baixamos o logotipo completo do exemplo e recebemos um arquivo de 2048 × 378 pixels. Com essas medidas, você consegue avaliar se a imagem tem resolução suficiente para o espaço disponível no slide.

Se o site só oferecer um PNG pequeno, salvar a imagem de novo não recupera os detalhes perdidos. Procure outra versão antes de usar a imagem em uma capa. Compare os [exemplos de SVG e PNG](../../tools/logo-finder/#lf-which) na própria ferramenta.

## Como o Trace Logos encontra o logotipo de uma página

O [Trace Logos](../../tools/logo-finder/) consulta primeiro o catálogo. A busca considera o domínio e o caminho da página. Por exemplo, `yandex.ru` identifica o [Yandex](../../logos/search/yandex/) e `yandex.ru/pogoda/ru` identifica o [Yandex Weather](../../logos/reviews/yandexweather/). Para encontrar um produto específico, copie o endereço da página dele. Ao reduzir a URL ao domínio, você pode perder a parte que identifica o produto.

Quando consegue carregar as duas versões do catálogo, a ferramenta mostra os arquivos de imediato. No exemplo, os dois cartões levam a etiqueta "Catálogo Trace Logos". A ferramenta conseguiu entregar os arquivos sem abrir o site de reservas.

Se faltar uma versão no catálogo, a ferramenta solicita a página pública. Ela procura imagens e arquivos SVG incorporados no cabeçalho, confere o destino dos links e examina os ícones e os dados da empresa no código da página. O logotipo costuma levar à página inicial. Já o ícone do carrinho ao lado pode levar ao pedido. O destino ajuda a distinguir os dois.

Algumas imagens só aparecem depois que a página termina de carregar. A ferramenta pode abri-la em um navegador e verificar os elementos visíveis no cabeçalho, inclusive imagens definidas nos estilos. Se ainda faltar o logotipo completo, a busca pode seguir um link para o kit da marca. A ferramenta também pode complementar o resultado com uma versão do catálogo. Cada cartão mostra a origem do arquivo.

**Quanto tempo leva a busca?** Os arquivos do catálogo podem ficar prontos em segundos. Quando é preciso carregar outras páginas, o tempo depende da resposta do site e pode passar de três segundos.

### O que significam as etiquetas abaixo da imagem

- **"Arquivo do site"** indica que a ferramenta encontrou uma imagem separada. Compare com o cabeçalho, principalmente quando a página exibe marcas de parceiros.
- **"Do código da página"** indica que o desenho pode estar dentro do HTML. O cartão pode oferecer um SVG mesmo quando o menu do site não permite salvar a imagem.
- **"De duas partes"** significa que a ferramenta juntou o símbolo e o nome. Compare as letras, o espaço e o alinhamento com o cabeçalho original.
- **"Ícone do site"** pode ser a imagem que aparece na aba do navegador. Ela ajuda a identificar o site, mas pode vir sem o nome da empresa.

## O que fazer se aparecer apenas o símbolo ou outra marca

Abra o mesmo endereço em uma janela sem fazer login. Se surgir uma tela de acesso, a ferramenta também pode ter dificuldade para chegar ao logotipo. Experimente a página pública do produto, a seção "Sobre" ou a página de contato. Evite colar links pessoais de acesso.

Se aparecer outra marca, compare o domínio acima dos cartões com o que você digitou. Uma seta entre dois domínios indica um redirecionamento. Volte à página do produto e confira o endereço que fica no navegador depois que ela termina de carregar.

Clique em "O logotipo está errado?" abaixo do resultado para enviar o endereço à equipe. Se você precisa do arquivo agora, tente a busca pelo nome.

## Método 2. Procurar o produto pelo nome no catálogo

Abra o [catálogo de logotipos](../../logos/) e digite o nome do produto. Isso ajuda quando vários serviços usam o mesmo domínio ou quando você só tem uma lista de parceiros recebida por e-mail.

Na página da marca, compare as versões. Os símbolos funcionam bem em uma lista que já traz os nomes. Se as imagens ficarem sem legenda, os logotipos completos ajudam o leitor a identificar até as empresas que ele vê pela primeira vez.

Talvez você precise de letras brancas em uma capa azul-escura. Antes de alterar a cor do arquivo, confira como a própria empresa usa o logotipo em fundos escuros.

## Método 3. Baixar a versão oficial do kit de imprensa

Procure "Imprensa", "Mídia", "Manual da marca" ou "Brand assets" no rodapé. Essa seção pode oferecer um pacote de logotipos e instruções de uso. Se a empresa tiver vários produtos, confira os nomes das pastas dentro do pacote.

As palavras `horizontal` e `vertical` costumam indicar a posição do símbolo em relação ao nome. A indicação `mono` costuma identificar uma versão de uma cor só. Abra o arquivo e compare com o exemplo do manual. Uma marca branca pode ficar invisível em um visualizador de fundo branco.

Se o parceiro enviou arquivos para o relatório, pergunte qual versão usar na capa. Aproveite para confirmar as margens e a cor de fundo. Quando precisar da versão exata do cabeçalho do site, tente salvá-la diretamente da página.

## Método 4. Salvar a imagem pelo menu do navegador

Clique com o botão direito no logotipo e escolha "Abrir imagem em uma nova guia". No celular, toque na imagem e mantenha o dedo pressionado até aparecer o menu. Os nomes dos comandos variam de acordo com o navegador.

Se a nova aba mostrar o logotipo inteiro, salve a imagem. Se aparecer só o símbolo, o site pode exibir o nome em um texto ao lado. Se o menu só oferecer a opção de abrir um link, inspecione o elemento dentro dele.

## Método 5. Encontrar o SVG ou PNG original no código

No [Chrome](../../logos/search/chrome/), clique com o botão direito no logotipo e escolha "Inspecionar". O painel Elements destaca o elemento sob o ponteiro. Se for um link `<a>`, expanda o elemento para ver o conteúdo.

**Se aparecer um elemento `<img>`**, passe o ponteiro sobre o endereço em `src` para conferir a imagem. Em `srcset`, o site pode oferecer várias resoluções. Para descobrir qual arquivo o navegador carregou, abra Network, selecione o filtro Img e recarregue a página. Selecione uma solicitação e confira a aba Preview. Veja a [referência dos filtros de Network](https://developer.chrome.com/docs/devtools/network/reference/#filter-by-type).

**Se aparecer um elemento `<svg>`**, selecione o elemento inteiro até a tag de fechamento `</svg>`. No menu de contexto, escolha Copy → Copy element. Cole o código em um editor de texto simples e salve o arquivo com a extensão `.svg`. Confira se a tag principal tem o atributo `xmlns="http://www.w3.org/2000/svg"`. Abra o arquivo em outra aba.

**Se o arquivo abrir vazio**, procure uma referência como `<use href="#logo">`. A forma pode ter ficado na página original. Procure `id="logo"` em Elements. Se o desenho depender de muitas formas, máscaras e estilos, peça um SVG independente à empresa. Entenda como funcionam as referências dentro do SVG.

**Se não houver nenhuma imagem dentro do link**, confira `background-image` e `mask-image` no painel Styles. Quando aparecer `url(...)`, abra o arquivo indicado. Uma máscara pode conter só a silhueta e receber a cor da página.

## Como conferir o logotipo antes de enviar o relatório

Coloque a imagem onde o leitor vai vê-la e veja o slide no tamanho da apresentação. Se as letras se misturarem, reserve mais espaço para o logotipo ou coloque o nome ao lado do símbolo.

Mude a cor de fundo do slide. Um retângulo branco ao redor do símbolo pode fazer parte da imagem. Mudar o fundo na ferramenta afeta apenas a visualização. Procure uma versão transparente ou veja [como verificar o fundo do logotipo](../logotip-s-prozrachnym-fonom/).

Abra o relatório exportado em outro aparelho. Confira se as letras continuam no lugar e o símbolo aparece inteiro. Guarde o endereço de origem junto com o arquivo para conseguir localizar outra versão se o parceiro pedir.