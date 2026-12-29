---
title: Fontes variáveis para sites e logotipos. Como ajustar peso e largura
description: Explore os eixos wght, wdth e opsz, configure a fonte no CSS e teste as quebras de linha no celular. Calcule quando um único arquivo economiza dados.
tags: Tipografia, Fontes variáveis, Web
---
O título “Exposição de ilustração de livros” cabia em duas linhas. Um editor acrescentou “japonesa” e empurrou a última palavra para uma terceira linha. O designer quer letras um pouco mais estreitas com a mesma altura. Se a fonte tiver um eixo de largura, um ajuste resolve. Se só o peso variar, a indicação “Variable” ao lado do nome da fonte não vai ajudar.

Uma fonte variável armazena vários desenhos de letras em um arquivo, juntamente com os dados que um programa usa para construir estilos intermediários. O designer de tipos decide quais mudanças estão disponíveis. Vamos ler essas configurações, escolher valores para um site de exposição e dar a um desenvolvedor o que eles precisam para reproduzir o resultado.

## Por que o peso 525 cabe entre Regular e Bold

Um designer que trabalha com arquivos estáticos pode receber Regular no peso 400 e Bold em 700. Eles gostariam de enfatizar apenas um pouco mais pesado do que a cópia do corpo. Eles poderiam procurar um estilo médio separado ou tentar outra maneira de chamar a atenção. Com um eixo de peso variável que varia de 300 a 800, eles podem tentar 500, 525 e 550 sem trocar de arquivo.

Compare esses três valores na linha "Admissão por convite". Olhe para cartas com aberturas estreitas para ver se ainda há espaço entre os traços. Em palavras com linhas verticais consecutivas, verifique com que facilidade você pode distinguir letras adjacentes. Em seguida, reduza o texto para o tamanho de uma legenda de foto. Uma diferença que você mal notou em um pôster pode ser decisiva em pequenos textos.

![Ag com pesos 400, 525 e 700](/assets/blog/variativnye-shrifty/example.webp "Compare os espaços internos das duas letras. As três amostras usam o mesmo tamanho de fonte.")

O software calcula o design intermediário usando dados na fonte. Adicionar um contorno às letras existentes produz um resultado diferente. A borda externa cresce em todas as direções e dentro dos espaços encolhem. Um designer de tipo variável pode ajustar traços horizontais e verticais de forma diferente e alterar o espaçamento e os detalhes individuais. É por isso que duas fontes definidas para 525 podem parecer bastante diferentes em peso.

## Quais eixos procurar na descrição de uma fonte

Cada eixo tem uma tag curta de quatro caracteres. É útil quando o editor usa uma etiqueta traduzida, a descrição da fonte diz Largura e seu desenvolvedor pede a faixa `wdth`. Comece com cinco tags no [guia de fonte variável](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Fonts/Variable_fonts).

| Eixo | O que muda | Onde testar |
| --- | --- | --- |
| `wght` | Peso do curso | Copy e ênfase em um parágrafo |
| `wdth` | Largura das formas de letras | Um nome longo em um cartão estreito |
| `opsz` | Tamanho ótico, um design adequado a um tamanho de texto específico | Uma frase em uma legenda e um cabeçalho grande |
| `slnt` | ângulo de inclinação | Projetando partes de cartas vizinhas |
| `ital` | Escolha de estilos retos e itálicos | Letras minúsculas em uma citação |

Compare as duas últimas linhas. Uma carta inclinada pode manter sua construção original. Em itálico, um designer pode desenhá-la de maneira diferente. Coloque as formas vertical e itálica de minúscula cirílico t ao lado um do outro em uma fonte com suporte cirílico. Verifique a parte superior e conte os traços verticais. Algumas famílias mudam a forma em si, outras apenas a inclinam.

Um arquivo específico pode ter apenas um ou dois eixos. Por vezes, os estilos eretos vêm num arquivo e os itálicos noutro. Parâmetros personalizados também são possíveis. Por exemplo, um eixo poderia ajustar a redondeza do canto. Grave sua etiqueta sensível a maiúsculas e verifique os limites com a fundição tipo. Transferir valores de outra fonte simplesmente porque os rótulos correspondem pode ser arriscado.

## O que testar no site de uma exposição

Suponha que tenhamos uma fonte experimental com pesos de 300 a 800 e larguras de 80 a 110 por cento. O designer também forneceu dimensionamento óptico para o estilo vertical. O itálico vem separadamente. Estas são suposições para este exemplo. Verifique os intervalos do seu próprio arquivo e confirme se a licença cobre o uso do site antes de tentar essas configurações.

Crie uma página com cópia de exposição real. Pegue um título curto, "Livro", a longa "Exposição da Ilustração de Livro Japonesa", sobrenome de um artista hifenizado, datas e preços de ingressos. Inclua a legenda "Etching, paper, 1968", uma descrição da galeria e um botão "Comprar bilhete". Para a versão russa, inclua um nome com a letra cirílico yo, um sinal de rublo e um número de galeria com o sinal numero. É fácil perder esses caracteres se você olhar apenas para os espécimes latinos do fornecedor.

Escolha três papéis. Para a descrição da galeria comece com 400, para o botão 550 e para o título 680. Mantenha a largura usual de 100% por toda parte. Coloque cópias largas e estreitas da mesma página lado a lado. Compare-os na escala que os visitantes lerão. É difícil julgar traços finos de uma captura de tela ampliada.

Veja a cópia do corpo primeiro. Se os visitantes não conseguem distinguir o tempo de tour destacado, eleve seu peso de 550 para 600 e olhe para o parágrafo inteiro novamente. O tempo deve ser fácil de detectar sem atrapalhar as palavras ao redor. Depois de encontrar um par viável, experimente-o também na legenda do ticket. Isso indica se a página precisa de um quarto estilo.

## Como encaixar um título longo sem prejudicar a leitura

Agora restaure a palavra "japonês". Na tela larga o cabeçalho parece natural. Em um telefone, "Ilustração" ocupa uma terceira linha. Verifique se isso é realmente um problema. Pode haver espaço no cartão para uma pausa significativa de três linhas que é mais fácil de ler do que duas linhas apertadas.

Faça mais dois cartões estreitos com o mesmo tamanho da fonte. Defina o primeiro a 95% de largura e o segundo a 90. Deixe o espaçamento entre letras sozinho. No site russo, olhe para as letras com vários caules verticais e pares onde os traços vizinhos podem se fundir. Se as lacunas finas desaparecerem, mova-se para trás alguns passos. O controle deslizante segue os desenhos do designer do tipo. Escalar uma imagem finalizada horizontalmente mudaria as proporções de cada golpe.

Uma largura de 90% não garante que uma linha de 300 pixels ocupará exatamente 270 pixels. Seu comprimento depende das letras, suas combinações e espaçamento. Meça o resultado em um navegador. Se você tiver duas linhas apenas quando o cartão tiver exatamente 320 pixels de largura, torne-o um pouco mais estreito. Um ícone favorito pode aparecer ao lado do texto ou o usuário pode ampliá-lo. Deixe espaço para mais embrulho.

Vamos gravar uma escolha para o exemplo. Vamos manter o título longo em 95% em cartões estreitos e permitir três linhas. A página larga mantém sua largura regular. A palavra curta "Livro" permanece intocada. Um valor intermediário veio útil sem reduzir a altura das letras, mesmo que reconsideramos o objetivo original de duas linhas.

## Como passar os ajustes para o CSS

O desenvolvedor precisará do arquivo de fonte da web, sua versão e os intervalos na descrição. Aqui está uma declaração de exemplo para o nosso estilo vertical hipotético. Substitua o nome e o caminho da sua própria família.

```css
@font-face {
  font-family: "Exhibit";
  src: url("/fonts/exhibit.woff2") format("woff2");
  font-style: normal;
  font-weight: 300 800;
  font-stretch: 80% 110%;
  font-display: swap;
}

.exhibit {
  font-family: "Exhibit", sans-serif;
  font-weight: 400;
  font-optical-sizing: auto;
}

.exhibit-title {
  font-weight: 680;
  font-stretch: 100%;
}

.exhibit-card-narrow .exhibit-title {
  font-stretch: 95%;
}
```

A classe `exhibit` vai para a seção de exposição geral com o título dentro. O cartão estreito precisa de um elemento pai com a classe `exhibit-card-narrow`. Com esta configuração o designer decide quais cartões mudam de largura. Carregar a fonte por si só não fará com que as letras respondam ao tamanho da tela.

A declaração `@font-face` diz ao navegador quais valores o arquivo pode fornecer. As regras abaixo escolhem configurações específicas para o texto. Se você declarar apenas 400, o navegador recebe informações diferentes sobre as capacidades da família. Quando um controle deslizante funciona em um editor, mas todo o texto do site se parece, compare essas linhas e o nome do arquivo carregado primeiro.

As propriedades ordinárias do CSS são convenientes para parâmetros comuns. A propriedade do nível inferior do `font-variation-settings` é útil para eixos personalizados. Se a mesma regra inclui `font-weight: 680` e `font-variation-settings: "wght" 400`, você atribuiu valores conflitantes a um eixo. Remova a segunda declaração e verifique se a configuração de peso comum entra em vigor.

Verifique mais um caso. Um editor arrojou uma única data dentro da seção. Os estilos de cabeçalho permanecem os mesmos, mas a passagem enfatizada tem seu próprio peso. Selecione a data em si e compare suas configurações com a palavra vizinha. Adicione uma regra separada para ênfase nos títulos, se necessário. Em seguida, abra um parágrafo regular com uma data em negrito e verifique se a mudança para texto grande deixou o pequeno tipo sozinho.

## Por que o tamanho óptico importa mesmo depois de definir o tamanho da fonte

Pegue uma legenda curta abaixo de uma impressão e um título de galeria. Coloque-os juntos e amplie temporariamente uma captura de tela da legenda até a altura do título. Com um eixo `opsz`, o texto menor pode ter aberturas mais amplas, traços finos mais fortes ou mais espaço entre as letras. Os detalhes dependem do tipo de letra.

A propriedade `font-optical-sizing: auto` permite que o navegador escolha o dimensionamento óptico com base no tamanho do texto quando a fonte fornece esse eixo. Compare com `none`. Se não notar diferença, verifique se há o eixo no arquivo carregado e veja se alguém o corrigiu manualmente. Leia a legenda em um telefone em escala normal. Mantenha o dimensionamento automático se letras pequenas lerem claramente e o embrulho ainda funcionar.

## Quando um arquivo reduz o peso da página

Vamos usar tamanhos de arquivo hipotéticos para ver o que medir em seu projeto. Digamos que um estilo estático reto leva 32 KB, outro 34 KB e um terceiro 36 KB. Isso é 102 KB juntos. Um arquivo variável com os mesmos caracteres leva 78 KB. Se a primeira página usa todos os três estilos, você salvar 24 KB em arquivos de fonte.

Agora o visitante abre uma página com um parágrafo que requer apenas o primeiro arquivo. A escolha muda. A versão estática precisa de 32 KB, a variável 78 KB. A diferença de 46 KB agora favorece a versão estática. Se o cronograma usar citações em itálico, adicione itálico à opção relevante. Compare os mesmos scripts, formatos e conjuntos de caracteres.

Verifique o cálculo no painel de rede das ferramentas de desenvolvimento do seu navegador. Abra a página com um cache vazio, filtre fontes e registre os dados transferidos. Repita na página do bilhete e ao mover-se entre galerias com o cache habitual. Também observe como o cabeçalho se envolve após o carregamento. Nosso artigo sobre [design de web de menor impacto](../ekologichnyj-veb-dizajn/) abrange outras maneiras de reduzir downloads.

## Como descobrir por que a fonte sumiu no celular

Um caso particularmente enganoso é quando o título da exposição em inglês corresponde ao design e o russo de repente parece mais amplo. Ambos os elementos especificam a mesma família. Selecione o texto russo em si nas ferramentas de desenvolvimento e veja qual fonte o navegador realmente renderizou para esses caracteres. A família solicitada pode diferir do arquivo que fornece uma carta específica.

Imagine que o fornecedor preparou arquivos separados em latim e cirílico. O desenvolvedor incluiu um para economizar largura de banda. A página do espécime continha apenas letras e números em latim, então o erro surgiu com os títulos reais. Verifique o segundo arquivo e teste novamente com a palavra russa para "exposição", um sobrenome e um preço. Por vezes, um sinal de rublo sozinho dá a fonte de fallback.

Outra causa aparece em uma conexão lenta. Enquanto a fonte principal carrega, o navegador pode exibir um fallback. Letras mais largas fazem o cabeçalho ocupar três linhas no início, depois encolher para duas e mudar o botão abaixo dele. Abra a página com o estrangulamento da rede e grave a tela. Toque devagar e anote a posição do botão antes e depois da troca.

Compare famílias de fallback no título mais longo e escolha uma com um comprimento de linha mais próximo e altura da letra. Tente reservar espaço para outra linha sob o título. Em seguida, amplie o texto no navegador novamente e verifique se o preço e o botão permanecem disponíveis. Se você teve que cortar o título para corrigir o problema, revise o layout do cartão.

Se tudo o que você tem da exposição anterior é uma foto do pôster, tente [identificar a fonte de uma imagem](../kak-uznat-shrift-logotipa/). Uma correspondência próxima em formas de letras não lhe dirá qual arquivo o designer usou. Pergunte pela versão e configurações do eixo.

## O que preservar no logotipo e o que registrar no guia

Para a exposição, você pode definir o nome curto na mesma família, escolher um peso exato e ajustar o espaçamento entre letras individuais. Mantenha um original com texto editável. Para uma [marca tipográfica](../wordmark-logo/) estática, faça uma cópia com letras delineadas. Depois de converter as letras em caminhos, os controles deslizantes de fonte não se aplicam mais a essa cópia.

Para uma [marca dinâmica](../dinamicheskij-logotip/), decida quais parâmetros podem mudar. Em uma sequência de título de exposição, as letras podem se expandir de 95 para 105 por cento com um peso constante. Verifique ambas as extremidades, quadros intermediários e uma versão fixa. No ponto mais largo a última letra deve permanecer no quadro. Salve um desenho aprovado para o cartaz impresso.

No [sistema de design da marca](../dizajn-sistema-brenda/) mantenha o título longo original, as configurações para as duas larguras do cartão, tamanho da fonte, altura da linha e uma captura de tela do resultado. Adicione o nome do arquivo e a versão. O próximo designer pode abrir a página, inserir um novo título de exposição e ver qual propriedade mudar se uma palavra acabar na terceira linha novamente.