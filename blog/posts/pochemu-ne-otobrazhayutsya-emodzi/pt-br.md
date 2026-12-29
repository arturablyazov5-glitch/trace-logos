---
title: Por que Emoji não Exibir — Caixas, Marcas de perguntas e Bandeiras no Windows
description: Ver caixas □, pontos de interrogação de diamantes ou letras como RU em vez de emoji? Toda causa explicada — o antigo SO, o novo emoji, bandeiras no Windows, fontes — e as correções.
tags: Emoji, Resolução de Problemas, Tecnologia
---
Alguém lhe envia uma mensagem e contém uma caixa □. Ou um diamante com um ponto de interrogação. Ou letras simples RU onde uma bandeira de país deve estar. O remetente tem certeza de que enviou um emoji legal, você vê lixo, e nenhum de vocês sabe o que quebrou. Relaxe: nada quebrou - é assim que o sistema emoji funciona. Vamos diagnosticar todo tipo de caráter de lixo, sua causa e sua cura.

:::note TL;DR
Uma caixa □ significa **o seu dispositivo não conhece esse caractere** — normalmente o emoji é mais novo do que o seu sistema. A cura é atualizar o SO ou o aplicativo. Bandeiras de país mostradas como letras (RU, EUA) são um caso especial: **[Windows](../../logos/tech/windows/) deliberadamente não desenha bandeira emoji**, e nenhuma configuração corrige-o. significa que o caractere foi corrompido em trânsito por um erro de codificação.
:::

## Como um emoji atinge a sua tela

A mecânica rápida (história completa em [Porque é que o Emoji parece diferente em todos os lugares?](../pochemu-emodzi-otobrazhayutsya-po-raznomu/)): um emoji é um código de caracteres Unicode, e a imagem é desenhada por seu **fonte do sistema** (Apple Color Emoji, Segoe UI Emoji, Noto). A consequência: se a fonte não tem nenhuma obra de arte para um código de entrada, não há nada para mostrar — o sistema desenha um placeholder. O visual do placeholder é o seu diagnóstico.

## A caixa □: o sistema não conhece o caractere

**Diagnóstico.** Um emoji de uma versão padrão fresca chegou, e seu SO o precede. Nova nave emoji todos os anos (atualizações do Unicode no outono; plataformas lançam obras de arte no ano seguinte), então os símbolos mais novos se transformam em caixas para todos que não atualizaram.

**Tratamento:**

1. **Atualizar o sistema** — novos conjuntos emoji chegam com iOS, Android, [Windows](../../logos/tech/windows/) e atualizações do macOS. A única cura real.
2. **Atualizar a aplicação.** Alguns messengers (Telegram, WhatsApp) desenham emoji com seus próprios conjuntos e mostram novos mesmo em sistemas antigos.
3. O dispositivo já não actualiza? Então honestamente — sem correção: sem arte na fonte, o caractere não pode renderizar. Você pode pelo menos ver como é o emoji misterioso num catálogo web — por exemplo, [nosso](../../emoji/).

**Para remetentes** a regra inverte: quer ser entendida por todos — evite emoji do primeiro ano em boletins informativos e mensagens importantes. Coberto em [emoji em marketing](../emodzi-v-marketinge/).

## O diamante: corrompido em trânsito

**Diagnóstico.** é o "caracter de substituição" especial: bytes foram mutilados — em algum lugar o texto foi recodificado incorretamente. Cenas de crime clássicas: exportações de sistemas legados, e-mails com codificações erradas, cadeias de copy-paste entre programas, bases de dados sem suporte de quatro-bytes (utf8 do MySQL antigo em vez de utf8mb4 — a famosa armadilha que comeu milhões de emoji).

**Tratamento.** No fim de recepção — nenhum: a informação foi-se; peça uma reenviação. Se o for nascido no seu próprio sistema (site, base de dados, exportação) — corrija a codificação: UTF-8 em todo o lado, utf8mb4 no MySQL.

## Bandeiras como letras: RU em vez de bandeira

O caso mais curioso. Uma bandeira do país no Unicode é **não é um único caracter, mas sim um par de letras indicadoras**: RU = R + U, e a própria fonte funde o par em arte de bandeira. E eis o seguinte: **[Windows](../../logos/tech/windows/) é a única plataforma que não desenha bandeiras de país** — A Microsoft nunca os adicionou à Segoe UI Emoji, então você vê as letras. É uma decisão consciente (a geopolítica flag é um campo minado, e a Microsoft optou por não responder a tais perguntas com uma fonte), não um mau funcionamento.

**Tratamento:**

- Nos navegadores — as extensões que substituem os conjuntos de emoji (por exemplo, Twemoji) ajudam parcialmente.
- Telegram Desktop e alguns aplicativos mostram bandeiras — eles renderizam emoji com seus próprios conjuntos, ignorando a fonte do sistema.
- Sistema – sem correção: é política de plataforma; não espere que ela mude.

## Um contorno preto- e- branco em vez de cor

**Diagnóstico.** O caractere tem duas apresentações, uma de texto com contorno monocromático e outra de emoji colorido. O aplicativo escolheu a primeira. No Word e em outros editores, pode aparecer ☺ no lugar de 😊.

**Tratamento.** Geralmente desnecessário: nos telefones dos destinatários ele renderiza em cor. Para forçar a cor, um "seletor de apresentação emoji invisível" (VS16) segue o caractere — catálogos e painéis emoji geralmente insere símbolos com ele já anexado.

## Tabela de diagnóstico

| O que você vê | Causa | Corrigir |
| --- | --- | --- |
| □ Quadrado | O emoji é mais recente que o sistema | Atualize o sistema ou o aplicativo |
| diamante de substituição | codificação corrompida em trânsito | reenviar; corrigir UTF- 8 |
| RU, EUA como cartas | [Windows](../../logos/tech/windows/) não desenha bandeiras | extensão/aceitação do navegador |
| ☺ Contorno monocromático | Apresentação do símbolo como texto | Geralmente não é preciso fazer nada |
| espaço vazio | um carácter de controlo invisível (ZWJ, etc.) | É um personagem de serviço, tudo está bem. |

## Verificando um emoji específico

1. Abrir o [catálogo emoji](../../emoji/) e encontre o símbolo — você verá como ele deve parecer (estilos Apple e Google), seu nome e quando foi introduzido.
2. Compare com o seu sistema. Uma caixa significa que a idade do seu SO é o problema.
3. Para boletins informativos e interfaces, mantenha a regra de duas plataformas: verifique o emoji no iPhone e Android antes de enviar.

## Em suma

Uma caixa — actualização; a pergunta diamante — o caractere morreu na codificação, peça uma reenviação; sinaliza para [Windows](../../logos/tech/windows/) — não um erro, mas a política permanente da Microsoft. Um emoji é um código que cada sistema desenha com sua própria fonte: quando falta a obra de arte, você obtém um placeholder.

Verifique qualquer emoji — seu olhar, nome e quem o verá — em nosso [catálogo emoji](../../emoji/): Apple e Google arte lado a lado, um clique de cópia.
