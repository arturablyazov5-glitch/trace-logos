---
title: Como colocar um logotipo no QR Code e testar a impressão
description: Crie um QR Code simples e outro com a marca, calcule as margens em milímetros e teste em celulares para descobrir por que a leitura falha.
tags: QR Code, Branding, Tutorial
---
Guarde uma cópia do QR Code antes de incluir o logotipo. Imprima o quadrado original ao lado da versão com a marca, ambos no mesmo tamanho. Se a câmera tiver dificuldade para ler o cartão, as duas amostras vão mostrar rapidamente se é melhor reduzir a marca ou investigar a impressão.

Suponha que você esteja preparando um cartão de visita para um expositor. Alguém no estande quer abrir o catálogo de produtos e salvar um link. Há espaço para um quadrado medindo 24 milímetros de cada lado na parte de trás do cartão. O organizador quer o emblema da oficina no centro. Vamos seguir este exemplo de escolher um URL para aprovar o arquivo. Todas as dimensões referem-se a este cartão particular.

:::note Escolha primeiro o lugar da marca
A opção de impressão mais previsível mantém o código intacto. Coloque o emblema acima da legenda fora da margem clara. Se o cliente quiser dentro da grade, prepare essa versão para comparação e mantenha a primeira disponível.
:::

## O que codificar para caber em um cartão de visita

Comece em um telefone. Abra a página do catálogo sem entrar e tente encontrar o produto em exibição. A equipe de vendas pode ter enviado um link geral da loja com a coleção relevante cinco páginas dentro. Peça um link diretamente para a coleção. Agora você pode testar a legenda "Ver a coleção de iluminação" literalmente.

Cole a URL completa, incluindo HTTPS, no campo de link. Verifique se há um espaço de fuga, um parêntese de fechamento de um e-mail ou um período copiado de uma frase. Antes de gerar a imagem, abra o endereço colado novamente em uma janela separada. Grave a string exata ao lado do nome da arte na folha de trabalho da impressora.

Uma URL longa com parâmetros de campanha pode exigir uma grade mais densa. Se a oficina tiver um site, discuta um caminho curto em seu próprio domínio. Abra a seção diretamente ou redirecione para a URL longa. No segundo caso, teste os dois endereços. Quem gerencia o site precisa saber onde os visitantes devem ir depois que a exposição terminar.

Um link curto de terceiros introduz uma dependência desse serviço. Leia os termos que se aplicam após o período de teste e verifique qual domínio uma câmera exibe antes de abrir o link. O conteúdo de um código estático impresso permanece o mesmo. O controle do endereço de destino permite que você altere a página mais tarde.

vezes um visitante precisa do número de telefone do fabricante no local, em algum lugar com internet não confiável. Considere imprimir o número como texto comum. Você poderia codificar um cartão de contato diretamente no código QR, caso em que comparar a nova densidade da grade e verificar como diferentes telefones interpretam os campos de contato. Para a nossa exposição, manteremos o link de coleta e imprimiremos um endereço curto ao lado.

Organize os detalhes de contato na parte de trás e imprima [o cartão de visita no tamanho real](../logotip-dlya-vizitki/). Mantenha um endereço curto ao lado da praça para que um visitante possa digitá-lo em um navegador de desktop.

## Como obter dois arquivos comparáveis

Para um teste, use um gerador que aceite sua própria imagem e exporte SVG, como [QRCode Monkey](https://www.qrcode-monkey.com/). Escolha URL, cole o endereço, mantenha os quadrados pretos em branco e crie o primeiro código. Faça o download, abra-o fora do gerador e leia-o com uma câmera. Compare o endereço exibido com o briefing.

Prepare um símbolo compacto. Uma marca tipográfica completa com um pequeno slogan teria espaço para apenas alguns traços no centro do código. Veja como um [símbolo difere de um logotipo completo](../vidy-logotipov/) ou compare versões no [catálogo](../../logos/). Para a oficina, vamos tomar uma silhueta lâmpada simples sem letras, corda pendurada ou raios finos de luz.

![O mesmo QR Code antes e depois de incluir um símbolo no centro](/assets/blog/qr-kod-s-logotipom/example.webp "Ambos levam à página inicial do Trace Logos. Faça a leitura à mesma distância e depois afaste a tela.")

Se o gerador permite que você escolha a correção de erro, defina-o como H para o experimento de sobreposição antes de salvar qualquer amostra. Se a configuração estiver oculta, verifique a documentação para o modo usado quando um logotipo é adicionado. Você não pode assumir que cada aplicativo escolhe automaticamente H. Para uma comparação precisa, comece com um código salvo em um nível conhecido e duplique-o em um editor.

Adicione o logotipo através da seção Adicionar imagem do logotipo ou coloque-o sobre a grade em uma camada separada na cópia. Olhe sob as partes transparentes do desenho. Se os quadrados pretos mostrarem entre os traços da lâmpada, tente um suporte leve. Ao avaliar a cobertura, conte todo o suporte para sua borda externa, incluindo margens brancas no arquivo original.

Empilhe as duas exportações e alterne a camada superior. As grades fora do emblema devem corresponder se você quiser testar o desenho sozinho. Um gerador pode escolher um novo arranjo de células escuras ao criar o segundo código. Ambos podem armazenar a mesma URL. Para um teste controlado, retorne a uma cópia da primeira exportação e compare versões com o mesmo padrão.

## Por que não dá para cobrir um quarto do quadrado

Cada quadradinho da grade se chama módulo. O leitor localiza o padrão, determina a posição da grade e lê os valores dos módulos. O QR Code inclui informações extras para recuperar dados. A correção de erros Reed–Solomon trabalha com grupos de bits chamados palavras de código. Cada palavra de código do QR Code contém oito bits.

Na sua [explicação de correção de erro](https://www.qrcode.com/en/about/error_correction.html), o desenvolvedor do formato dá números aproximados em relação ao número total de palavras-chave. Use-os para comparar os níveis ao escolher as configurações do gerador.

| Nível | Percentual aproximado de palavras de código recuperáveis |
|---|---|
| L | 7% |
| M | 15% |
| Q | 25% |
| H | 30% |

O mesmo quadrado branco pode cobrir vários bits de uma palavra-chave ou partes de toque de diferentes. A posição importa. Partes da grade também ajudam a câmera a localizar o código e interpretar sua estrutura. Uma falha nesse estágio pode parar o scanner antes que ele possa usar os dados de recuperação.

:::warning Porcentagens não definem o tamanho do logotipo
Um apoio que cobre um quinto da largura e um quinto da altura ocupa um vigésimo quinto da área, ou 4%. Subtrair quatro de trinta não lhe diz nada sobre a capacidade de correção de erro restante. Mesmo uma medição exata da área responde apenas a uma pergunta geométrica.
:::

Preservar os três grandes quadrados de canto e as tiras de luz ao redor deles. Mantenha as células alternadas entre os marcadores intactas. Procure pequenos quadrados de alinhamento dentro do campo. O número e as posições dependem da versão, portanto, até mesmo o centro geométrico pode ser ocupado. Se você não tiver certeza de quais partes são padrões funcionais e quais carregam dados, coloque o logotipo fora.

Correção mais alta leva espaço. Movendo-se de M para H para um URL pode aumentar o número de células. Em uma área fixa em um cartão de visita, que torna cada célula menor. Compare ambos os códigos simples no papel antes de adicionar artes. Por vezes, encurtar um endereço por alguns caracteres ajuda mais se isso permitir uma versão menor.

## Como converter módulos em milímetros

Os códigos QR padrão vêm em [40 versões](https://www.qrcode.com/en/about/version.html). O primeiro tem 21 módulos de cada lado, cada versão subsequente adiciona quatro e o último tem 177. Esses números excluem a margem clara. As [instruções de tamanho](https://www.qrcode.com/en/howto/code.html) especificam uma tira vazia com pelo menos quatro módulos de largura nos quatro lados.

Suponha que o gerador tenha produzido a versão 3. A grade tem 29 células de diâmetro. Adicione quatro à esquerda e outros quatro à direita. Isso dá 37 módulos em toda a largura. Divida os 24 milímetros disponíveis por 37. Cada célula mede aproximadamente 0,649 milímetros. A faixa branca de cada lado terá cerca de 2,59 milímetros de largura.

Vamos verificar o cálculo ao contrário. Se a impressora propõe um módulo de 0,6 milímetros, todo o quadrado com margens levará 22,2 milímetros. Isso deixa outros 1,8 milímetros em nossa área. Centrando-se dá 0,9 milímetros de cada lado além da margem necessária. Deixe esse espaço vazio até que você tenha concordado em cortar tolerâncias.

Agora imagine a versão 6 com uma grade 41 × 41. No mesmo tamanho do módulo de 0,6 milímetros a largura total chega a 49 × 0,6, ou 29,4 milímetros. A parte de trás do cartão não tem muito espaço. Você poderia recuperar algum espaço da legenda, encurtar o URL e verificar a nova versão ou discutir células menores com a impressora. Estender o código em um eixo transformaria as células em retângulos.

### Como saber se o gerador incluiu as margens

Abra a exportação em um fundo de editor cinza. Selecione todo o objeto e compare seus limites com os cantos dos grandes quadrados pretos. Se a caixa de seleção seguir as bordas pretas externas, o arquivo pode não ter a margem clara. Meça-o você mesmo. Se houver transparência em torno do padrão, certifique-se de que o cartão acabado tenha uma superfície de luz simples por baixo.

Para uma amostra raster, use um número inteiro de pixels por célula. Em dez pixels por módulo, esses mesmos 37 módulos precisam de um PNG 370 pixels de largura, incluindo margens. Zoom em e inspecionar as bordas da célula. Ao compartilhar artes em um bate-papo, envie-o como um documento para preservar o arquivo original. Nossa comparação de [PNG e JPG](../png-ili-jpg-chto-luchshe/) explica as diferenças de compressão de imagem.

## Como distinguir um problema de impressão de uma falha de design

Salve uma versão colorida como um terceiro arquivo. Mantenha o fundo branco e substitua o preto por uma cor de marca escura. Se você quiser amarelo pálido, use-o para a lâmpada ou um cabeçalho fora do campo. Verifique a impressão sob a iluminação que você terá no stand. Observe como você pode ver claramente os limites enquanto inclina um cartão brilhante ligeiramente.

Se você substituiu células quadradas por pontos redondos, volte um passo atrás e imprima uma amostra separada com pontos como a única mudança. Em larguras iguais, um círculo inscrito cobre menos área do que um quadrado. Em pequenas impressões, as lacunas entre os pontos podem mudar substancialmente. Uma comparação com os quadrados pretos mostra se vale a pena manter o detalhe.

:::danger Confira o arquivo final
Abra o PDF exato aceito pela impressora. Verifique se o suporte do emblema sobreviveu à exportação e se as marcas de colheita ou uma legenda não se moveram para a margem branca. Obtenha uma prova no tamanho da produção com o mesmo acabamento. Cobrir o segundo código com uma folha opaca durante a digitalização ou o telefone pode escolher a amostra vizinha.
:::

Pegue dois telefones diferentes e use suas câmeras embutidas. Para cada amostra, tente uma distância normal de leitura do cartão de visita, em seguida, um ângulo e uma sombra. Aponte a câmera para longe entre as tentativas. Registre se o endereço apareceu na primeira tentativa, se você teve que mover o cartão e se a seção correta foi aberta. Registre o reconhecimento e o carregamento do site separadamente.

Se ambas as amostras trabalharem em um monitor e falharem no papel, inspecione o tamanho físico, a propagação da tinta e o brilho. Se a versão simples na mesma folha ler de forma consistente, restaure as células quadradas e encolha todo o suporte do emblema. Se o reconhecimento for imediato, mas a página solicitar uma senha, alerte o proprietário do catálogo.

Concordar sobre quantas tentativas são suficientes antes de rever os resultados. Para uma demonstração de stand, a equipe pode exigir três varreduras consecutivas bem-sucedidas em cada um dos dois telefones sob iluminação comum. Essa é uma condição de teste interno. Não pode garantir o desempenho em todas as câmeras. Para rotulagem obrigatória legível por máquina, obtenha os requisitos aplicáveis e o procedimento de teste do operador do sistema.

### Como interpretar um teste ambíguo

Imagine o registro de teste. Perto de uma janela, ambos os telefones imediatamente encontraram o endereço em todos os três cartões. Sob uma lâmpada, o primeiro telefone precisava de três tentativas de ler o quadrado liso e o segundo nunca exibiu um link. Assim que alguém virou o cartão, ambos reconheceram a versão com um logotipo. É tentador concluir que o emblema melhorou o resultado. Mas o brilho se moveu ao mesmo tempo que a arte mudou.

Coloque uma folha na mesa com marcas para os cantos do cartão. Troque amostras uma de cada vez, mantendo o telefone e a lâmpada em posição. Peça à impressora uma folha idêntica antes de envernizar. Se a falha ocorrer apenas no brilho sob luz direta, discuta uma área fosca em torno do código e peça uma nova prova com esse acabamento. É improvável que a reformulação da lâmpada dentro da praça ajude neste experimento.

Mantenha resultados inconvenientes no log também. Suponha que o segundo telefone reconheça o endereço facilmente de perto, mas procure por foco quando o cartão estiver debaixo de vidro no balcão. Faça um sinal ampliado separado para o contador e teste-o de onde os visitantes estão. O cartão portátil e o sinal de exibição terão tamanhos diferentes com o mesmo link.

## O que guardar na pasta do projeto

Salve o URL original, código simples, versão aprovada com o logotipo e uma foto da prova ao lado de uma régua. Grave a versão da grade, o nível de correção conhecido, a largura total, incluindo margens e a data em que você verificou o link. Se alguém mais tarde pedir para você alterar a URL codificada no padrão, faça um novo par de amostras. Mesmo uma pequena edição muda o padrão sob o emblema.

Para o cartão de visita em nosso exemplo, execute o teste final no stand. Entregue o cartão a alguém que não estava envolvido e peça-lhes para encontrar a lâmpada em exibição. Se eles abrirem a coleção e salvarem a página certa, o cartão está pronto para aprovação. Um frasco ou saco levanta outra pergunta. Cobrimos superfícies curvas, costuras próximas e rótulos de ação em nosso guia para [códigos QR em design de embalagens](../qr-kod-v-brend-dizajne/).