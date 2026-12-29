---
title: Ícones de aplicação — Tamanhos, Regras e Erros do iOS e Android
description: Fazendo um ícone de aplicativo de um logotipo — 1024×1024 para a App Store, 512×512 para Google Play, ícones adaptativos Android, raios de canto e falhas comuns.
tags: Ícones, Aplicativos, Desenho
---
Um ícone de aplicativo é o menor portador de marca e, ao mesmo tempo, o mais carregado. As pessoas encontram seu aplicativo na tela por ele, entre cinquenta vizinhos. As pessoas decidem instalar por ele na loja, onde os concorrentes sentam-se ao lado dele. E tudo isso em alguns centímetros quadrados. A partir desse fato único — tamanho minúsculo sob enorme carga — segue literalmente todas as regras abaixo, incluindo o fato de que [Apple](../../logos/tech/apple/)'s e [Google](../../logos/search/google/)Os requisitos estão em lugares directamente opostos.

:::note TL;DR
Você prepara um arquivo mestre **1024×1024 sem cantos arredondados e sem transparência** — tudo é montado a partir dele. iOS: o sistema roda os cantos em si, a transparência é proibida. Android: um ícone adaptativo de duas camadas (background + primeiro plano), com a máscara definida pelo dispositivo. E o teste principal tudo serve: a marca deve encher o centro e sobreviver em 48 pixels.
:::

## Um arquivo mestre que tudo é construído a partir

Vamos começar com as boas notícias, porque remove o medo principal. Você não precisa cortar manualmente dezenas de tamanhos para cada tela: [Xcode](../../logos/dev/xcode/), Android Studio e construtores multiplataforma (Expo, Flutter) gerar todo o conjunto a partir de uma fonte. Seu trabalho vem para uma coisa — o mestre certo.

| Plataforma | O que preparar | Tamanho |
| --- | --- | --- |
| Loja de aplicativos (iOS) | ícone mestre | 1024×1024 PNG, sem transparência |
| iPhone/iPad | gerado a partir do mestre | 60–180 conjuntos px |
| Google Play | ícone de armazenamento | 512×512 PNG |
| Android (dispositivo) | adaptativo: plano de fundo + primeiro plano | 108×108 pb (zona segura 66 pb) |

Como tudo cresce de um arquivo, você precisa entender como cada plataforma quer vê-lo. Eles querem coisas diferentes, e ambos têm razões sólidas.

## Regras iOS: o sistema faz isso por você

O iOS tem a aparência uniforme dos ícones na tela em si mesmo e tira esse trabalho do desenvolvedor. Daí todas as proibições, cada lógica se você se lembrar do SO aplica o corte final em si:

- **Não dês a volta.** O sistema aplica automaticamente a sua máscara de super-espírito de assinatura. Envie-a pré- arredondada e você terá duplo arredondamento com artefatos de canto.
- **Não há transparência.** O fundo deve ser preenchido: a App Store irá rejeitar áreas transparentes ou preenchê-las de preto.
- **Sem texto** — excepto quando o texto é a marca. As pequenas legendas num ícone são ilegíveis e parecem amadoras.
- **Versões escuras e coloridas (iOS 18+).** O sistema precisa de variantes de modo escuro, então pense com antecedência sobre como a marca vive em um fundo escuro.

Android começa a partir da idéia exatamente oposta, por isso exige um mestre diferente.

## Regras Android: um ícone de duas camadas

Se o iOS decidir por si mesmo como cortar o ícone, Android desde a versão 8 vai mais longe: ele **divide o ícone em duas camadas**, fundo e primeiro plano, então aplica a máscara em si: um círculo, um quadrado arredondado, um "teardrop", além de animar as camadas com paralaxe. O desenvolvedor não sabe antecipadamente qual forma o dispositivo de um usuário vai escolher, e a partir dessa ignorância seguir três regras:

- **A marca vai apenas para a zona segura.** De uma tela 108 dp, o centro 66 dp é garantido visível. Mantenha tudo importante dentro desse círculo, ou a máscara corta a borda.
- **O fundo é uma camada separada.** Uma cor sólida ou gradiente simples; um fundo padrão parece inquieto e nervoso sob paralaxe.
- **Não confies na forma.** Visto que a máscara é imprevisível, a marca precisa funcionar em qualquer um deles — tanto em círculo como em quadrado.

Para todas as suas diferenças, ambas as plataformas convergem sobre um requisito para a marca em si — deve ser extremamente simples. Daí a abordagem de fazer um ícone de um logotipo.

## Como fazer um ícone de um logotipo

O processo é um parente do favicon (coberto em [um artigo separado](../kak-sdelat-favicon/)), mas os requisitos são mais rigorosos: o ícone é maior e compete mais pela atenção. Cinco passos, cada uma consequência direta do teste "reconhecível em 48 pixels":

1. **Tome a marca em vez do logotipo completo.** Um logotipo horizontal com texto se transforma em uma tira ilegível dentro de um quadrado. O que entra no ícone é o símbolo: uma letra, uma marca, uma forma simplificada.
2. **Escala-o maior do que parece certo.** A marca deve preencher 60-75% da tela. Um pequeno ícone tímido no meio de um campo vazio simplesmente se perde na tela.
3. **Detalhes mínimos.** A verificação é simples: encolhe para 48×48 — ainda reconhecível? Então os gradientes são simples, as linhas grossas, os elementos um ou dois.
4. **Contrastando o passado.** O ícone vive no papel de parede desconhecido, por isso o seu próprio fundo é obrigatório. Uma marca branca na cor da marca é um clássico que funciona.
5. **Verifiquem ao lado dos concorrentes.** Capture uma tela inicial, solte seu ícone na grade e olhe honestamente: o olho encontra-o em um segundo?

Quando um dos passos é ignorado, o resultado é previsível e sempre o mesmo.

:::warning Falhas típicas
- **Todo o logotipo com texto** — uma tira ilegível.
- **Uma imagem do site ou um mascote detalhado** — em pó, em pequenas dimensões.
- **Linhas finas** — desaparecer em telas densos quando encolhidos.
- **Fundo branco sem borda** — o ícone se funde com o tema de luz do lançador.
- **Marcas diferentes no ícone e no aplicativo** — o usuário não as liga.
:::

## Ícone, favicon e avatar — um sistema

Repare que o teste "sobrevive em tamanho pequeno" é válido para mais do que o ícone sozinho. Uma marca tem três "pequenas transportadoras", e torná- las separadamente significa resolver uma tarefa três vezes. É mais inteligente fazê- la uma vez: a mesma marca, a mesma cor de fundo, a mesma lógica de simplificação. O ícone da aplicação é o mais detalhado dos três, o favicon o mais ascético, o avatar no meio (e recortado a um círculo, como coberto no [artigo sobre tamanhos](../razmery-logotipa-dlya-sajta-i-socsetej/)). Se a marca for projetada desde o início no princípio "sobrevive a 16 pixels", todos os três portadores saem de uma fonte em meia hora.

## O ícone como uma frente de loja: porque é que ele se move instala

Até agora discutimos o ícone como navegação. Mas ele tem um segundo trabalho, e explica por que o ícone vale o esforço. Na loja de resultados o usuário vê o ícone, o nome e a classificação, então decide se deve tocar neste trio. Então o ícone também é uma frente de loja, e as frentes de loja ficam otimizadas. Por isso, as práticas de otimização de lojas:

- **Ícones de teste A/B.** Ambas as plataformas oferecem ferramentas integradas (experiências de console). As equipes regularmente recebem ±10-30% para instalar conversão de uma simples troca de ícones — o ganho mais barato em marketing móvel.
- **O que é que se passa?** Cor de fundo, tamanho da marca, presença de uma borda. Detalhes finos não são testados — eles são invisíveis em resultados de qualquer maneira.
- **Sazonalidade.** Grandes aplicativos trocam o ícone por eventos (ano novo, vendas): um ícone de evento se destaca em uma fileira de comuns. Mas é importante voltar à versão base — o reconhecimento de perpétuo carnaval borra.
- **Ícone = promessa.** A loja pune o descompasso: um ícone "casino" em um aplicativo Sudoku traz os usuários errados, eles desinstalam de uma vez, gotas de retenção, sags de classificação.

A partir deste mesmo "o ícone é uma face que você responde para" lógica crescer as razões formais para rejeições de revisão.

## Erros de apresentação de lojas e como terminam

| Erro | Consequência |
| --- | --- |
| Canal alfa num ícone da App Store | rejeição automática de compilação |
| Cantos redondos à mão | duplo arredondamento, artefatos de canto |
| Texto pequeno no ícone | revisão pode perdê-lo, os usuários não |
| Logotipo de um concorrente ou de outra pessoa | Rejeição + risco de reclamação de titular de direitos |
| Ícones diferentes na loja e na aplicação | confusão, "downloaded a coisa errada" reclamações |
| Uma foto como o ícone | quase sempre mush em tamanhos pequenos |

Uma sutileza Android separada segue da imprevisibilidade da máscara: os fabricantes diferem — um círculo no Pixel, um quadrado arredondado na Samsung, um "teardrop" em algumas conchas chinesas. Assim, o ícone adaptativo é testado em pelo menos duas máscaras; o emulador Android Studio pode fazer isso.

## O que fazer quando a marca não cabe num quadrado

Um problema separado atinge marcas cuja marca é horizontal por natureza: um monograma longo, um wordmark familiar, um logotipo de duas palavras. O quadrado é hostil a eles, e cramming tudo em produz exatamente essa faixa ilegível.

Existem três saídas legítimas. O primeiro é pegar um fragmento: a letra inicial, um detalhe característico da marca, um elemento reconhecível como uma cauda ou um serif. O segundo é construir um monograma a partir de iniciais quando o nome é longo. O terceiro é usar o símbolo gráfico da marca, se existir um separado do wordmark.

Uma regra abrange todos os três: o fragmento escolhido também deve aparecer em outro lugar para o usuário, caso contrário, o link para a marca nunca forma. Assim, paga para empurrar esse fragmento para outras transportadoras também — o avatar social, o favicon, a embalagem. Depois de alguns meses de tal repetição, o detalhe começa a ler como uma marca em seu próprio direito, ea questão do que colocar no quadrado fecha para o bem.

## Lista técnica antes de apresentar

1. Mestre 1024×1024, PNG, sem canal alfa, cantos quadrados.
2. Android: fundo + camadas de primeiro plano, marcar na zona de segurança 66 dp.
3. Teste a 48 px e em papéis de parede claros/escuros.
4. Versão escura para iOS 18+.
5. A fonte é o vector: o próximo projecto irá agradecer- lhe. Por que razão o vector é uma base obrigatória está coberto na [artigo sobre vector e raster](../vektor-i-rastr-raznica/).
6. Verifique em duas máscaras Android (círculo e quadrado arredondado).
7. Ícone alinhado com o favicon e avatar — uma marca, uma cor, um sistema.

## A linha de fundo

Tudo reduz a uma cadeia: uma marca vetorial → um mestre 1024×1024 com espaço para poupar na simplicidade → conjuntos gerados automaticamente. iOS gira em si e proíbe transparência, Android quer duas camadas e uma zona segura, mas ambas as plataformas servem um e o mesmo teste: o ícone é reconhecível em 48 pixels no papel de parede ocupado entre cinquenta vizinhos? Passe esse teste e você passar revisão ea loja frente semelhante.

Para ver como as marcas fortes resolvem suas marcas em tamanhos pequenos, navegue em nossa [catálogo de logotipos](../../logos/) — muitas empresas dispõem de logotipos completos e de marcas de ícones separadas no vector.
