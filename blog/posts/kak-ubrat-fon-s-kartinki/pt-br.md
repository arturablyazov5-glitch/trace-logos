---
title: Como remover o fundo de uma imagem de graça de seis maneiras
description: Como excluir o fundo de um logotipo ou foto: ferramentas on-line, IA, Figma, Photoshop, macOS embutido e recursos do iPhone. Passo a passo, gratuito.
tags: Como- Como, Formatos, Ferramentas
---
O logotipo chegou em um crachá branco, mas você precisa dele transparente. A foto do produto tem um armazém por trás dele, mas você precisa de uma foto de catálogo limpo. Removendo um fundo é uma das tarefas gráficas mais comuns, e em 2026 leva segundos: redes neurais cortam objetos com mais precisão do que o trabalho manual. Aqui estão seis métodos de trabalho — de um botão no seu telefone para ferramentas profissionais — além dos formatos de arquivo que não perderão sua transparência.

:::note TL;DR
Caminhos rápidos: **iPhone/Mac** — a remoção de fundo é incorporada no sistema operacional (pressão longa do assunto / Acções Rápidas); **online** — serviços como remove.bg e Adobe Express cortar fundos com IA gratuitamente; **[Figma](../../logos/design/figma/)** e **[Photoshop](../../logos/design/photoshop/)** — quando necessita de controlo. **PNG**, **WebP** ou **SVG**: JPG não suporta transparência.
:::

## Primeiro, o que salvar o resultado como

O erro mais doloroso: cortar cuidadosamente o fundo e salvar como JPG — o formato não tem transparência, então a área de corte torna-se branco preencher. As regras são simples (detalhes em [PNG vs JPG](../png-ili-jpg-chto-luchshe/)):

| Formato | Transparência | Quando utilizar |
| --- | --- | --- |
| **PNG** | ✅ | a escolha universal para fotos e logotipos |
| **WebP** | ✅ | para sítios Web — mais leves do que PNG |
| **SVG** | ✅ | apenas logótipos vectoriais |
| **JPG** | ⛔ | nunca para imagens sem fundo |

Se a sua tarefa for especificamente um logotipo transparente, temos um guia dedicado: [logo com um fundo transparente](../logotip-s-prozrachnym-fonom/). E logotipos famosos da marca são mais fáceis de baixar do que cortar fora — nosso [catálogo](../../logos/) tem-nos em SVG e PNG, sem fundo.

## Método 1. iPhone e iPad — longa imprensa

Desde o iOS 16, a remoção de fundo é incorporada ao sistema:

1. Abra a imagem em Fotos.
2. Pressione e segure o sujeito — o sistema o rastreia com um esboço brilhante.
3. Escolher **Copiar** ou **Compartilhar → Salvar imagem** — o assunto é guardado como um PNG transparente.

Também funciona no Safari em imagens web. Qualidade em fotos com um assunto claro é excelente; fundos complexos e objetos translúcidos (vidro, cabelo) podem produzir artefatos.

## Método 2. Mac — Ações rápidas e visualização

No macOS a mesma rede neural está disponível no Finder: clique com o botão direito do mouse em um arquivo → **Acções rápidas → Remover o Fundo**. Uma cópia PNG sem fundo aparece ao lado do original. [Preview](../../logos/design/preview/) app: sua ferramenta Instant Alpha (vara mágica) seleciona e apaga fundos de cor plana manualmente.

## Método 3. Serviços de IA online

Se tudo que você tem é um navegador, ferramentas on-line vai fazer isso: remove.bg (o benchmark para fotos), Adobe Express, Canva (com limites de nível livre), PhotoRoom e dezenas de outros. O fluxo é idêntico em todos os lugares: upload → a IA corta o assunto em segundos → download de um PNG.

:::warning Duas capturas com serviços em linha
**Resolução.** As camadas livres frequentemente retornam um resultado em queda (por exemplo, 0,25 megapixels em remove.bg) e vendem o tamanho completo. Verifique as dimensões do que você baixou.
**Privacidade.** Você está enviando a imagem para o servidor de alguém. Tudo bem para um logotipo da internet; para um passaporte ou um projeto não liberado usar métodos locais (iPhone, Mac, Figma).
:::

## Método 4. Figma — controlo, gratuitamente

[Figma](../../logos/design/figma/) agora envia uma IA incorporada **Remover fundo** ferramenta: seleccione a imagem na área de desenho, carregue em "Remover fundo" do menu de acções ou na barra de ferramentas da imagem em linha — não é necessário nenhum 'plugin', a resolução e as camadas permanecem intactas. Mesmo ao lado dela **Aumentar a resolução**, um upscaler de IA para imagens embaçadas. Capturar: estas ferramentas de IA requerem um plano pago (Professional/Organização/Empresa) com um assento completo e IA habilitado. Na camada livre, um plugin como Remover BG ou Removedor de Fundo (encontrá- lo no menu plugins) ainda faz o trabalho — ou, para logotipos em um crachá branco, um truque sem plug- in: o **Multiplicar** O modo de mistura torna o branco visualmente transparente em layouts de luz, embora isso seja camuflagem, não remoção. Para fluxos de trabalho de logotipo na Figma veja o nosso guia: [como inserir um logotipo na Figma](../kak-vstavit-logotip-v-figma/).

## Método 5. Photoshop — quando a borda deve ser perfeita

[Photoshop](../../logos/design/photoshop/) continua a ser a escolha para casos difíceis: cabelo, pele, bordas translúcidas, sombras que você deseja manter. Para um resultado rápido, um botão faz isso: com uma camada de pixels selecionada, o painel Propriedades (Janela → Propriedades) tem uma seção de Ações Rápidas com uma **Remover o Fundo** botão — a IA encontra o assunto e constrói uma máscara de camada em alguns segundos.

Para refinar o resultado à mão:

1. **Selecione → Assunto** — A IA constrói a selecção num clique.
2. Refinar com **Selecionar e Máscara**: o raio e os controles deslizantes de penas fixam contornos severos.
3. Adicione uma máscara de camada — o fundo está escondido, não excluído: qualquer erro é corrigido com um pincel na máscara.
4. **Exportar → PNG** com transparência.

Alternativas gratuitas na mesma classe: GIMP (Foreground Select) e o Photopea online, que espelha a interface do Photoshop quase completamente.

## Método 6. Para os logótipos — converter em vector

Se o fundo que você está removendo pertence a um logotipo, métodos raster são uma meia-medida: até mesmo um PNG perfeitamente cortado permanece raster e [borra quando escalado](../pochemu-logotip-razmytyj/). A correção adequada é o traçado vetorial: as formas são re- traçadas como curvas, o fundo desaparece por definição, e o resultado escala infinitamente. [Illustrator](../../logos/design/illustrator/), Inkscape ou online – em [como vetorizar um logotipo](../kak-perevesti-logotip-v-vektor/).

## Qual método escolher

- **Um assunto de fotografia, precisa dele rápido** → ferramentas integradas iPhone/Mac ou remove.bg.
- **Muitas fotos de produtos** → ações PhotoRoom / Photoshop — processamento em lote.
- **Um contorno complicado (cabelo, vidro)** → Photoshop ou GIMP à mão.
- **Logotipo de uma marca** → não cortá-lo, baixá-lo pronto: milhares de logotipos em nosso [catálogo](../../logos/) já possuem fundos transparentes — ver [como baixar um logotipo corretamente](../kak-skachat-logotip-s-sajta/).
- **O seu próprio logotipo num crachá** → [vetorizar](../kak-perevesti-logotip-v-vektor/) Uma vez e esquece o problema.
