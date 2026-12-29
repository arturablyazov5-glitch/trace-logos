---
title: Como reduzir o tamanho de um PNG e conferir se os pixels mudaram
description: Faça o PNG caber no limite de envio. Compare compressão sem perdas, redimensionamento e redução da paleta em um logotipo, uma captura de tela e uma foto.
tags: Tutorial, Formatos de arquivo, Otimização
---
O formulário aceita arquivos PNG de até 200 KB. Seu logotipo pesa 270 KB e “Salvar como” gera um arquivo quase do mesmo tamanho. Antes de mexer no controle de qualidade, confira dois requisitos. O formulário exige dimensões específicas em pixels? Você precisa de fundo transparente? As respostas definem quais métodos de compressão dá para usar.

:::note Como preservar todos os pixels
Faça uma cópia do PNG e tente otimização sem perdas. Compare as imagens decodificadas. Se o arquivo ainda for muito grande, decida onde você pode comprometer. Reduzir a largura muda a grade de pixels, enquanto diminuir a paleta pode mudar de cor mesmo nas dimensões originais.
:::

## Por que arquivos de aparência idêntica podem ter tamanhos diferentes

Pegue um quadrado de 1.000 pixels de cada lado. Ele contém um milhão de pixels. Armazene um byte cada para vermelho, verde, azul e opacidade em cada pixel e você terá quatro milhões de bytes de dados brutos. Um quadrado de 4.000 pixels contém dezesseis milhões de pixels. A mesma representação levaria 64 milhões de bytes.

Isso é um cálculo para uma matriz descompactada. Não pode dizer o tamanho PNG acabado. Desenhe um círculo vermelho sólido no primeiro quadrado e coloque uma fotografia de um chapéu vermelho de malha no segundo. Mesmo em dimensões iguais, o chapéu terá destaques, sombras e fibras individuais por toda parte. Essas variações exigem mais trabalho para descrever de forma compacta.

[Especificação PNG](https://www.w3.org/TR/png-3/) descreve filtros que preparam linhas de imagem para compressão. Por exemplo, um codificador pode armazenar a diferença entre cada byte e o byte correspondente do pixel anterior. Uma longa tira de uma cor produz muitos zeros. O decodificador recupera os valores originais quando lê o arquivo.

Um otimizador pode escolher outra combinação de filtros e configurações de compressão. Isso explica como dois arquivos podem diferir em tamanho e produzir a mesma imagem quando descomprimidos. Se o editor já escolheu configurações eficazes, uma segunda passagem pode salvar nada. Há pouco ponto prometendo uma porcentagem antes de testar uma imagem específica.

## Quais dimensões manter

De volta ao formulário de upload. Digamos que o logotipo tem um espaço de 400 pixels de largura e as propriedades do arquivo mostram uma largura de 4.000. Se a imagem aparecer apenas nesse bloco, tente uma cópia de 800 pixels de largura. Isso dá-lhe dois pixels de imagem para cada pixel horizontal no layout. Verifique se isso é suficiente em uma tela com a densidade correspondente.

Com proporções preservadas, a altura também cai por um fator de cinco. A imagem agora contém um vigésimo quinto da contagem original de pixels. Isso é uma razão convincente para olhar para as dimensões primeiro. Você saberá a proporção real dos tamanhos dos arquivos somente após a exportação.

Se o formulário exigir exatamente 1200 × 630 pixels, a imagem está fora da mesa. Verifique o que está ocupando o espaço. Um pequeno emblema pode sentar-se em uma tela transparente com margens que o designer deixou para uma apresentação. Se você remover essas margens e ampliar a marca para preencher a tela novamente, ele pode até ganhar tamanho de arquivo. Concordo com os limites com quem colocar a imagem em primeiro lugar.

Ao exportar de [Figma](../../logos/design/figma/), verifique o que você selecionou. Um grupo de logotipo e seu quadro circundante podem ter dimensões diferentes. Confirme o resultado nas propriedades do arquivo acabado. Se a marca aparecer em vários lugares, prepare versões com as [dimensões para sites e redes sociais](../razmery-logotipa-dlya-sajta-i-socsetej/).

:::warning Onde guardar o original
Deixe a fonte em uma pasta separada e nomeie cópias por largura, por exemplo `logo-800.png`. Quando você precisar de uma imagem para uma tela grande, volte para o original. Alargar uma pequena cópia lhe dará [bordas de gordura](../pochemu-logotip-razmytyj/).
:::

## Como comprimir PNG sem perder dados e conferir o resultado

Comece copiando a exportação final para um arquivo chamado `trial.png`. Se você tiver [Oxipng](https://github.com/oxipng/oxipng) instalado, execute `oxipng -o 2 trial.png` na pasta que contém a cópia. O utilitário pode substituir seu arquivo de entrada. Neste experimento, o original permanece disponível para comparação. [OptiPNG](https://optipng.sourceforge.net/) é outra ferramenta para o trabalho.

Grave os dois tamanhos de arquivos em bytes. Compare os comprimentos reais dos arquivos porque "tamanho no disco" nas propriedades do arquivo pode refletir a alocação arredondada de armazenamento. Deixe uma pequena margem ao fazer o upload perto de um limite. O site e o editor podem converter bytes em kilobytes de forma diferente.

Para uma imagem estática típica de oito bits, você pode comparar pixels com a biblioteca [Pillow](https://pillow.readthedocs.io/en/stable/reference/Image.html). Digite as seguintes linhas uma de cada vez em um console Python interativo com a biblioteca instalada. Aqui o original é chamado `source.png` e o segundo arquivo contém o resultado otimizado.

```python
from PIL import Image
a = Image.open("source.png").convert("RGBA")
b = Image.open("trial.png").convert("RGBA")
print(a.size == b.size and a.tobytes() == b.tobytes())
```

Um resultado de `True` significa as dimensões e os valores de canal correspondentes após esta conversão. O teste inclui até mesmo a cor de pixels totalmente transparentes. Você não pode ver essa cor a olho. Quando você precisa de valores de canal idênticos, esta comparação diz mais do que zoom in.

O experimento tem limites. Converter para uma representação de oito bits pode esconder diferenças em um original de dezesseis bits. Um PNG animado requer a verificação de cada quadro e sua duração de exibição. Compare perfis de cores separadamente também. Dois conjuntos idênticos de números com perfis diferentes podem parecer diferentes em aplicativos gerenciados por cores.

## Quando o filtro aumenta o PNG

Testamos dois arquivos do catálogo. Rendemos o [Telegram](../../logos/social/telegram/) SVG em 512 × 512 pixels. Para [Aviasales](../../logos/travel/aviasales/) usamos a variante raster 1024 × 1024 aviasales-2026.png. Codificámos cada raster três vezes com um valor de 0.34.5. A tabela mostra os tamanhos dos arquivos em bytes.

| Tamanho | Nível 6 | Nível 9 | Nível 9 com filtragem adaptativa |
| --- | --- | --- | --- |
| 512 × 512 | 11,163 | 6,462 | 7,615 |
| 1024 × 1024 | 816,356 | 811,835 | 622,881 |

Em comparação com o nível 9 sem filtragem adaptativa, permitindo que o filtro adicionado 1.153 bytes para o primeiro ícone e salvou 188.954 no segundo. Decodificámos todos os seis PNGs e verificámos cada byte RGBA contra o seu raster de entrada.

![Tamanho de dois PNGs em bytes com e sem filtragem](/assets/blog/kak-umenshit-ves-png/example.webp "O vermelho indica o nível 9 e o azul acrescenta filtragem adaptativa. Compare as barras dentro de cada cartão, pois as escalas são diferentes.")

:::widget icon-row
social/telegram
travel/aviasales
:::

Mantenha o arquivo original em execução. O segundo PNG começou em 700.698 bytes. Simplesmente transformar a compressão em até nove teria enviado 111.137 bytes extras para o navegador.

## Quando reduzir a paleta

Agora tome a situação oposta. A plataforma quer exatamente 1200 × 630 pixels e o arquivo otimizado ainda é 40 KB acima do limite. A imagem tem tipo branco, um painel azul e uma sombra. Vamos tentar substituir uma descrição completa de cada pixel pelo índice de uma cor em uma tabela.

Um PNG indexado pode conter até 256 entradas de paleta. Cada uma pode ter seu próprio grau de transparência. Se todas as combinações originais de cor e opacidade se encaixam nessa tabela, você pode manter cada pixel intacto. Quando há mais combinações, o programa tem que selecionar tons semelhantes e mesclá-los. Este processo é chamado quantização.

Para um logotipo de duas cores, 256 entradas podem parecer demais. Amplie a borda de uma letra inclinada. A suavização introduziu valores intermediários de opacidade. Logo abaixo dele há uma sombra com uma variedade de tons próprios. Mesmo um desenho simples tem áreas onde uma paleta menor pode mostrar.

Faça três versões com diferentes cores conta se o seu editor permite que você defina. Comece em 256, depois tente 128 e 64. Abra a mesma exportação original cada vez. Caso contrário, o último passo mostrará o efeito cumulativo de várias conversões.

| O que você vê depois da exportação | Causa provável | O que tentar |
| --- | --- | --- |
| Bandas em uma sombra suave | Tons semelhantes mesclados | Aumentar a paleta ou remover a sombra no design |
| Grão em um preenchimento plano | O programa simula sombras com pontos vizinhos | Compare versões com e sem dithering |
| Linha branca em um fundo escuro | Os pixels de luz permanecem ao longo da borda | Verifique o original no mesmo fundo |
| O azul primário mudou | O otimizador mescla cores | Comparar valores no meio do painel |

Um gradiente faz um teste de dithering particularmente útil. De longe, os pontos colocados ao lado uns dos outros podem esconder um passo abrupto entre os tons. De perto, você verá grãos. Os pontos alternados às vezes aumentam o tamanho do arquivo. Verifique a suavidade da transição no tamanho da tela e a contagem de bytes após a economia.

## Ferramentas para um arquivo ou uma pasta inteira

Abra a imagem em [Squoosh](https://squoosh.app/) e arraste o divisor de comparação sobre uma área com letras pequenas. Selecione o formato de saída e confirme que o arquivo baixado é um PNG. De acordo com a [descrição dos desenvolvedores](https://github.com/GoogleChromeLabs/squoosh), o processamento ocorre no navegador. Para material confidencial, verifique as regras da sua equipe primeiro.

[TinyPNG](https://tinypng.com/) usa compressão com perda. Experimente em uma imagem pública se pequenas mudanças na cor forem aceitáveis. Coloque a versão baixada no mesmo layout de teste. Uma contagem menor de kilobytes não diz nada sobre o que aconteceu com uma carta específica.

Para tarefas recorrentes, é útil salvar as configurações. Experimente `pngquant --quality=65-85 trial.png` em uma cópia de um arquivo. Os números especificam um intervalo de qualidade na escala [pngquant](https://github.com/kornelski/pngquant). O limite inferior permite que o programa rejeite um resultado que ele classifica muito baixo. Este comando não define nem uma porcentagem de economia nem um limite exato de tamanho do arquivo.

Antes de processar uma pasta, selecione uma amostra de cada tipo de imagem. Inclua um ícone com um contorno nítido, uma captura de tela de interface com texto pequeno e uma capa com uma fotografia. Após o processamento, compare os nomes de entrada e saída. Se o programa se recusar a salvar uma versão, você poderá acabar com menos resultados do que o esperado.

## Como preparar uma captura de tela com letras pequenas

As capturas de tela têm suas próprias restrições. Suponha que você esteja escrevendo instruções para configurações de perfil e queira mostrar um único interruptor. A imagem de tela original captura todo o desktop, a fotografia do usuário e uma grande imagem de fundo. Retraia todo o quadro proporcionalmente à largura do artigo e os leitores precisarão de uma lupa para o rótulo do interruptor.

Primeiro, selecione a área relevante. Mantenha o título da janela, o nome da seção e mude com o rótulo. Se o leitor seguiu a rota lá na etapa anterior, você pode cortar o resto da janela. Verifique se há pontos de referência suficientes para reconhecer a tela. Por vezes, basta restaurar uma única linha acima da seleção.

Exportar a cultura sem escalar e verificar se ele atende ao limite após a otimização comum. Remover uma foto grande pode economizar mais do que reduzir a paleta de toda a captura de tela. Cortar como este preserva a nitidez original do texto. Antes de publicar, verifique se há detalhes pessoais que escorreguem para dentro do quadro.

Se a explicação ainda precisar de uma visão geral, divida a ilustração em duas. Mostre uma visão reduzida de toda a janela na primeira e delineie a seção relevante. Use a segunda para um close-up da etiqueta do interruptor. Compare o tamanho combinado de ambas as imagens com a primeira versão. Um limite por arquivo e carga total da página exigem diferentes cálculos.

### Como tratar as bordas transparentes do logotipo

Em um logotipo, o ponto de problema é frequentemente onde o desenho encontra o fundo. Faça três retângulos sob uma cópia. Preencha um branco, outro preto e o terceiro com a cor da página principal. Mova a mesma imagem sobre os fundos em uma escala constante. Inspecione o interior dos anéis, traços diagonais e contornos primeiro.

Se o original já mostra uma faixa pálida, revisitar [remoção de fundo](../kak-ubrat-fon-s-kartinki/). Separar uma marca do branco pode ter deixado uma fileira de pontos quase brancos ao longo da borda. A compressão repetida preservará o defeito ou facilitará a visualização. É melhor exportar um novo [logotipo transparente](../logotip-s-prozrachnym-fonom/) do layout da fonte.

Mantenha os fundos de teste em camadas separadas no arquivo de comparação. Esconda-os antes da exportação e reabra o resultado. O tabuleiro de controle familiar do editor pode ocultar um defeito, então repita o teste sobre cores sólidas. Se o logotipo passar os três, registre o método de exportação ao lado do nome do arquivo. Você precisará dessa nota na próxima vez que o logotipo mudar.

## Como escolher entre duas cópias dentro do limite

Suponha que o mesmo 270 KB original produz duas versões. Um leva 193 KB e o outro apenas 115 KB. Estes números são ilustrativos. Em um fundo claro, eles parecem idênticos. No escuro, o arquivo menor mostra uma borda cinza irregular em torno da letra branca. Para um formulário com um limite de 200 KB, eu manteria a primeira cópia.

Faça o upload e veja qual arquivo a plataforma realmente exibe. Alguns sites criam miniaturas e redimensionam imagens novamente após o upload. Abra a imagem da lista finalizada separadamente e compare suas dimensões com as suas. Se a distorção apareceu apenas nessa fase, verifique as configurações de miniatura antes de outra exportação.

Se nenhuma cópia funcionar, volte aos requisitos. Para uma fotografia sem transparência, compare [PNG e JPG](../png-ili-jpg-chto-luchshe/). Para uma fotografia transparente em um site, tente [WebP](../chto-takoe-webp/). O catálogo [Catálogo Trace Logos](../../logos/) usa esse formato para miniaturas, enquanto os visitantes podem obter o arquivo original na página de detalhes. Para uma marca com caminhos vetoriais existentes, verifique [suporte SVG](../svg-ili-png-dlya-logotipa/).

Se a plataforma aceita PNG sozinho, mudar de formato não vai ajudar. No layout de origem, tente substituir uma textura ruidosa por uma cor sólida e remover uma sombra translúcida ampla. Exporte após cada mudança. Dessa forma, você saberá exatamente qual detalhe teve que ir para atender ao limite e se você pode restaurar o resto.