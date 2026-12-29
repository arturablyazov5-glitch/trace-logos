---
title: SVG, PDF, EPS, AI e CDR. Qual arquivo do logotipo enviar e como conferir
description: Abra cinco formatos vetoriais e veja o que muda na conversão. Confira os arquivos para um site, etiquetas impressas e uma máquina de recorte de vinil.
tags: Formatos, Fundamentos, Ferramentas
---
Uma pasta compactada contém dois arquivos chamados Logo. Um ocupa alguns quilobytes e o outro, vários megabytes. Ambos têm extensão SVG, abrem no navegador e parecem iguais. Um serve para recortar vinil. O outro contém uma foto da placa pronta. Como saber qual deles você recebeu?

Ao escolher o formato, pergunte **o que a próxima pessoa precisa fazer com o desenho**. O desenvolvedor vai colocá-lo no cabeçalho do site. A gráfica precisa conferir a cor, o operador da plotter precisa dos caminhos de corte e o designer precisa trocar uma palavra. Cada operação tem um arquivo adequado e uma verificação rápida que você pode executar antes de enviá-lo.

## Qual formato enviar a cada pessoa

Todos os cinco formatos na tabela podem armazenar linhas vetoriais. Qualquer um deles também pode conter uma imagem raster. Se a distinção é nova para você, comece com a nossa comparação de [vetor e gráficos raster](../vektor-i-rastr-raznica/). A maneira como o desenho é armazenado determina se você pode ampliá-lo para preencher uma janela de loja e ajustar uma única curva em uma letra.

| Arquivo | Como abri-lo | Quando usá-lo |
| --- | --- | --- |
| SVG | Navegador para visualização, editor de vetores para alterações | Uma marca para um site, interface ou layout |
| PDF | visualizador PDF, ferramenta de pré-voo para verificações de impressão | Aprovação e entrega de página a uma impressora |
| EPS | Editor de vetores com suporte EPS | Troca com um fornecedor que o solicita |
| AI | [Illustrator](../../logos/design/illustrator/) | Continuando o trabalho sobre o original |
| CDR | CorelDRAW | Edição no aplicativo original ou envio para uma loja de produção familiar |

A última escolha pode depender do fornecedor em particular. Se uma loja aceitar uma versão específica do CDR, registre o número ao lado de seus detalhes de contato. Se preferir PDF e enviar configurações de exportação, use-as. Duas lojas podem produzir rótulos idênticos com diferentes requisitos de arquivo.

## O que aparece ao abrir um SVG como texto

SVG armazena uma descrição da imagem em XML markup. Abra uma cópia do seu próprio logotipo em um editor de texto. Em um desenho simples, você pode encontrar algumas linhas com elementos `path`, `circle`, `rect` ou `polygon`. Estes definem caminhos, círculos, retângulos e polígonos. Um caminho complexo terá uma lista mais longa de coordenadas, embora você possa fazer a primeira verificação sem ler todos os números.

Pesquisar por `image`. [Este elemento SVG](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/image) pode incluir outra imagem. Se o valor `href` começa com `data:image/png;base64` seguido por uma longa série de caracteres, o arquivo contém dados PNG. Um nome como `photo.jpg` pode significar que o desenho precisa de um arquivo separado. Uma foto disponível no computador do criador pode estar faltando na máquina do destinatário.

![Uma flor com nós de traçado e outra dentro de uma moldura de imagem](/assets/blog/vektornye-formaty-eps-ai-pdf-svg/example.webp "Se o SVG contiver um elemento de imagem, confira o que ele carrega. Pode ser um bitmap.")

Encontrar uma imagem ainda deixa o resto do logotipo para investigar. Imagine uma marca redonda sobre uma fotografia de tecido. O arquivo poderia conter letras vetoriais e uma foto abaixo dele. Selecione a imagem em um editor e oculte-a temporariamente. Se o nome inteiro permanecer e você puder editar os contornos, peça uma cópia separada da marca limpa. Se o Nome desaparecer também, procure a letra original.

O erro inverso também é possível. Um cliente encontra um `path` e assume que eles têm arte vetorial. Acontece que o único caminho é um quadro que planta uma fotografia para um círculo. Após a inspeção do código, verifique o objeto real que a próxima pessoa precisa. Nosso guia para [abrir arquivos SVG](../chem-otkryt-svg-fajl/) permite que você explore a estrutura do seu próprio arquivo.

### Por que sobra espaço ao redor do logotipo no site

Suponha que a marca seja composta de caminhos, mas pareça metade do tamanho de seu vizinho no cabeçalho do site. Olhe para a caixa de seleção. Se houver muito espaço vazio ao redor do desenho, inspecione o `viewBox`. Quatro números definem a origem e as dimensões do retângulo que os mapas SVG para a área disponível.

Um arquivo com `viewBox="0 0 200 200"` pode ter artes ocupando apenas o centro 100 × 100 quadrados. Exiba toda a área em uma caixa de 40 × 40 pixels e o desenho visível ocupa apenas 20 × 20. Aumentar a largura no site também aumenta as margens. Pergunte ao designer quanto espaço as diretrizes da marca exigem. Para uma cópia aparada, ajuste a página ao desenho e deixe espaço suficiente para projetar traços.

Depois de [adicionando SVG ao site](../kak-vstavit-svg-na-sajt/), compare o resultado com o original em fundos claros e escuros. Um suporte branco acidental aparece imediatamente no último. Verifique a [versão otimizada](../kak-optimizirovat-svg/) depois de reduzir o tamanho do arquivo também. Se parte da letra desaparecer, volte para a cópia anterior e encontre o estágio onde aconteceu.

## Como diferenciar um PDF de aprovação de um PDF para impressão

Imagine uma página com uma fotografia de uma caixa de marca na parte superior e as dimensões da etiqueta escritas abaixo. Esse PDF funciona para discussão com o cliente. Envie-o para a impressora pedindo uma única etiqueta e o operador tem que descobrir qual parte da página é a arte, onde o papel termina e onde encontrar o desenho no tamanho real.

Prepare um documento de impressão separado para as especificações do fornecedor. Pergunte sobre o tamanho da guarnição, quanto fundo deve se estender além da borda, configurações de cor aceitas e requisitos de fonte. Se a impressora especificar um padrão PDF/X específico, passe a designação completa para a pessoa que salva o documento. Um pedido de "um PDF impresso" deixa essas perguntas em aberto.

Verifique as dimensões da página nas propriedades do documento. Se você estiver imprimindo uma amostra em casa, escolha o tamanho real e mantenha uma régua contra o resultado. Uma configuração de ajuste à página pode alterar a escala. Uma impressão em casa ajuda a avaliar o tamanho e as margens da letra. Verifique as cores de produção com a impressora em uma prova usando o material escolhido.

Uma página PDF inteira pode consistir em uma fotografia. Zoom em e você verá pixels individuais se a resolução for baixa o suficiente. Uma imagem nítida em alta ampliação ainda deixa a questão dos caminhos abertos. Peça à impressora para verificar os tipos de objetos e a resolução da imagem em uma ferramenta de pré-voo. Nosso guia para [logos para impressão](../logotip-dlya-pechati/) cobre mais dos requisitos.

## Quando o EPS é útil e o que acontece com a transparência

EPS significa Encapsulated PostScript. Você vai encontrá-lo em bibliotecas de ilustração mais antigas e em lojas com fluxos de trabalho configurados para recebê-lo. Se um fornecedor pedir EPS, descubra se eles colocarão a obra em outro documento, editarão linhas ou enviá-las para um cortador. Essas três operações podem exigir versões diferentes do mesmo símbolo.

O [guia de salvamento EPS](https://helpx.adobe.com/illustrator/desktop/save-and-export/export-files-to-different-formats/save-artwork-in-eps-format.html) explica as opções de compatibilidade, fonte e transparência. Preste atenção a uma lettering colorida translúcida de travessia de sombra. Preparar um desenho para troca pode dividi-lo em áreas menores e transformar algumas em imagens raster. O resultado pode parecer semelhante, enquanto o operador ainda precisa de uma linha contínua.

Peça ao destinatário que abra a exportação em sua aplicação real. Compare a área onde a sombra atende as letras e veja se o limite necessário pode ser selecionado. Para cortar, envie uma cópia separada sem sombras. Se um cliente tiver apenas um EPS e quiser o logotipo em um site, abra uma cópia em um editor compatível, salve um SVG e inspecione o desenho em um navegador.

## O que o AI e o CDR preservam para o próximo designer

[Formato IA](https://helpx.adobe.com/illustrator/desktop/save-and-export/export-files-to-different-formats/save-artwork-in-illustrator-ai-format.html), [Illustrator](../../logos/design/illustrator/) pode preservar pranchas, camadas, texto editável e efeitos. [CDR](https://product.corel.com/help/CorelDRAW/Documentation-Windows/CorelDRAW-en/CorelDRAW-CorelDRAW-CDR.html) é o formato de trabalho para CorelDRAW. Um original torna-se valioso quando você tem que mudar um endereço de loja, adicionar uma palavra em outro idioma ou recuperar uma versão para embalagem escura.

Verifique isso em uma cópia. Tente colocar o cursor dentro do endereço e substituir um dígito. Se o editor selecionar apenas uma coleção de nós, alguém já converteu o texto em contornos. A letra finalizada manterá sua forma em um computador sem a fonte, embora a mudança de um dígito exija desenhar ou redefinir a linha.

:::tip Guarde duas versões do texto
Salve o documento de trabalho com texto editável e uma nota identificando a fonte. Para entregar um logotipo acabado, você pode salvar uma cópia com letras delineadas. Se o designer desenhou a letra à mão, peça os caminhos originais. Pode não haver nenhum arquivo de fonte correspondente.
:::

Antes de fechar o trabalho, abra o arquivo de trabalho em uma nova pasta e veja se ele solicita imagens ausentes. Mesmo com todos os arquivos vinculados presentes, você pode não ter a fonte. Pergunte ao designer seu nome, versão e uma maneira de comprar uma licença se você planeja editar o texto sozinho.

Se o arquivo contém apenas letras delineadas, peça um arquivo de trabalho separado com texto ao vivo. No [tutorial do logotipo Illustrator](../kak-sdelat-logotip-v-illustrator/), procure a mudança da digitação da palavra para a edição de pontos individuais. Além desse ponto, você não pode mais substituir uma letra do teclado.

## Como conferir os arquivos para um site, um rótulo e uma vitrine

Imagine uma florista chamada Stem tem um emblema oval com letras, um fino raminho e uma sombra. O desenvolvedor precisa de um desenho de 120 pixels de largura. A impressora está preparando uma etiqueta redonda de 45 mm de diâmetro. Um fabricante de sinais cortará um nome de metro de largura do vinil branco. Cada um envia o mesmo e-mail pedindo "o logotipo em formato vetorial".

Abra o arquivo mestre primeiro. Esconda o fundo e a sombra. Em nosso exemplo, o sprig tem uma linha central afagada e as folhas são formas fechadas. O nome é texto ao vivo. Mantenha o mestre separadamente e faça três cópias para que as alterações nas letras da janela não acabem no site.

**Versão para a web.** Coloque o SVG no cabeçalho na largura pretendida. Se pequenas veias desaparecerem, remova-as da versão compacta e mantenha a forma da folha. Para uma listagem em uma plataforma que aceita apenas imagens raster, faça um [PNG do SVG](../kak-konvertirovat-svg-v-png/). Salve-o no tamanho que a plataforma solicitar. Você tem o original, então há pouca razão para ampliar uma pequena cópia para outra página.

**Rótulo impresso.** Neste exemplo, a impressora pede dois milímetros de sangria em cada lado. Para um círculo de 45 mm de diâmetro, o fundo precisa de um diâmetro de 49 mm. A borda externa do fundo e a linha de corte agora diferem. Pergunte onde a impressora espera cada um e verifique se o guia não imprimirá no rótulo. Restaure a sombra apenas nesta versão e compare o PDF com uma prova.

**Vitrine.** O fabricante de sinais precisa das bordas de cada letra. Envie o sprig como uma única linha central e o software de corte pode ver uma passagem da lâmina para baixo do caule. Uma tira de vinil precisa de ambas as bordas. Depois de falar com o operador, converter o curso para um contorno fechado em uma cópia e inspecionar a base de cada folha. Fronteiras internas deixadas em uma junção poderia fazer com que a lâmina para dividir uma folha inteira em pedaços.

Verifique as aberturas em letras e peça ao operador uma visualização de corte. Procure por caminhos duplicados exatamente em cima um do outro. Eles são difíceis de detectar a partir do preenchimento na tela, mas o cortador pode passar por uma área duas vezes. Confirme dimensões, unidades e qual lado do vidro recebe o vinil. Concordar em quem espelha as letras para instalação no interior.

## Como comparar a conversão com o original

Faça uma imagem de referência da versão de trabalho e reabra a exportação em uma aplicação diferente. Se você estiver preparando um ícone para um layout, verifique como o [logotipo importa](../kak-vstavit-logotip-v-figma/) para [Figma](../../logos/design/figma/). Dê a ambas as imagens a mesma largura e coloque uma sobre a outra. Reduza temporariamente a opacidade da superior. Uma borda dupla em torno de todo o desenho sugere que a exportação mudou os limites ou a escala.

Se uma única palavra difere, verifique qual fonte o programa de recebimento selecionado. Se uma foto mudou, compare sua posição com o quadro que a planta. Um retângulo branco atrás de toda a imagem é mais fácil de detectar com um fundo colorido temporário. Remova esse fundo e restaure a opacidade original após a verificação.

Suponha que duas letras no sinal tenham perdido suas aberturas enquanto a referência ainda as mostra. Inspecione-as na visão de contorno. Se os limites internos permanecerem, o problema pode ser como o editor preenche uma forma com buracos. Se as linhas desapareceram, repita a exportação da cópia anterior. É mais fácil desfazer um passo aqui do que cortar todas essas aberturas à mão.

Salve a imagem de referência ao lado do arquivo que você enviou. Ele permite que as diferenças de bandeira do destinatário antes de imprimir ou cortar, mesmo sem a sua aplicação.

Para letras de grandes janelas, adicione uma dimensão que alguém possa verificar independentemente. Por exemplo, especifique a distância da borda esquerda da primeira letra até a borda direita da última. Se a sua largura incluir uma sombra ou margens vazias, o operador pode detectar a discrepância ao expor os contornos sozinho.

## O que fazer se você só tem uma imagem

Olhe através de e-mails antigos da impressora primeiro. Um cartão de visita PDF ainda pode conter letras vetoriais, mesmo que o site tenha carregado um PNG minúsculo por anos. Verifique se o design corresponde à versão atual. Se você não consegue encontrar um original adequado, você pode [converter a imagem para caminhos vetoriais](../kak-perevesti-logotip-v-vektor/) traçando-a automaticamente ou desenhando à mão. Compare formas de letras, aberturas e dicas afiadas com a amostra mais clara disponível.

Coloque o arquivo de trabalho, três versões verificadas e uma pequena imagem rotulada na pasta de entrega. Nomes como "site", "etiqueta de 45 mm" e "janela de 1000 mm" dizem à equipe qual desenho enviar para um fornecedor. Quando o sinal muda, a próxima cópia pode vir do original novamente, completa com letras editáveis, a sombra e todas as veias nas folhas.