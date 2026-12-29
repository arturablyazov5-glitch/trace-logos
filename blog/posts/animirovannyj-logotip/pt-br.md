---
title: Logotipos animados — quando você precisa de um, os formatos e como não exagerar
description: Seu logotipo precisa de animação — os cenários onde ele funciona (splash, introdução, histórias), os formatos (Lottie, SVG, GIF, vídeo) e as regras de bom movimento de logotipo.
tags: Animação, Logotipos, Desenho
---
Logotipos começaram a se mover em todos os lugares. Uma marca se reúne de traços em uma introdução de vídeo, pulsa no tela de um aplicativo, ondas em uma história. Animação tornou-se um capítulo quase obrigatório nos livros de marcas de grandes empresas e uma fonte de dor para todos os outros: comissionando-o é caro, e nenhuma referência bonita diz-lhe se vai dar certo. A resposta é mais simples do que parece, e se baseia em uma pergunta: o espectador tem uma pausa neste momento. Onde o usuário já está esperando, movimento preenche tempo vazio e trabalha para a marca. Onde eles estão ocupados, distrai. A partir daí seguir os cenários, os formatos e as regras de bom movimento.

:::note TL;DR
A animação do logotipo compensa em **quatro cenários**: telas de apresentação, apresentações de vídeo e outros, histórias, carregadores. Todos eles compartilham uma pausa que o espectador iria passar de qualquer maneira. Formatos por propósito: **Lottie** para os sítios e aplicações (luz, vector), **vídeo** para clipes, **GIF** A fórmula para um bom movimento: 1-3 segundos, um playthrough, aterrissagem na marca estática canônica.
:::

## Onde a animação compensa

Os quatro cenários de trabalho diferem em detalhe, mas uma coisa os une: em todos eles o espectador já está em pausa.

- **Tela de abertura da aplicação.** Carregar leva um segundo ou dois independentemente, e uma marca animada gira que forçou pausa em um momento marcado.
- **Apresentações de vídeo e outros.** [YouTube](../../logos/media/youtube/) clipes, anúncios, webinars: 1-2 segundos de animação de marca se tornaram um padrão da indústria, enquanto uma imagem estática no final de um clipe parece barata.
- **Histórias e filmes.** Em uma alimentação em movimento, uma marca estática perde a competição de atenção com seus vizinhos, e um logotipo leve revela que mantém o nível.
- **Carregadores e micro-interações.** Um marcador de marca em vez do bufo de estoque é onde a marca vive dentro do produto, e o usuário está esperando no servidor de qualquer maneira.

## Onde fica no caminho

Remova a pausa e a mesma animação começa a trabalhar contra você.

**Cabeçalho do site.** Um logotipo em movimento permanente no canto atrai a atenção para longe do conteúdo que a pessoa veio para. Uma animação discreta na carga da página ou pairar é aceitável; depois disso, quietude.

**Impressão, sinalização, documentos.** O meio fisicamente não pode se mover, mas "logo animado em todos os lugares" aparece em resumos regularmente, e o cliente fica mais tarde surpreso com uma linha separada na estimativa.

**E-mail.** Animação em uma assinatura significa um GIF: peso extra, ruído visual e uma grande chance do cliente de e-mail mostrar apenas o primeiro quadro.

Um caso limítrofe são banners e apresentações em telas de exposição. Formalmente, o espectador passa sem nada para ocupá- los, mas eles também não têm pausa: o tela capta a sua visão periférica por alguns segundos. O que funciona aqui é um loop lento sem movimentos afiados, legível a qualquer momento. Uma animação com um começo e um fim é algo que um espectador simplesmente nunca apanha na íntegra.

A divisão entre "onde esperam" e "onde estão ocupados" também define os requisitos para o movimento em si.

## As regras de boa ação

1. **A animação revela a marca.** As melhores animações de logotipos atuam no significado do símbolo: uma seta voa, um círculo fecha, uma letra se reúne de traços. Acenando e girando adicionar ruído e não dizer nada sobre a marca.
2. **1-3 segundos.** Mais tempo, e o usuário começa a esperar, e esperar nunca é perdoado. Para salpicos e introdução do doce lugar fica em torno de 1,5 segundos.
3. **Uma jogada.** Uma animação de loop à vista de todos torna-se irritante. Um loop só é aceitável em carregadores, onde significa honestamente "trabalhar".
4. **A última moldura corresponde ao cânone.** Animação sempre cai na versão da marca descrita na diretriz; por que o cânone permanece intocado é coberto no artigo [em livros de marcas](../chto-takoe-brendbuk/).
5. **Respeite o sistema vestibular.** Flashes afiados e tremores estão fora, e em sites honra `prefers-reduced-motion`: alguns usuários deliberadamente desligam animações e precisam de um retrocesso estático.

## Formatos: o que encomendar e onde usá-lo

| Formato | O que é isso? | Onde | Peso |
| --- | --- | --- | --- |
| Lottie (JSON) | animação vetorial de After Effects | sites, aplicativos | muito leve |
| SVG + CSS/JS | animação direita no código | sites | luz |
| MP4/MOV | vídeo (MOV carrega transparência) | clipes, apresentações | média |
| WebM | vídeo com canal alfa para a web | sites, inserções de fundo | média |
| GIF | raster frame-by-frame | mensageiros, legado | pesado |

**Lottie** tornou-se o padrão de fato para animação de produto: o designer constrói o movimento em After Effects, o plugin Bodymovin exporta JSON, o desenvolvedor liga um jogador. Vetor, peso insignificante e controle de código — velocidade, início no evento, parar no último quadro.

**Animação SVG** Se adapta a casos simples num site. Revela, traça e preenche animado com CSS simples dentro do vetor que você já tem; como SVG é construído internamente é coberto em [incorporar SVG em um site](../kak-vstavit-svg-na-sajt/). Sem dependências, sem jogadores.

**Vídeo (MP4, MOV, WebM)** Se você precisa de transparência, peça MOV com um canal alfa (ProRes 4444) para edição, ou WebM para a web.

:::warning Sobre o GIF especificamente
O GIF fisicamente não consegue fazer transparência parcial: um pixel tem uma cor ou não. Daí a franja suja ao longo das bordas da marca em qualquer fundo diferente daquele contra o qual o GIF foi renderizado. Adicione 256 cores e peso indecente do arquivo. Use o GIF apenas onde nada mais funciona e o torne para uma cor de fundo específica.
:::

## Como preparar o arquivo fonte para um designer de movimento

O formato de saída é escolhido, mas a qualidade da animação é decidida anteriormente, na entrada. Um designer de movimento trabalha com o seu arquivo vetorial, e a estimativa depende diretamente de como esse arquivo é construído.

A principal exigência: **a marca deve ser dividida em camadas**. Um logotipo desabou em um único `path` por Flatten resiste à animação, porque não há nada para mover, e o designer terá que redesenhar os contornos do zero, que é faturado separadamente. [Figma](../../logos/design/figma/) e veja o painel de camadas. Separar elementos da marca significa que o arquivo está pronto. Um único objeto significa que você precisa de uma fonte melhor.

Os detalhes poupam tempo. Converta o texto em curvas para evitar que outro computador substitua a fonte. Dê nomes úteis às camadas. “Seta”, “círculo” e “letra Я” dizem mais que “Caminho 47”. Remova os objetos ocultos e as máscaras de recorte que sobraram antes de levar o arquivo para o After Effects. Eles reaparecem e atrapalham a montagem.

E verifique o básico: animação precisa de um **vetor** fonte. Você não pode construir movimento a partir de um JPG; que precisa [conversão para vector](../kak-perevesti-logotip-v-vektor/) Primeiro.

## Cinco erros que você percebe imediatamente.

As regras acima descrevem como deve ser feito. Na prática, os clientes repetem o mesmo conjunto de erros, e todos eles crescem de querer mais para o mesmo dinheiro.

**Animação em lugar de uma marca.** O logotipo é desenhado "para movimento" desde o início, e ele desmorona quando estático. No entanto, a maioria das impressões de marca permanecem estáticas — cartões de visita, documentos, o cabeçalho do site, imprimir. Assim, a marca vem em primeiro lugar eo movimento para ele em segundo lugar.

**Demasiada de uma vez.** As letras voam de diferentes direções, a marca gira, os pulsos de fundo. A atenção espalha e o espectador não se lembra de nada. Um movimento por animação lê melhor do que três.

**Animação mais longa do que o conteúdo.** Uma introdução de dois segundos antes de um clipe de quinze segundos come um sétimo do tempo de execução. Formatos curtos obter sua própria versão encurtada meio-segundo.

**Sem recuos estáticos.** Um e-mail, um PDF, um relatório impresso e um usuário com `prefers-reduced-motion` Se o primeiro quadro estiver vazio, eles não vêem nada.

**Um arquivo para cada meio.** Um MP4 pesado é lançado na apresentação, no site e no aplicativo. Cada meio precisa de seu próprio formato a partir da tabela acima, razão pela qual o resumo especifica um pacote de exportações.

## O que custa e o que colocar no resumo

O mercado está em camadas, tal como o mercado de logotipos em si; cobrimo-lo em [quanto custa um logotipo](../skolko-stoit-logotip/). Animação de modelo em serviços on-line é barato e parece genérico. Um designer de movimento freelance cobra uma taxa de médio alcance e constrói um cenário individual. Um estúdio custa muito, mas oferece o cenário, design de som e um pacote de formatos para cada meio de uma vez.

O resumo vale a pena fixar-se em quatro coisas: cenários de uso (splash, introdução, histórias?), os formatos que você precisa da tabela acima, duração e se há som. E na entrega, aceitar **a fonte After Effects mais exportações em todos os formatos acordados**. A fonte é obrigatória: sem ela, apenas o mesmo contratante pode fazer a próxima edição, e eles mesmos irão definir o preço.

:::tip Um cheque antes de você assinar
Assista à animação três vezes seguidas, da forma como um usuário diário do aplicativo vai vê-lo. O que se diverte na primeira visualização irrita no décimo, e é exatamente o sentimento que seu público vai ter.
:::

## Como dizer se você precisa de animação em tudo

Antes de ir a um designer de movimento, responda a três perguntas. A marca possui um meio dos quatro cenários acima: um aplicativo com tela de apresentação, vídeo regular, histórias ativas, um produto com carregadores? Se nenhum deles, a animação se torna um arquivo sem nenhum lugar para ir.

A segunda pergunta é sobre a marca estática. Já resolveu, e é uma remarcação fora da mesa para o próximo ano? Animar um logotipo que em breve mudará significa pagar duas vezes.

O terceiro é sobre a fonte. Existe algum arquivo vetorial em camadas? Sem ele, a estimativa aumenta pelo custo de um redesenho antes mesmo de iniciar o trabalho sobre o movimento.

Três sims significam que a animação vai dar certo. Um único não significa que o dinheiro é melhor gasto em identidade estática, que funciona em todos os meios ao mesmo tempo.

## A linha de fundo

A animação do logotipo compensa precisamente onde o visualizador já tem uma pausa: splash, introdução, história, carregador. Tudo o resto se transforma em uma tentativa de entreter alguém que está ocupado, e eles vão notar. A fórmula para um bom movimento segue dessa mesma pausa: a animação atua o significado da marca, se encaixa em 1-3 segundos, toca uma vez e pousa na versão canônica do logotipo. Os formatos seguem o meio: Lottie para o produto, vídeo para clipes, GIF só quando não há escolha. E tudo começa com uma fonte vetorial dividida em camadas.

Fontes de vetor para centenas de marcas se sentam em nossa [catálogo de logotipos](../../logos/): baixar o SVG e entregar ao seu designer de movimento uma base adequada em vez de uma captura de tela.
