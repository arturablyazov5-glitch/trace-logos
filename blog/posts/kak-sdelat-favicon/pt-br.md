---
title: Favicons em 2026 — Formatos, Tamanhos e HTML Direito
description: Quais arquivos de favicon que você precisa em 2026 — SVG, ICO, PNG e Apple-touch-icon. Um conjunto mínimo de 4 arquivos, HTML pronto para colar e erros comuns.
tags: Favicon, Sítios Web, SVG
---
Abra um Yandex ou [Google](../../logos/search/google/) Página de resultados para qualquer consulta e olhar para a borda esquerda dos resultados. Além de cada link está situado um ícone minúsculo do site, e onde ele está faltando o motor de busca desenha um globo cinza. Usuários decidem o que clicar parcialmente por essa imagem - o que significa que um favicon faz seu trabalho real fora da aba do navegador, onde as pessoas mal notam isso, e dentro do lugar mais competitivo na internet. A partir disso, siga tanto a sua exigência (legibilidade em 16 pixels) e a resposta para quantos arquivos você precisa preparar. Guias antigos exigem trinta. Quatro são suficientes hoje, e aqui está o porquê.

:::note TL;DR
O mínimo moderno: **favicon.ico** (32×32, para navegadores antigos e pedidos padrão), **favicon.svg** (escala em qualquer lugar e suporta o modo escuro), **apple-touch-icon.png** (180×180, para iPhone e iPad) e uma **192×192 PNG** para Android. Os outros 26 arquivos de guias de década de idade não servem para nenhum propósito.
:::

## Onde um favicon realmente trabalha

Três cenários de exibição diferem no custo de equivocá-lo, então comece com o mais caro.

**Resultados da pesquisa.** Tanto Yandex como [Google](../../logos/search/google/) Coloque o ícone ao lado do trecho, e no celular ao lado de cada resultado. Espaço em branco, custa cliques na mesma posição de classificação.

**Páginas de navegador.** Com vinte abas abertas, os títulos encolhem para duas letras e os usuários encontram a página que querem pelo ícone.

**Favoritos e o tela inicial do telefone.** Um site salvo na tela inicial recebe seu ícone — ou um placeholder do sistema se você nunca preparou um.

Todos os três mostram o ícone entre 16 e 180 pixels. Um único arquivo vetorial cobre todo esse intervalo, que é exatamente por isso que o conjunto de trinta arquivos deixou de ser necessário.

## O conjunto de arquivos mínimo

| Arquivo | Tamanho | Para quem |
| --- | --- | --- |
| favicon.ico | 32×32 | navegadores antigos, o padrão `/favicon.ico` pedido |
| favicon.svg | vetor | navegadores modernos, modo escuro |
| apple-touch-icon.png | 180×180 | iPhone/iPad, "Adicionar para tela pessoal" |
| ícone–192.png | 192×192 | Android, manifesto PWA |

Três linhas para as ligar.

```
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```

Ainda colocar favicon.ico na raiz do site, mesmo quando ele está ligado via `<link>`: navegadores, bots de pesquisa e leitores RSS ir para `/favicon.ico` directamente, a contornar a marcação.

O próprio ICO permanece no conjunto por razões históricas: o formato pode conter vários tamanhos dentro de um arquivo, e em um ponto apenas Internet Explorer lê-lo. Embalar toda a faixa 16-para-256 lá não serve para nada hoje: um navegador moderno leva o SVG, enquanto uma única imagem 32×32 permanece o backback para qualquer coisa que pula a marcação. Geradores Favicon ainda oferecem um ICO multi-tamanho fora de inércia, e deixá-lo quebrar nada.

## O que um favicon SVG pode fazer

Vector ganhou o seu lugar neste conjunto através de duas habilidades raster falta.

O primeiro é um arquivo para cada tamanho: o navegador o renderiza em 16 ou 512 pixels, e cópias separadas por tamanho se tornam desnecessárias. O segundo é reagir ao modo escuro, porque uma consulta de mídia funciona dentro do arquivo:

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <style>
    path { fill: #000; }
    @media (prefers-color-scheme: dark) {
      path { fill: #fff; }
    }
  </style>
  <path d="..."/>
</svg>
```

Uma marca negra em uma aba de tema claro, uma branca no escuro, um arquivo para ambos os casos. PNG não pode fazer esse truque, então cópias raster permanecem apenas onde o vetor ainda não é lido: navegadores antigos, iOS e Android.

## Como fazer um favicon a partir de um logotipo

Os arquivos geram automaticamente, mas a fonte tem que ser preparada à mão, e todos os quatro passos servem para que tamanho 16 pixels:

1. **Pegue a marca e deixe o logotipo completo de lado.** A parte de texto transforma- se numa mancha cinzenta a 16 pixels. O que entra num favicon é um ícone: uma letra, um símbolo, uma marca simplificada. [Sber](../../logos/bank/sber/)'s tab mostra a verificação em um círculo; a palavra "[Sber](../../logos/bank/sber/)"nunca caberia lá.
2. **Simplifique.** Deixar cair detalhes finos, linhas finas e gradientes de três cores. A verificação leva um segundo: encolher o ícone para 16×16 e ver se ainda é reconhecível.
3. **Construa uma composição quadrada.** Um favicon é quadrado, e um logotipo horizontal comprime em uma tira dentro dele. A marca deve encher quase todo o quadrado com pequenas margens.
4. **Exportar o conjunto.** Da fonte SVG produzem o ICO (32×32) e dois PNGs (180 e 192). Qualquer gerador de favicon, [Figma](../../logos/design/figma/) ou a linha de comando trata disto.

:::tip Sobre cantos arredondados
O iOS faz a volta dos cantos do próprio Apple-touch-icon, por isso não há necessidade de o fazer sozinho. Mas precisa de um fundo opaco: o iOS preenche áreas transparentes com preto e o ícone sai inesperadamente sombrio.
:::

## O que os motores de busca não perdoarão

Como o principal trabalho do ícone acontece em resultados, Yandex e [Google](../../logos/search/google/) têm as suas próprias exigências para o efeito, e diferem:

- **[Google](../../logos/search/google/)** toma um ícone por domínio, pede um tamanho que é um múltiplo de 48 pixels (48, 96, 144) ou SVG, e pode esconder um ícone que considera inadequado — por exemplo, um com um conteúdo ilegível minúsculo. Ele atualiza os resultados quando a página inicial é reentrada.
- **Yandex** suporta SVG e grandes PNGs. No móvel, o ícone fica ao lado de cada resultado, de modo que a sua contribuição para o clique-through é mais visível aqui. Você pode acelerar a atualização com um recrawl no Webmaster.
- **Ambos os sistemas** filtrar ícones vazios e brancos (eles se fundem com o fundo dos resultados), placeholders padrão CMS (um estoque WordPress favicon instantaneamente sinaliza um site intocado) e imagens não relacionadas ao tópico.

Planeje a janela de atualização com antecedência. O Google redesenha o ícone após recriar a página inicial, que leva de vários dias a algumas semanas em um site pequeno; Yandex trabalha em seu próprio horário, e a única maneira de se apressar é um recrawl no Webmaster. Assim, o ícone é trocado junto com o lançamento do site, de modo que o novo já está em resultados pelo tempo de tráfego cresce.

Daí a conclusão prática: um favicon pertence ao kit de ferramentas SEO ao lado do título e descrição do trecho — um site com um ícone reconhecível coleta mais cliques na mesma posição.

## Erros comuns

:::danger O que não fazer
- **Um logotipo completo, detalhado** — transforma-se em ruído a 16 pixels.
- **Trinta arquivos por um guia 2015** — os azulejos e ícones de aplicação para dispositivos longos desactivam a raiz do sítio e `<head>`.
- **Não `/favicon.ico` na raiz** — alguns bots e serviços nunca leram `<link>` etiquetas.
- **Um único PNG 16×16 para tudo** — você começa a mush em telas da retina e em favoritos, enquanto os motores de busca preferem ícones maiores.
:::

## Ícones para PWA: manifest.json

Se o site instala na tela inicial como um aplicativo, o navegador procura ícones no manifesto e salta `<link>` tags:

```
{
  "icons": [
    { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/icon-maskable.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

A entrada de chave aqui é o **ícone mascarável**: Android cultiva-lo para a forma do lançador (círculo, quadrado arredondado), então a marca deve sentar-se na zona central segura (cerca de 80% do diâmetro) enquanto o fundo enche toda a tela. A lógica combina ícones adaptativos para aplicativos nativos, coberto no artigo [nos ícones da aplicação](../ikonka-prilozheniya/). Você pode testar o seu ícone mascarável em mascable.app.

## Como confirmar que tudo funciona

1. Abra o site em incognito: o cache favicon é teimoso, e uma atualização de página simples não troca o ícone.
2. Pedido `https://your-site/favicon.ico` diretamente — o endereço deve servir um arquivo, enquanto um 404 significa que ele nunca foi colocado na raiz.
3. Mude o sistema para aparência escura e olhe para a aba: uma marca negra sem consulta de mídia se funde no cromo do navegador escuro, e em um fundo claro que o erro permanece invisível.
4. Adicione o site a uma tela inicial do iPhone e veja o ícone de maçã em ação.
5. Aguarde para verificar os resultados da pesquisa: motores re-reconectar ícones em seu próprio horário, de vários dias a um par de semanas.

## Questões comuns

**Um favicon pode ser animado?** Alguns navegadores suportam os favicons GIF, mas uma aba piscando é irritante e os motores de busca ignoram a animação. Há um caso legítimo — trocando o favicon do JS para o status do sinal: notificações não lidas, uma chamada contínua.

**Porque é que o Favicon não se actualiza para os visitantes?** A 'cache' do favicon sobrevive a uma 'cache' normal do navegador. Renomeie o arquivo (`favicon-v2.svg`) e atualizar os caminhos em `<link>` — isso esclarece tudo para todos de uma vez.

**Os subdomínios precisam do seu próprio favicon?** Sim: blog.site.ru e app.site.ru são sites separados para um navegador e um motor de busca. Sem seus próprios ícones eles recebem globos.

**Um favicon SVG é obrigatório?** O site funciona sem um: um ICO mais um par de PNGs cobrem cada navegador. SVG salva arquivos e reage ao modo escuro, então ele é adicionado quando uma marca vetorial já existe. Um logotipo que existe apenas como raster não vale a pena vetorializar para o favicon sozinho: 32×32 e 180×180 fazer o trabalho.

**E se a marca for ilegível a 16 pixels?** Faça uma versão simplificada separada para o favicon: uma única letra, um fragmento da marca, ou uma forma simples na cor da marca. Muitas marcas fazem exatamente isso, e seu favicon difere do logotipo completo.

## A linha de fundo

Um favicon vive em resultados de pesquisa com concorrentes ao lado dele, então seu único requisito real é a reconhecibilidade em 16 pixels; tudo o mais segue. Esse requisito forma a fonte (a marca sozinho, desenhado grande e livre de detalhes finos), e as habilidades do SVG encurtam a lista de arquivos para ico, svg e dois pngs mais três linhas em `<head>`.

Tudo começa com uma marca vetorial: se você já tem o SVG do logotipo, o favicon se reúne em dez minutos. Vetores para quase qualquer marca conhecida sentam-se em nossa [catálogo de logotipos](../../logos/) — baixar o SVG, simplifique-o para a marca e monte o conjunto. E para um projeto de animal de estimação que só precisa de um símbolo, olhe para o [catálogo emoji](../../emoji/).
