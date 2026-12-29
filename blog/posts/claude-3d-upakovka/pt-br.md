---
title: O nome cabe na caixa? Um teste com o Claude 3D Builds
description: Aplique o nome na caixa de chá, calcule a margem da dobra e confira a maquete em papel.
tags: IA, Embalagem
---
Durante uma revisão de design, o cliente gira uma caixa de chá no navegador. O logotipo, nome e peso se encaixam confortavelmente na frente. A tampa se abre para revelar um saco de chá. O cliente pede uma marca de palavras dez por cento maior. Tudo ainda se encaixa na próxima imagem. A caixa em si cresceu mais.

Pergunte quantos milímetros separam a última letra da dobra. Em seguida, pergunte de onde veio a largura do painel. Se essas respostas forem difíceis de encontrar, use o modelo para pegar erros antes de enviar a obra de arte para imprimir.

Em 21 de dezembro de 2026, a [Anthropic](../../logos/b2b/anthropic/) [apresentou uma ferramenta para criar e editar modelos 3D](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) a partir de instruções de texto. O nome é [Claude 3D Builds](../../logos/ai/claude/). Vamos construir uma caixa simples, localizar um possível defeito de impressão e verificá-lo no papel. Use as dimensões neste exercício apenas para a caixa de chá de amostra. Pergunte ao seu fabricante para o modelo de corte e dobramento real.

## De onde vêm os milímetros extras

Deixe a casa de impressão enviar um desenho plano. Da esquerda para a direita estão a largura da aba adesiva de 12 mm, parede lateral 40 mm, painel frontal 70 mm, outra parede lateral 40mm e a parede traseira 70mm. Altura do casco 110 mm. Válvulas na parte superior e inferior não entram nessa altura.

Imprima o diagrama ou abra-o no editor com réguas. Coloque um zero na borda mais à esquerda da aba adesiva. A primeira linha da curva passará aos 12, seguida por 52. O front-end termina em 122. Escreva essas duas coordenadas ao lado do nome do arquivo. Em dez minutos você vai olhar para a imagem em um ângulo, e um par de números irá devolvê-lo para a geometria original.

![Lay layout da caixa de chá com um painel frontal de 70 mm](/assets/blog/claude-3d-upakovka/example-pt-br.svg "As medições começam na borda externa da aba de cola. O centro do painel frontal fica a 87 mm dessa borda.")

Com a colocação automática, há uma tentação de tomar o meio de toda a folha. A largura total da tira é de 232 mm. O centro está em 116, a apenas seis milímetros da dobra do lado direito. Quase metade da manchete será ao virar da esquina. Na imagem de perspectiva, parte da parede lateral também é visível, de modo que o erro pode ser tomado por um longo tempo para uma composição ousada.

Verifique onde o programa começa. Na casa de impressão, a aba pode estar à direita, e seu circuito é colocado na direção oposta. Por vezes, o desenho mostra a superfície interna da peça. Peça para marcar o rosto e o topo antes de preparar a textura. Isso é mais curto do que procurar a causa da inscrição do espelho em todas as quatro espécies.

## Descreva a caixa antes de adicionar obras de arte

Comece com o caso sem imprimir. Se você imediatamente pedir uma caixa de chá com ervas, gravação e luz suave estúdio, você terá várias razões para discutir a imagem de uma só vez. Até agora, estamos interessados em saber qual parede é considerada frontal e se ela muda ao editar. Esta é a primeira tarefa do diálogo.

> Coloque uma caixa retangular. A largura da frente é de 70 mm, a profundidade é de 40 mm, a altura do corpo é de 110 mm. Para a amostra, considere a espessura do material como zero. Mantenha os três tamanhos separados. Na parede frontal, coloque um círculo, no triângulo direito, em cima de um pequeno ponto na borda frontal. Mostre a vista diretamente da frente, direita e superior sem redução de perspectiva.

Se o meio trabalha em unidades convencionais, concorda que a unidade é igual a um milímetro, e verificar as proporções. Na vista lateral, o retângulo já deve ser visível. A vista superior tem proporções de sete a quatro. O círculo e o triângulo permitem que você discuta a curva sem confusão em torno da frase "virar à direita". Mostre o lado com o triângulo.

Verifique o modelo com uma edição simples. Aumente a profundidade para 50 mm e peça para sair da parede frontal da mesma forma. A largura da vista de cima permaneceu 70, e sua profundidade aumentou em um quarto. A fachada manteve suas proporções. A forma oval revela a distorção antes de aplicar o [logotipo à embalagem](../logotip-na-upakovke/).

Retorne a profundidade de 40 mm. Salve esta versão separadamente, pelo menos na forma de três imagens assinadas com parâmetros. Em cenas tridimensionais, a câmera muitas vezes ajusta a escala para as dimensões do objeto. Duas caixas da mesma altura em duas imagens diferentes podem ter tamanhos diferentes. Compare-os pela marca de verificação na própria parede.

## Mapear a obra de arte para o rosto correto

Prepare uma imagem do painel frontal a partir do layout de trabalho. Na camada de teste, marque seus quatro cantos com marcas diferentes. Coloque uma linha fina a cinco milímetros da borda esquerda, outra à direita. Cinco milímetros aqui denotam a área que selecionamos para testar a composição. Requisitos técnicos para o pedido de curvas do fabricante.

É conveniente tirar uma foto de 700 por 1100 pixels para o exercício. Em seguida, o milímetro do painel de treinamento corresponde a dez pixels de textura. As linhas estão a 50 pixels de distância das bordas. Estes tamanhos são escolhidos para a conveniência da conta. A resolução do arquivo para produção é acordada separadamente.

> Use o painel frontal inteiramente de canto a canto. Mantenha suas proporções. Se você não puder colocar o arquivo anexado na superfície sem redesenhar, deixe um rosto simples e mostre quatro cantos. Parede frontal, altura total e posição da câmera manter.

Diferentes ambientes para criar modelos volumétricos têm diferentes possibilidades de trabalhar com texturas. Na ausência de uma sobreposição exata, exporte a vista ou tire uma foto, em seguida, insira os gráficos originais em quatro ângulos no editor com uma conversão promissora. Há retângulo suficiente na frente direita. O [guia de mockups](../mokap-logotipa/) mostra como a superfície afeta a aparência do logotipo.

Verifique cada marca de canto. Se um desapareceu, a imagem poderia preencher um avião de poda. Quando ambas as linhas verticais estavam mais longe da borda, os campos provavelmente apareceram em torno da imagem. É necessário corrigir o caminho da imposição agora. Caso contrário, todas as medidas de recuo futuro estarão erradas.

## E se a marca de palavras crescer 10%?

Deixe a palavra ocupar 56 mm de largura, incluindo elementos remotos extremos. No centro do painel frontal à direita e à esquerda permanece 7 mm. O cliente pede para aumentar a palavra, preservando o centro. Multiplique a largura por 1,1 e obtenha 61,6 mm. Metade do restante é de 4,2 mm. Imediatamente duas cartas invadiram a zona de cinco milímetros selecionada.

| Opção | Largura do nome | Margem de cada lado |
| --- | --- | --- |
| Original | 56 mm | 7 mm |
| Aumento de 5% | 58,8 mm | 5,6 mm |
| Aumento de 10% | 61,6 mm | 4,2 mm |
| Largura máxima | 60 mm | 5 mm |

Agora há algo sobre o que falar. Mais de quatro milímetros para dobrar. Como é perigoso ir lá, a impressora dirá. Para avaliar o design, coloque a versão original e a versão com um aumento de 5%. A palavra grande tem ar mais denso perto da esquina. Na prateleira, vários pacotes ficarão de perto, então o vizinho mais próximo da última letra será outro nome.

Faça uma segunda experiência. Imagine que a marca de palavras é deslocada para a direita por 3 mm para dar espaço para um emblema redondo. Depois de aumentar para a direita, haverá apenas 1,2 mm. Mova o centro por mais 2 mm na mesma direção, e a letra extrema irá para a parede lateral em 0,8 mm. Você pode vê-lo no dieline imediatamente. Do lado da publicidade com o lado direito, a palavra ainda pode ser lida.

### E se a dobra sair do lugar?

Cubra um milímetro do painel a partir da dobra direita com uma tira de papel. É uma simulação. Consulte a gráfica sobre a variação prevista na tiragem.

![Duas posições da dobra junto ao final do nome](/assets/blog/claude-3d-upakovka/check.svg "O nome de 58,8 mm termina na marca de 116,4 mm. Sobram 4,6 mm até a segunda dobra.")

A tira começa em 121 mm. O cliente ainda vê todas as letras. Mas combinamos deixar cinco milímetros de fundo mesmo aqui. Faltam 0,4 mm.

Com o centro fixo em 87, a metade direita pode ocupar 121 − 5 − 87 = 29 mm. A largura máxima fica em 58 mm, cerca de 3,6% acima dos 56 iniciais. Leve as duas amostras ao [preparar o logotipo para impressão](../logotip-dlya-pechati/) e decida o que pode mudar, a margem ou as letras.

### Como medir uma carta final inclinada

Suponha que o nome seja digitado em itálico e termine com uma longa cauda de uma letra. O quadro de camada de texto mostra 56 mm. Coloque um guia vertical à direita ao longo de sua fronteira e aumente o zoom. A borda visível da letra pode agir fora do quadro. No cálculo será a borda da impressão, incluindo traço descompactado.

Para uma cópia de controle, faça contornos da inscrição, preservando o original que está sendo editado. Se houver uma cobertura na palavra, leve em conta sua fronteira externa. Coloque dois guias nos pontos extremos visíveis e meça a distância entre eles. Combine o resultado com a régua após a impressão. Quando a borda quase toca a dobra, até mesmo uma pequena discrepância muda a solução.

Deixe a cauda ir além do quadro por 1,5 mm apenas à direita. Com o antigo arranjo da palavra, a indentação esquerda será de sete milímetros, a direita será reduzida para cinco e meio. Agora, um aumento de 5% requer um teste separado. Você pode mover a inscrição para a esquerda, enquanto o equilíbrio visual permite, ou deixar o pino e escolher um rótulo mais curto. Mostre ao cliente um fragmento com uma cauda real de uma letra ao lado da régua. Ele vai ver imediatamente a razão para a restrição.

Se o painel frontal tiver uma imagem da folha, marque separadamente os elementos que podem ir além da borda. Uma meia folha continuando na parede lateral pode fazer parte do projeto. A última letra da classe deve permanecer lida como um todo.

## Quais pontos de vista para mostrar ao cliente

Reúna uma sequência curta. Na primeira imagem, três pacotes ficam perto do espectador. Que os extremos tenham um sabor diferente. Isso simula o bairro na prateleira e ajuda a verificar a qual embalagem uma pequena inscrição na borda pertence. A segunda imagem mostra o lado direito. Aqui você pode ver se um fragmento da carta apareceu do outro lado. O terceiro mostra o pacote de cima em um ângulo como a pessoa vai vê-lo, abrindo a caixa de entrega.

Para cada comparação, registre a câmera e a luz. Peça para alterar apenas o arquivo com a impressão. Segure o guia na extremidade superior das duas opções. Se a segunda linha de amostra caiu, primeiro retorne a mesma escala. Caso contrário, o cliente pode escolher um assunto mais próximo simplesmente porque é mais fácil de considerar.

Há outro ângulo que deve ser deixado para verificação interna. Vire a embalagem com uma costura para si mesmo e feche a tampa. Onde termina o desenho na aba? As duas metades do ornamento se encontraram com uma mudança? Um modelo simplificado com espessura zero é capaz de mostrar a direção da imagem. Quão grosso o papel se dobrará, você saberá quando coletar a amostra.

## Verifique a aba com um protótipo de papel

Imprima a linha de trabalho em uma escala de 100%. Adicione um comprimento de 50 mm fora da peça de trabalho. Primeiro, medi-lo com uma régua. Se acabou por ser 48, o motorista reduziu a página para o tamanho da área impressa. Dois milímetros em um trecho curto é suficiente para derrubar toda a verificação de recuo.

Dobre a folha ao longo das linhas marcadas e fixe a aba com uma fita removível. Abra e feche a caixa várias vezes. Verifique o local onde a borda da tampa passa sobre o nome. Na forma aberta, tudo pode parecer livre, na linha superior fechada se esconderá atrás da língua. Tire uma foto estritamente na frente, colocando a régua ao lado do painel frontal. Envie a tipografia um instantâneo e uma seção do desenho original com a mesma pergunta.

Se houver três sabores no conjunto, cole a inscrição mais longa. Muitas vezes, na primeira amostra, uma "menta" curta é usada e, em seguida, "Lemon vervain" é adicionada. É esta linha que muda a altura do bloco, move a massa do produto para baixo e força o designer a contar o recuo mais uma vez. Escreva uma regra para o próximo gosto. Quantas linhas posso pegar, onde termina a última e quais elementos permanecem no lugar?

Assine quatro paredes em um modelo de papel antes de desmontá-lo. Expanda a folha e tire uma foto do todo. Você receberá um mapa para a próxima versão. Se a caixa aparecer texto em outro idioma, um colega poderá encontrar imediatamente o painel, que estará à direita do rosto, e verificar a direção da leitura da inscrição lateral. Na foto, coloque uma marca curta na borda, que é colada dentro. Caso contrário, no próximo teste, pode estar no topo da impressão.

## O que manter na pasta do projeto

Na pasta, coloque um dieline com o número da versão, painéis planos, vistas de controle e um instantâneo da amostra de papel. Em uma nota curta, ligue as medidas para a solução. Por exemplo, "tomado a largura da palavra 58,8 mm, o centro do painel 87 mm da borda da peça de trabalho, recuo 5,6 mm. Estamos aguardando a confirmação da permissão de dobra.”

Anexe a resposta da gráfica. Até saber a tolerância, marque a versão de 58,8 mm como aprovada só para a tela. Guarde a de 58 mm para o teste em papel.

Peça a um colega que troque a variedade do chá e entregue a vista que tinha o triângulo. Se precisar refazer a caixa, confira quais arquivos pedir para editar a cena.

Salve separadamente o pedido do comprador para tornar a inscrição mais perceptível. Aumentar era apenas uma maneira de alcançá-lo. Se a impressão de luz for perdida na prateleira, altere o contraste de fundo e repita a foto da mesma distância. Compare estes [exemplos de logotipos acessíveis](../dostupnyj-logotip/). A cor às vezes resolve o problema sem perder espaço livre.

Tendo recebido outra bela imagem do modelo, tente devolver esse círculo a ele desde o primeiro passo. Se ele permanece em um círculo, as marcas estão nos cantos, e a fachada se encaixa nas proporções originais, você pode discutir a próxima edição com o conhecimento do que exatamente mudou nele.

[Encontre um logotipo redondo para conferir as proporções](../../logos/)