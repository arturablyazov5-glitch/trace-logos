---
title: Como funciona o Emoji de bandeira — e por que o Windows não os mostra
description: Emoji de bandeira de dentro: indicadores regionais, códigos ISO, porque Windows mostra letras em vez de bandeiras, e de onde a bandeira da Escócia vem.
tags: Emoji, Básico, Formatos
---
Emoji bandeira são o canto mais estranho do padrão emoji: eles são o único emoji que formalmente... não existem. Unicode não tem nenhum caráter "flag do Japão" — tem um par de letras que os dispositivos têm *acordado* Para renderizar como uma bandeira. Daí todas as esquisitices: Windows transforma bandeiras em letras, a bandeira da Escócia é montada de "tags" invisíveis, e a bandeira do arco-íris é uma bandeira branca colada a um arco-íris. Vamos desmontar o mecanismo.

:::note TL;DR
As bandeiras nacionais combinam dois **indicadores regionais** (🇯 + 🇵 = 🇯🇵) de acordo com os códigos ISO 3166. O sistema guarda uma regra em vez de codificar cada bandeira separadamente. **O Windows é a única das grandes plataformas que não desenha bandeiras nacionais**. No lugar delas aparecem letras como US, FR ou JP. Escócia, País de Gales e Inglaterra usam **sequências de etiquetas**. As bandeiras do arco-íris e pirata combinam símbolos com **ZWJ**. Veja as imagens na [seção de bandeiras](../../emoji/flags/) do catálogo.
:::

## Não há bandeiras — apenas letras

Por volta de 2010, ao incorporar os emojis ao Unicode, o consórcio esbarrou em uma questão política. A lista de países muda, há territórios em disputa e um padrão de codificação não deveria decidir o que é um país. O Unicode incluiu 26 caracteres, os **indicadores regionais** 🇦…🇿, que correspondem ao alfabeto latino. Se dois indicadores consecutivos formarem um código de país **ISO 3166-1** (US, FR, JP…), o dispositivo *pode* exibi-los como uma única bandeira.

A palavra chave é "pode". O Unicode não requer a bandeira nem armazena a sua imagem: cada plataforma decide se suporta um par e como a bandeira se parece. O mesmo texto mostra uma bandeira num iPhone e duas letras onde as bandeiras não são suportadas — um caso especial da história mais ampla de [Porque é que o Emoji parece diferente em todos os lugares?](../pochemu-emodzi-otobrazhayutsya-po-raznomu/).

## Por que Windows mostra letras

Entre as grandes plataformas, só o Windows **deixa de exibir as bandeiras nacionais por opção de projeto**. No Windows 10 e no 11, 🇯🇵 aparece como “JP”. A Microsoft não divulgou uma justificativa oficial. Uma hipótese é que exibir bandeiras exige tomar posição sobre territórios em disputa. Google, Apple e Samsung optaram por exibi-las.

A consequência prática para designers e desenvolvedores: se o seu público se senta no Windows desktop (dizer, ler o seu site de um escritório), as bandeiras em seu switcher de idioma degradam-se em pares de letras. Para interfaces, as imagens de bandeira são a rota confiável — por exemplo, os SVGs em nosso [catálogo de bandeiras](../../logos/flag/), que parecem idênticos em todo o lado.

## Escócia, País de Gales e as etiquetas invisíveis

Para regiões sem código próprio na ISO 3166-1, usam-se **sequências de etiquetas**. A bandeira da Escócia 🏴󠁧󠁢󠁳󠁣󠁴󠁿 combina uma bandeira preta 🏴, caracteres invisíveis que formam “gbsct” (Grã-Bretanha → Escócia) e uma etiqueta de encerramento. Em 2017, o padrão incorporou três bandeiras desse tipo, as da Escócia, do País de Gales e da Inglaterra.

O mecanismo é teoricamente extensível (qualquer região ISO 3166-2 poderia ser codificada), mas o consórcio congelou a lista: cada nova bandeira regional é um conflito político potencial. O Unicode não aceita mais propostas para bandeiras de novo país ou região – mais sobre como novos emojis acontecem em tudo em como propor seu próprio emoji.

## A bandeira do arco-íris é uma mistura

O terceiro mecanismo é o **Sequências ZWJ** (marceleiro de largura zero):

- 🏳️‍🌈 Bandeira do arco-íris = bandeira branca 🏳️ + ZWJ + arco-íris 🌈
- 🏴‍☠️ Bandeira pirata = bandeira preta 🏴 + ZWJ + caveira com ossos cruzados ☠️

A lógica é frugal: não adicione um personagem, descreva um novo conceito como uma combinação de existentes — da mesma forma que famílias e profissões são construídas; explicamos [o que são emoji e como funcionam](../chto-takoe-emodzi-i-otkuda-oni/) Se uma plataforma não souber a combinação, ela mostra as partes separadamente: uma bandeira branca ao lado de um arco-íris. Vendo que o dispositivo tem uma fonte emoji desatualizada — nós cobrimos [porque é que o emoji não consegue mostrar](../pochemu-ne-otobrazhayutsya-emodzi/) num artigo separado.

## Quantas bandeiras há?

| Tipo | Mecanismo | Contagem | Exemplo |
| --- | --- | --- | --- |
| Países e territórios | ISO 3166-1 pares de indicadores | 258 | 🇯🇵 🇧🇷 🇫🇷 |
| Regiões | sequências de tags | 3 | 🏴󠁧󠁢󠁳󠁣󠁴󠁿 🏴󠁧󠁢󠁷󠁬󠁳󠁿 🏴󠁧󠁢󠁥󠁮󠁧󠁿 |
| Emendas ZWJ | bandeira + símbolo ZWJ + | 2 | 🏳️‍🌈 🏴‍☠️ |
| Autonomidade | emoji comum | 4 | 🏁 🚩 🏳️ 🏴 |

Cerca de 270 bandeiras no total — toda a coleção com a Apple obras de arte vive no [Secção dos bandeiras](../../emoji/flags/) do nosso catálogo de emojis.

:::tip Trick: uma bandeira como duas letras
Os indicadores regionais também servem para decorar apelidos e cabeçalhos. Com espaços entre eles, viram letras estilizadas 🇹 🇷 🇦 🇨 🇪. Veja outras ideias em [símbolos e emojis para apelidos](../simvoly-i-emodzi-dlya-nika/).
:::

## Retiradas

1. **Uma bandeira é uma regra, não uma imagem.** O dispositivo o monta de letras na mosca; é por isso que você não pode "meia cópia" de uma bandeira — apenas como um par.
2. **Não confies em bandeiras na UI.** Por causa do Windows, uma parte visível dos usuários vê letras: para os trocadores de idioma use bandeiras SVG de [o catálogo](../../logos/flag/).
3. **Não haverá novas bandeiras.** A lista está congelada: Unicode não aceita propostas de bandeiras de novo país ou região.
4. **Bandeiras são uma vitrine de toda a maquinaria emoji:** indicadores, tags e ZWJ em uma seção. Entenda bandeiras e você entende o padrão — continue com [a história de origem emoji](../chto-takoe-emodzi-i-otkuda-oni/).
