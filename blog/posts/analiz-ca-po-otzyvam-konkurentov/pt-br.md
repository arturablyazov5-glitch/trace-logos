---
title: Como raspar Comentários de concorrentes em 2 minutos e construir pesquisas de audiência a partir deles
description: Como exportar 800 comentários de Yandex Maps, Avito e Telegram para um único arquivo em dois minutos, executá-los através de um prompt pronto-feito e obter títulos, um bloco FAQ e posicionamento.
tags: Comercialização, Ferramentas, Como-fazer
---
O cliente diz: "nossa vantagem é a qualidade e uma abordagem pessoal." Isso se transforma em um título metade do mercado já usa, e a landing page tem desempenhos inferiores. A fonte é o que falha aqui: as vantagens foram escritas para baixo do cliente, enquanto alguém paga pelo produto.

A frase que realmente vende fica aberta, dentro das críticas dos seus concorrentes. Há pessoas que descrevem em suas próprias palavras o que temiam antes de encomendar, o que compararam, por que deixaram seu fornecedor anterior e o que acabou por importar. Um título construído a partir dessa terra de frase, porque o leitor próprio escreveu.

A captura é volume. O valor de uma revisão depende de quantas pessoas diferentes repetem o mesmo pensamento. Uma pessoa que se queixa de prazos é uma anedota. Quarenta em cada oitocentos reclamando de prazos é 5% do público e uma seção de herói pronto-feito. A frequência só pode ser contado em todo o conjunto, por isso a pesquisa do público corre em uma tarefa maçante: obter oitocentos comentários da página de outra pessoa.

## Por que screenshoting comentários produz pesquisa fraca

O processo habitual é o seguinte: um profissional de marketing abre o cartão de um concorrente [Yandex Maps](../../logos/map/yandexmaps/), lê as primeiras telas, captura de telas o que quer que se destaca e deixa as imagens em uma pasta. Uma hora depois, há quarenta capturas de tela, e uma dúzia de citações fazem isso no documento cliente.

Essas dezenas de citações então se tornam a base do posicionamento. Elas foram escolhidas para o quão vívido era o texto, e ninguém contou a frequência, porque não havia nada para contar: ninguém leu todos os oitocentos. Então uma dor mencionada três vezes vai para a seção de herói enquanto a que aparece em cada quinta revisão permanece invisível.

A segunda perda é a busca. Uma imagem não pode ser pesquisada por palavra, e as partes mais valiosas de uma revisão são encontradas exatamente dessa forma — através de frases de gatilho: "Eu estava com medo", "Eu pensei que", "Eu costumava comprar", "Eu esperava", "a única coisa". Cada uma dessas marcas uma objeção, um medo ou uma comparação com um fornecedor anterior, que é o ponto inteiro do exercício. Uma pasta de imagens não lhe dá nada disso.

Então o primeiro passo é transformar as revisões em texto que Ctrl+F pode trabalhar com. Copy-paste é a maneira óbvia, e é aí que fica frustrante.

## Por que uma lista de revisão se recusa a copiar na íntegra

As plataformas renderizam listas longas com a rolagem virtual. Só as cartas atualmente no tela estão ao vivo na marcação da página, mais um pequeno buffer acima e abaixo; tudo o passado rolado é removido do documento. O navegador copia essa marcação, de modo que "seleciona todos" pega duas dúzias de cartas — o resto fisicamente não está na página naquele momento.

O segundo limite é o texto em colapso. Uma longa revisão é cortada no botão "Mais", e a área de transferência obtém exatamente o que é visível. Até que esse botão seja clicado, o texto completo não está na marcação. Isso dói duas vezes: as longas revisões são as úteis, onde uma pessoa apresenta toda a história de seleção, enquanto as notas de cinco estrelas são inúteis para pesquisa.

O terceiro problema aparece durante a rolagem manual: as cartas são re-renderizadas, então uma única revisão facilmente pousa no documento duas vezes. Em oitocentas linhas duplica a superfície quando você começa a contar e "infeliz sobre prazos" acaba por ser 60 em vez de 43, levando toda a conclusão de 5% para baixo com ele.

As rotas oficiais também não fecham a tarefa. [Yandex Business](../../logos/ads/yandexbusiness/) painel mostra sua organização e fica em silêncio sobre o que está ao lado, enquanto os vizinhos são precisamente com quem você se importa. [Avito](../../logos/market/avito/) tem uma API com uma seção de "Ratings and reviews", mas as chaves são emitidas para sua própria conta de vendedor e outro vendedor fica fora de alcance. Um raspador Python caseiro sobrevive até o próximo redesign da plataforma, transformando um trabalho único em um projeto paralelo com proxies e captchas.

Enquanto isso, o navegador já desenhou todas as revisões que você precisa em sua tela. Tirando-os de lá faz sentido.

## Como raspar as críticas de um concorrente em dois minutos

A extensão funciona dentro da aba aberta: ela percorre a lista para você, expande textos colapsados, solta duplicatas e salva o resultado em um arquivo. Sem chaves de API, sem proxies, sem desenvolvedor.

[Exportador de Comentários](../../tools/extensions/reviews-exporter/) é um [Chrome](../../logos/search/chrome/) extensão que faz isso em três plataformas: uma organização de revisões sobre [Yandex Maps](../../logos/map/yandexmaps/), Resenhas de um vendedor sobre [Avito](../../logos/market/avito/) e os comentários sobre um canal postar em [Telegram](../../logos/social/telegram/) Web. Um botão "Colecionar comentários" aparece ao lado da lista, a página se rola e no final você pressiona "Baixar arquivo".

:::tip Um minuto para instalar
1. Transferir o arquivo do [página de extensão](../../tools/extensions/reviews-exporter/) e desfazê-lo numa pasta permanente.
2. Abrir `chrome://extensions` em [Chrome](../../logos/search/chrome/) e ligue "Modo de desenvolvimento" no canto superior direito.
3. Clique em "Carregar desempacotado" e escolha a pasta descompactada.
4. Abrir o cartão de um concorrente [Yandex Maps](../../logos/map/yandexmaps/), página de resenhas de um vendedor [Avito](../../logos/market/avito/) ou uma discussão de posts [Telegram](../../logos/social/telegram/) Web, então pressione o botão de coletar.
:::

A saída é um arquivo Markdown: um cabeçalho com os números, em seguida, cada revisão em ordem, numerada, com sua data e pontuação.

```
# Avaliações

- **Empresa:** Móveis sob medida “Exemplo”
- **Avaliações coletadas:** 812
- **Nota média:** 4,62/5

### Distribuição por nota

- 5★: 640
- 4★: 92
- 3★: 38
- 2★: 17
- 1★: 25

---

## 1. Maria

- **Data:** 12 de junho de 2026
- **Nota:** 5/5
- **Reações:** 👍 3

Demorei muito para escolher entre três marcenarias. Tinha medo de que entregassem a cozinha sem…
```

O cabeçalho responde "onde começar a ler". As avaliações de um e dois estrelas carregam os textos mais longos: um cliente satisfeito escreve "obrigado, tudo ótimo", enquanto alguém que foi deixado para baixo expõe toda a história — a comparação, as expectativas, a lista do que importava para eles. No exemplo acima, são 42 comentários de 812, e eles produzem mais matéria-prima para ofertas do que as seiscentos e cinco estrelas.

A partir daí, o arquivo abre em qualquer editor, idealmente em duas janelas: o texto em uma, o documento do cliente na outra.

## O que procurar: sete categorias e suas frases de gatilho

As pessoas não declaram suas necessidades em fórmulas prontas, então a digitalização passa por marcadores. Cada categoria abaixo tem suas próprias palavras características, e o arquivo é penteado por elas.

**Louvado seja o produto.** A característica ou resultado que as pessoas pagam: "as frentes ainda parecem novas depois de dois anos", "ajustadas perfeitamente, sem lacunas". É daí que as promessas concretas vêm em vez de "qualidade".

**Louvado seja o serviço.** Como o cliente foi tratado: velocidade de resposta, uma entrega remarcada, uma visita ao site no fim de semana. Procure "entrega", "resposta", "chamado de volta". Material para o bloco de como trabalhamos.

**Queixas.** A dor do seu concorrente e o seu título. Os marcadores são simples: "deadlines", "tinham que esperar", "redigem-no". Cada queixa frequente desdobra-se em uma declaração sobre você: "deadline no contrato, com uma penalidade para cada dia de atraso".

**Protestos.** O que impediu as pessoas de decidir. Procure "Eu pensei que", "Duvidava", "pareceu".Toda objeção encontrada é uma linha no FAQ do site.

**Medo.** Enraizado na experiência passada: "Eu estava com medo disso", "os anteriores", "nós fomos queimados antes". Respondedo com uma garantia, um relatório fotográfico ou um caso da prática.

**Critérios de decisão.** O que as pessoas compararam antes de comprar: "Eu escolhi entre", "diferente", "os outros tinham". Uma estrutura pronta para um bloco de comparação e uma dica sobre quais parâmetros valem a pena listar em tudo.

**O fornecedor anterior.** Por que eles deixaram um concorrente e por que eles vieram: "nós costumávamos pedir", "nós trocamos", "antes que nós compramos". O material mais valioso para o posicionamento, porque os clientes nomeiam a diferença eles mesmos.

Os mecânicos são simples: pesquisa por marcadores de uma categoria, mova as citações que encontrar no documento, conte quantas vezes cada pensamento aparece. É aqui que o arquivo se paga por si mesmo — pesquisar oitocentas avaliações leva minutos, enquanto lê-las à mão leva duas noites.

## Como as citações se tornam manchetes e blocos

As citações cruas não vendem ao cliente por conta própria, então a interpretação vem em seguida, e segue uma regra: uma queixa frequente sobre um concorrente torna-se uma promessa afirmativa, uma objeção frequente torna-se uma pergunta com uma resposta, um critério de decisão frequente torna-se um parâmetro de comparação.

Na prática, parece assim. Um arquivo de fabricante de móveis tem 47 comentários mencionando prazos, 31 dos quais reclamam de uma data empurrada. Assim, a seção herói recebe "Uma cozinha em 30 dias úteis. A data está no contrato, com 1% de desconto no preço para cada dia de atraso" em vez de "mobiliário personalizado de qualidade". A promessa é específica, apoiada por um processo, e fecha uma dor que você mediu.

Em seguida, 19 comentários contendo "teve medo" produzir o bloco de garantias: as pessoas temiam que as medidas não correspondessem à alcova. A resposta é uma visita gratuita ao site e um desenho assinado antes de começar a produção. Outros 24 comentários com "escolha entre" mostram que as pessoas comparam materiais frontais e duração da garantia, então esses dois parâmetros pertencem à tabela de comparação, mesmo quando o cliente prefere falar sobre outros.

Colete cada concorrente que você pode alcançar em vez de um: dez a quinze cartas em um nicho é um par de horas de trabalho e vários milhares de comentários na entrada. Volume muda a imagem qualitativamente. Uma reclamação repetindo em todos os quinze marcas uma dor de toda a indústria, ea seção de herói fecha-lo. Uma reclamação os vizinhos recebem e seu cliente não vai para o bloco de posicionamento. Louvado seja o vizinho receber e seu cliente nunca menciona se torna uma pergunta para a próxima chamada: "você faz isso também?" — e geralmente fazem, eles simplesmente nunca disse a ninguém.

## Quando as críticas se esgotam: onde mais a redação vive

Mapas e sites de revisão cobrem a demanda do consumidor, embora muitos nichos apareçam vazios lá. [Telegram](../../logos/social/telegram/): sob o post de um concorrente ou um canal da indústria, as pessoas discutem, fazem perguntas e compartilham experiência nas mesmas categorias que as revisões, apenas mais livremente. A extensão coleta todo o tópico de discussão junto com o texto de post, data, visões e reações no cabeçalho, e marca anexos em comentários como linhas separadas.

Para B2B, esta é muitas vezes a única fonte disponível: um fornecedor de equipamentos não terá oitocentas opiniões sobre Mapas, mas um post em um canal profissional terá trinta comentários cheios de objeções concretas de compras. As pessoas escrevem lá exatamente o que escreveriam em uma avaliação.

## Um prompt pronto: quinze arquivos, um relatório para fora

Quinze arquivos de mil avaliações cada um são ilegíveis à mão, parada total. Um modelo de linguagem ajuda aqui, com uma ressalva: conta e agrupa bem, e interpreta mal.

Enviar todos os arquivos recolhidos de uma vez para [Claude](../../logos/ai/claude/) — transporta quinze deles numa só conversa sem os perder a meio caminho. [ChatGPT](../../logos/ai/chatgpt/) lida com isso também, apenas deriva em resumo em vez de contar mais frequentemente em arquivos longos. O prompt vale a pena levar inteiro:

```
Leia e analise todas as avaliações dos arquivos anexos.

Apresente os seguintes resultados.

1. As 5 a 10 frases mais frequentes e o número de vezes que cada uma aparece.

2. Uma lista dos 10 a 15 motivos de reclamação mais frequentes.

3. Uma lista dos 10 a 15 aspectos que os clientes mais agradecem ou valorizam.

4. Outras observações úteis que você identificou nas avaliações.
```

Cada item ganha o seu lugar. O primeiro entrega a frequência para a qual a coleção inteira foi: o modelo conta repetições e nomes de um número, e esse número leva um segundo para verificar, procurando no arquivo. O segundo e o terceiro dividem essas repetições em dores e louvores, que é dizer em títulos e no bloco de como trabalhamos. O quarto pega o que quer que caiu fora das sete categorias, e é geralmente de onde vem um argumento inesperado para o cliente.

Exigir a contagem é a parte chave. Sem ela, o modelo responde em generalidades como "muitos clientes mencionam entrega lenta", e você aterrissa de volta na situação que torna as imagens inúteis.

Tire as conclusões sobre ofertas para si mesmo. Um modelo propõe frases em média que lê sem problemas e vende pior do que uma sentença de cliente ao vivo. Pela mesma razão, não entregue as manchetes: todo o poder deste método está falando nas palavras do seu público, e os leitores apontam Texto gerado por IA Mais rápido do que esperavas.

:::warning Os limites
As análises são publicadas abertamente, e coletá- las para análise é bom. Mas o arquivo carrega nomes de autores, então ele fica dentro da equipe em vez de viajar para chats compartilhados, e nunca se torna uma lista de discussão de autores de revisão. Anonymize aspas antes de entrar em uma apresentação de cliente.
:::

## Por onde começar hoje

Pegue o projeto em que está trabalhando agora. [Yandex Maps](../../logos/map/yandexmaps/) ou [Avito](../../logos/market/avito/), recolher um arquivo de cada cartão e ler as opiniões de um e dois estrelas primeiro. Esse passo sozinho superfícies uma dúzia de phrasings que aparecem no site no nicho.

Em seguida, execute os arquivos através das sete categorias, conte as frequências e mova tudo que aparece mais de cinco vezes no documento do cliente. Esse documento também vende seu trabalho: o cliente vê números e citações em vez de "analisamos o público-alvo".

[Instalar a extensão](../../tools/extensions/reviews-exporter/) e recolher o seu primeiro arquivo hoje — um cartão demora alguns minutos, enquanto recolhe os argumentos para uma secção de herói normalmente leva uma semana.
