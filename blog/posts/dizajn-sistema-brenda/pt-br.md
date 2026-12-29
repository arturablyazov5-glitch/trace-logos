---
title: O que é um sistema de design de marca e como começar com um cartão
description: Monte um sistema de design para divulgar turnos de voluntariado. Vincule cores e logotipos a componentes e modelos e confira onde as mudanças aparecem.
tags: Branding, Sistema de design, Interfaces
---
Todas as vagas do turno de voluntariado foram preenchidas. No site, o botão de inscrição ficou cinza. O e-mail continua convidando as pessoas a participar. Nas redes, uma coordenadora riscou a data à mão. Três pessoas receberam a mesma notícia e a comunicaram de três maneiras. De quebra, deram a entender que a atividade foi cancelada.

Vamos montar um **sistema de design de marca** para essa equipe. Ele reúne regras, arquivos e peças reutilizáveis que as pessoas podem combinar para criar materiais. Vamos começar pelo cartão de um turno. Ele nos mostrará por que as cores precisam de nomes, quando um componente separado vale a pena fazer e como uma mudança no original pode deixar todo o site intocado.

## Qual é a diferença entre um sistema de design e um manual de marca?

Suponha que uma [caridade](../logotip-dlya-nko/) passe fins de semana ajudando em um abrigo de animais. Toda semana um coordenador anuncia o próximo turno. Por vezes, a equipe precisa de mais três pessoas para passear com cães. vezes tem pessoas suficientes e precisa daqueles que se inscreveram para confirmar um novo horário de reunião.

O guia para designers especifica um verde para telas, mostra o logotipo em fotografias e dá exemplos de como a equipe fala com voluntários. Um novo coordenador pode ler tudo e ainda tem que decidir o que colocar no espaço onde o botão de inscrição costumava ser.

Dê a essa pessoa um cartão pronto com campos para data, local e tarefa. Deixe-os escolher um estado chamado Completo. O cartão agora diz que a mudança está indo em frente, mostra a hora e oferece outras datas para novos visitantes. O coordenador pode se concentrar em saber se os fatos estão certos.

| O que a equipe tem | Pergunta responde | Exemplo |
| --- | --- | --- |
| [Identidade visual](../chto-takoe-firmennyj-stil/) | Como as pessoas nos reconhecerão? | Marca verde e fotografias do abrigo |
| [Brand book](../chto-takoe-brendbuk/) | Por que parecemos e soamos assim? | Razões para a paleta e exemplos de mensagens |
| Sistema de design | Como faço para fazer o próximo cartão usando as mesmas regras? | Um elemento reutilizável com campos, estados e instruções |

O sistema de design não tem como saber por conta própria que o sábado está cheio. Alguém tem que inserir essa informação ou conectar a página aos registros de reserva. Anote quem pode fechar o registro e onde a decisão é registrada. Essa é a primeira dependência a se resolver antes de desenhar um botão.

## Como escolher a primeira peça da biblioteca compartilhada

Coloque alguns anúncios recentes lado a lado. Abra a página de reserva, o e-mail, um post social e o aviso impresso no abrigo. Marque as peças que eles têm em comum. Use uma segunda cor para fatos que discordam. Uma incompatibilidade nos horários de chegada vale a pena investigar mesmo que a tipografia seja imaculada.

Suponha que o site receba o tempo do cronograma. O autor do e-mail copia a mensagem da semana passada. O editor social pergunta em um bate-papo em grupo. A pessoa no abrigo imprime uma captura de tela na manhã de sexta-feira. Quando o início se move uma hora mais tarde na sexta-feira à tarde, qual desses quatro vai mudar?

Escolha uma única entrada de programação como fonte para a data, hora e endereço. Peça ao site que leia diretamente onde possível. Dê aos outros editores um link para essa entrada exata e uma maneira de ouvir sobre as mudanças. Concordar com quem chama o abrigo para substituir a impressão quando uma atualização chega tarde.

Agora volte para os quatro exemplos. “Sábado, começa em 10” aparece em vários lugares. A descrição completa do que trazer aparece em apenas um. Isso nos dá um limite útil. Faça a hora e o status parte do cartão compartilhado. Deixe uma lista de equipamentos mais longa para a página de detalhes do turno.

## O que é um token e por que dar três nomes ao mesmo verde

Em design, um **token** é um valor com nome que pode ser reutilizado. O designer escolhe o token em uma biblioteca e o desenvolvedor usa um nome equivalente nos estilos do site. A parte útil é o que acontece quando duas coisas que parecem iguais hoje precisam mudar de forma independente.

Imagine uma [paleta para a entidade](../kak-podobrat-cvetovuyu-palitru-brenda/). O verde principal é #14633E. Ele aparece no logotipo, no fundo do botão principal e no texto “Vagas disponíveis”. A equipe decide mudar o fundo do botão. O logotipo e o aviso de disponibilidade também devem mudar?

Dê a cada um um nome que descreva seu trabalho. Todos os três podem apontar para a mesma amostra por enquanto.

| Nome no sistema | Trabalho | Valor inicial |
| --- | --- | --- |
| `green-700` | Swatch na paleta | `#14633E` |
| `brand-primary` | Cor principal da marca | `green-700` |
| `action-primary` | Fundo do botão principal | `green-700` |
| `status-open` | Texto anunciando lugares abertos | `green-700` |

Para mudar o botão, aponte `action-primary` em outra cor aprovada. As outras duas referências permanecem onde estavam. Para revisar o verde original em todos os lugares que ainda se aplica, altere a amostra em si. Essas duas edições têm consequências muito diferentes. Verifique o contraste do rótulo do botão contra seu novo fundo em todos os estados.

### Quando parar de inventar nomes

Pense em uma mudança que exigiria um comportamento diferente. Em um [fundo escuro](../logotip-dlya-temnoj-temy/) o texto de disponibilidade pode precisar se tornar muito mais leve enquanto o logotipo fica em seu próprio painel pálido. Funções separadas ganham seu lugar aqui. Dois cartões idênticos em sábados consecutivos podem compartilhar os mesmos nomes.

Tente a mesma abordagem com o tipo. Concorde com o estilo para o nome do turno, data e detalhes de suporte. Se a equipe usar uma [fonte variável](../variativnye-shrifty/), registre as configurações para essas funções. Um colega deve ser capaz de definir uma nova manchete sem tentar reconstruir uma posição deslizante de uma captura de tela.

## Como transformar regras em um componente

Crie um cartão para o próximo turno. Coloque a data e a hora no topo. Abaixo disso, dê à tarefa um nome claro, depois o local de encontro e uma pequena linha sobre disponibilidade. Termine com a próxima ação útil. Preencha tudo com detalhes reais de um turno antes de decidir quanto espaço reservar.

Transforme o bloco em um **componente**, uma peça reutilizável com campos e variações definidos. Um coordenador que crie o cartão da próxima semana deve ser capaz de mudar o abrigo e a tarefa sem mover a data, escolher um novo verde ou redesenhar o botão. Coloque os diferentes estados ao lado um do outro.

![Cartão do turno antes e depois da mudança das 10 para as 11](/assets/blog/dizajn-sistema-brenda/example.webp "Primeiro é preciso se inscrever e depois confirmar o novo horário. Que texto você colocaria em cada botão?")

| Estado | O que dizer ao leitor | Ação a oferecer |
| --- | --- | --- |
| Abrir | Precisamos de mais três pessoas | Inscreva-se |
| Completo | Todos os lugares tomados, mudança indo em frente | Ver outras datas |
| Cancelado | Fique em casa neste sábado | Escolha outro turno |
| Remarcada | Início movido de 10 para 11 | Confirme o novo tempo |

Compare a segunda e terceira filas. Novos visitantes não podem participar de nenhum turno. Alguém que já se inscreveu precisa sair de casa para um e ficar em casa para o outro. Um botão desativado em ambos os lugares esconde a diferença mais importante. Mantenha as palavras visíveis quando a cor e a interação não estiverem disponíveis.

Passe por cada fila novamente como voluntário registrado. Para um turno completo, essa pessoa pode querer direções ou uma maneira de desistir de um lugar. Um voluntário em potencial quer outra data. Se a página souber quem está conectado, use essa informação para escolher a ação. Se não, rotule ambas as rotas claramente.

### Textos longos e campos vazios

Substitua “Abrigo de Rio” por “Centro Temporário para o Cuidado dos Animais do Distrito Norte”. Experimente o layout de telefone mais estreito. O endereço empurra o horário de início para fora da vista? Deixe o nome envolver e verifique onde um cartão adjacente começa. Uma linha arrumada de alturas iguais pode vir ao custo da última palavra do endereço.

Remova a fotografia. Duplique o cartão ao lado de uma versão com uma fotografia. Verifique se uma lacuna em branco sobrevive ou uma linha de tipo branco desaparece em um fundo branco vazio. Use o mesmo teste para uma nota opcional do coordenador. Um campo vazio deve ter um resultado definido.

Prepare exemplos com um, dois e cinco lugares restantes. Certifique-se de que a frase lê naturalmente em cada caso. Tente outro idioma com uma data mais longa ou ordem de palavras diferente. O [guia de localização](../lokalizaciya-brenda/) ensina a testar nomes e rótulos que ficam mais longos em outro idioma.

## Quando vale separar os modelos

Um site pode mostrar o estado atual quando alguém abre um cartão. Um e-mail que já chegou pode ficar inalterado em uma caixa de entrada por dias. Uma imagem social pode continuar circulando muito depois que um voluntário o encaminha. Decida quais fatos cada meio pode transportar com segurança e como um leitor pode alcançar o cronograma atual.

Para o e-mail de confirmação, coloque a data e o endereço em texto comum que as pessoas possam copiar. Inclua um link para a mudança específica. Se o tempo mudar, envie uma atualização para as pessoas afetadas e coloque os tempos antigos e novos perto do início. Um modelo atualizado não editará a mensagem de ontem.

Para uma imagem social, mantenha a data, a tarefa e o nome da instituição de caridade grande. Coloque o link de reserva ao vivo no texto que acompanha. Considere como a imagem será lida após o último lugar. A promessa de que três lugares ainda estão abertos pode sobreviver ao fato por vários dias.

Escolha uma versão da marca para cada modelo. Um e-mail amplo pode acomodar o nome. Uma pequena aba do navegador precisa de uma forma simples. O guia para [favicons em busca](../favicon-v-poiske-i-nejrosetyah/) explica de onde vem esse pequeno arquivo e como verificá-lo separadamente do cabeçalho da página.

Tente procurar o novo horário de início em busca. Se a resposta ainda diz dez, primeiro descubra de onde veio esse número. O [guia para verificar um site para busca e respostas de IA](../sajt-dlya-nejrosetej-geo/) mostra como distinguir uma página desatualizada de uma referência desatualizado a ele.

## Por que uma mudança na biblioteca não chegou ao site?

O designer mudou o fundo do botão na biblioteca compartilhada. A cor antiga ainda aparece na programação. Abra um cartão específico no design de trabalho e siga o botão de volta para o original. Pode ser uma cópia separada, ter uma substituição local ou ainda estar esperando por uma atualização para a biblioteca.

Se o design estiver correto, abra a página ao vivo e peça a um desenvolvedor para rastrear a cor que o navegador está usando. O botão se refere à cor da ação ou a um valor fixo copiado meses atrás? Verifique se a implementação recebeu a alteração. A publicação de uma atualização dentro de uma ferramenta de design pode deixar o código do site exatamente como era.

Finalmente, abra o site em um telefone. O formulário móvel pode vir de um modelo diferente ou um serviço de inscrição com suas próprias configurações. Escreva isso ao lado do exemplo. Da próxima vez que a equipe mudar o botão, eles saberão qual segundo lugar verificar.

:::tip Como testar a conexão sem mexer nos materiais publicados
Em uma cópia de trabalho privada, dê brevemente ao botão principal uma cor de teste conspícua. Abra a listagem, mude os detalhes e o formulário de inscrição. Grave quais botões mudaram e quais permaneceram colocados. Recupere o valor original antes de compartilhar o arquivo. Repita o teste separadamente em uma cópia de desenvolvimento do site, se você precisar verificar a implementação.
:::

## Como manter um sistema pequeno útil

Nomeie a pessoa que aceita alterações no cartão. Para cada mudança, mantenha um breve motivo, um exemplo e uma lista de lugares para verificar. “Adicionado um estado remarcado depois que dois voluntários chegaram aos dez”, diz o próximo designer por que ambos os momentos precisam ficar na tela.

Mostrar um caso onde o componente não pertence. A caridade também leva aplicações para transportar um cão para outra cidade. Não há tempo de reunião comum. Os voluntários precisam da rota, tamanho do transportador e uma maneira de escolher uma perna da viagem. Recheie esses fatos no campo de endereço e algumas das condições se perderão. Dê à viagem sua própria forma. O botão, os estilos de campo e as mensagens de erro podem permanecer compartilhados.

Essa exceção ajuda o próximo designer a decidir o que pedir emprestado. Eles podem ver onde o trabalho do cartão de turno termina e usar as peças menores em uma ordem diferente.

Execute o primeiro teste no próximo turno real. Dê ao coordenador o cronograma e a biblioteca. Eles podem anunciar a data, fechar o registro e notificar as pessoas que se inscreveram sem pedir a um designer para mover qualquer coisa? Observe o momento em que eles chegam para uma captura de tela ou digite um rótulo à mão.

Depois de algumas rodadas, verifique quais modelos as pessoas realmente usam. Uma pequena equipe pode adiar os que nunca deixaram o arquivo de exemplo. O [guia do logotipo de inicialização](../logotip-dlya-startapa/) aplica um teste semelhante ao primeiro conjunto de materiais da marca.

Agora você pode verificar [consistência da marca](../soglasovannost-brenda/) com uma única pergunta. O sábado está cheio. Pode um voluntário olhando para o cartão, o e-mail ou um anúncio compartilhado dizer se eles ainda devem vir? Se a resposta for clara em todos os três lugares, seu primeiro componente fez um trabalho útil.