---
title: Como incorporar SVG em um site — img, Inline, Fundo e o que escolher
description: Quatro maneiras de colocar SVG em HTML e CSS — a tag img, código inline, imagem de fundo e uso-sprites. Prós, contras, notas de segurança e exemplos de código.
tags: SVG, Desenvolvimento Web, Sítios Web
---
Existem quatro maneiras diferentes de colocar um SVG em um site, e eles não são intercambiáveis: um dá cache, outro controle de cores CSS, um terceiro salva pedidos. A escolha afeta a velocidade, flexibilidade e até mesmo segurança. Vamos passar por cada um com código e uma lista honesta de trocas.

:::note TL;DR
**Logotipos e imagens** — `<img src="logo.svg">`: simples, guardado, seguro. **Ícones que mudam de cor** (cavalos, modo escuro) — em linha `<svg>` no HTML. **Decoração e fundos** — CSS `background-image`. **`<use>` imagens** — quando se tem muitos ícones repetidos.
:::

## Método 1. A tag img — a predefinição

```
<img src="/images/logo.svg" alt="Company logo" width="140" height="40">
```

Comporta-se como qualquer imagem: cache pelo navegador, preguiçoso-carrega com `loading="lazy"`, mantém HTML magro.

**Prós:** cache, simplicidade, segurança — scripts dentro do SVG não funcionam neste modo.

**Contras:** sem acesso CSS aos internos. Você não pode recolorar o logotipo ao pairar com `fill` — estilos de página não chegar dentro `<img>`.

:::tip Definir sempre largura e altura
Sem dimensões explícitas, alguns navegadores medem o SVG apenas após carregar — e o layout salta. `width`/`height` reserva o espaço inicial e kill layout shitch (o CLS de Core Web Vitals).
:::

## Método 2. SVG em linha — controlo total

```
<button class="btn">
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
    <path d="M12 2L2 22h20L12 2z" fill="currentColor"/>
  </svg>
  Send
</button>
```

**Prós:** controle completo de CSS/JS — cores, animação, transições de paire. `fill="currentColor"` faz com que o ícone herde a cor do texto: alterações de cores de botões — o ícone segue, o modo escuro incluído, automaticamente. Zero requisições de rede.

**Contras:** sem cache (envios com cada página), incha HTML e ícones repetidos são copiados.

**Escolher para:** Icones de interface que mudam de cor por estado e elementos acima da dobra que não podem esperar por uma solicitação.

## Método 3. CSS background-image — para decoração

```
.hero {
  background-image: url('/images/pattern.svg');
  background-size: cover;
}
```

**Prós:** cache, decoração separada do conteúdo, `background-repeat` e os amigos trabalham.

**Contras:** sem recoloração (arranjo: pintar ícones de uma cor através `mask-image` + `background-color`); invisível para os leitores — assim só a decoração, nunca o significado.

## Método 4. SVG sprite com uso — para muitos ícones

Todos os ícones vivem num arquivo de imagens, referenciado pelo ID:

```
<svg class="icon"><use href="/sprite.svg#icon-search"/></svg>
```

**Prós:** um pedido para todos os ícones, em cache, `currentColor` Funciona.

**Contras:** requer a construção do sprite (geralmente automatizado), e o carregamento preguiçoso por icon é estranho.

**Escolher para:** sistemas de design e interfaces com dezenas de ícones repetidos.

## Quadro de síntese

| | img | em linha | fundo | sprite |
| --- | --- | --- | --- | --- |
| Cache | ✅ | ⛔ | ✅ | ✅ |
| Recoloração do CSS | ⛔ | ✅ | ⛔ | ✅ |
| Acessibilidade (alto) | ✅ | ✅ | ⛔ | ✅ |
| Mantém o HTML magro | ✅ | ⛔ | ✅ | ✅ |
| Uso típico | Logotipo | Ícones de interface | Decoração | Muitos ícones de interface |

## Segurança: porque você não deve inline SVG de terceiros

SVG é XML, e pode carregar `<script>`, manipuladores de eventos e referências externas. `<img>` e `background` o navegador ignora tudo isso — mas **inlining executa scripts** com os privilégios da sua página.

:::danger A regra
Apenas SVGs em linha que você controla: seu próprio ou de uma fonte confiável, execute através de um otimizador (scripts de tirasSVGO). SVG carregado pelo usuário — `<img>` Apenas, servido de um domínio separado.
:::

## FAQ

**Preciso de um PNG?** Não. Todos os navegadores que você vai encontrar em 2026 suporta SVG. IE backbacks são arqueologia.

**Por que meu SVG inline é enorme na página?** Provavelmente falta-lhe um `viewBox` ou carrega um código gigante `width`/`height`. - Certifica-te que não. `viewBox` existe e o dimensionamento é feito em CSS.

**Como posso animar SVG?** Incorpore-o e use animações CSS regulares em caminhos e grupos. Para trabalho complexo — GSAP ou Lottie (para que serve a animação logo? [Abrangedos separadamente](../animirovannyj-logotip/)).

**O carregamento preguiçoso funciona para SVG?** Para `<img>` — sim, claro `loading="lazy"`. Em linha SVG ships com o HTML e não pode ser preguiçoso — mais um argumento contra a inclusão de tudo.

**SVG pode ser um cursor ou favicon?** Favicon – sim, via `<link rel="icon" type="image/svg+xml">` ([o artigo favicon](../kak-sdelat-favicon/)). Cursor — formalmente possível (`cursor: url(icon.svg)`) mas flácido; PNG é mais seguro.

## Acessibilidade: os três atributos que todos esquecem

Um SVG deve fazer sentido para os leitores, não apenas os olhos:

- **Uma imagem significativa** (logo, ilustração): `<img>` — um normal `alt`; em linha SVG — `role="img"` mais um `<title>` como primeira criança:

```
<svg role="img" viewBox="0 0 100 100">
  <title>Company logo</title>
  ...
</svg>
```

- **Um ícone decorativo** ao lado do texto (o ícone dentro de um botão "Enviar"): o oposto — escondê- lo com `aria-hidden="true"`, ou o leitor anuncia tanto o texto como o ícone.
- **Um SVG interativo** (um botão só para ícones): `aria-label` no próprio botão, `aria-hidden` no SVG lá dentro.

Três linhas de código separando um site arrumado de um onde um usuário cego ouve "gráfico gráfico" em vez de navegação.

## Desempenho: o que cada método custa, em números

Pegue uma página típica com um logotipo e 20 ícones:

- **Tudo em linha:** +30–60 KB em cada documento HTML; ícones nunca fazem cache em páginas. Em um site de 100 páginas, o usuário baixa os ícones 100 vezes.
- **Tudo via img:** 21 pedidos na primeira visita, depois cache. Mas 20 pedidos adiantados é uma pausa visível em redes lentas (HTTP/2 suaviza, não cancela).
- **Sprite + logotipo em linha:** 1 pedido em cache para todos os ícones, o logotipo renderiza instantaneamente com zero pedidos. Normalmente, o ideal.

Dois multiplicadores para qualquer método: execute o SVG através de um otimizador (30–70% de desconto — ver [Otimização SVG](../kak-optimizirovat-svg/)) e confirmar o servidor gzips/brotlis SVG — texto comprime 3-5×.

## A queixa clássica: o logotipo SVG "pula" em carga

A página renderiza, o logotipo aparece em uma batida mais tarde, mudando o cabeçalho. Causas e curas:

1. **Sem largura/altura no img** — o navegador não sabe o tamanho até carregar. Defina os atributos.
2. **O SVG carrega a partir de um fundo CSS** após a análise de estilo — para uso de logotipos de cabeçalho `<img>` ou em linha.
3. **O logotipo depende de uma fonte web** (texto SVG não delineado) — delinear o texto.

Para o topo da dobra há também o padrão "crítico em linha": o logo do cabeçalho em linha (instante), tudo o mais como arquivos em cache.

## Em suma

`<img>` para logotipos e imagens, em linha para ícones recoloríveis, fundo para decoração, imagens para ícones em massa. E nunca em linha SVG de fontes não confiáveis.

Cada SVG em nosso [catálogo de logotipos](../../logos/) é vetor limpo sem scripts ou lixo: baixar o arquivo para `<img>` ou copie a marcação diretamente para sua área de transferência com um botão.
