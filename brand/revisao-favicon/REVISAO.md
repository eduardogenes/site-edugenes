# Revisão do favicon edugenes

Ícone revisado: `brand/svg/favicon-tile-escuro.svg`, que é igual a `public/favicon.svg`.
Folha para aprovar: `comparacao.png`, com o ANTES em cima e o DEPOIS embaixo, sobre fundo papel.

> **Atualização de 01/12/2026: variação B aplicada.** Depois da revisão abaixo, o dono da marca
> pediu listras mais compridas, um pouco mais finas e cantos menos arredondados. Foram testadas três
> intensidades (`teste-variacoes/`) e a escolhida foi a **B (média)**. Todos os arquivos desta pasta
> já estão na B. As medidas do mestre e das versões com hinting que aparecem mais abaixo são as da
> revisão anterior. As que valem são estas (fonte: `_scripts/gerar.py`):
>
> | | Revisão anterior | **B (atual)** |
> |---|---|---|
> | Barra longa × curta | 216 × 140 | **248 × 160** |
> | Altura da barra / vão | 64 / 32 | **56 / 40** (o passo de 96 se mantém) |
> | Raio do tile | 108 | **88** |
> | Posição (x, topo) | 148, 80 | **132, 84** |
> | 32 px | barra 4, vão 2, longa 14, raio 7 | **barra 3, vão 3, longa 16, raio 5** |
> | 48 px | barra 6, vão 3, longa 20, raio 10 | **barra 5, vão 4, longa 24, raio 8** |
> | 16 px | barra 2, vão 1, longa 8 | igual (a grade de 16 não comporta a diferença) |
> | Maskable | longa 176, barra 52 | **longa 202, barra 46**, ponto mais distante a 164 px (zona segura 204,8) |
>
> Meio-tons: 16 px 60 → 16, 32 px 108 → 40, 48 px 160 → 72.
> Ressalva: barras de 56 caem em meio pixel quando o navegador desenha o `favicon.svg` direto em 32 px
> (3,5 px). Os PNGs e os SVGs com hinting não têm esse problema.

## Veredito

O conceito e a composição já estavam certos. O símbolo está centrado nos dois eixos, tem
simetria de rotação de 180° (o centro de massa cai exatamente no centro do tile, então não
há nada a compensar) e o tamanho dentro do tile está bom. O que estava mal feito era a
**execução**:

- **Grade quebrada.** A unidade era 6,2329 (150.04, 62.33, 84.59…), então nenhuma borda
  caía em pixel inteiro.
- **PNGs gerados por redução do mestre.** Em 16 px cada barra ficava com 1,95 px e se
  espalhava por 3 linhas de pixel.
- **apple-touch-icon com cantos transparentes.**
- **Faltava o ícone maskable.**

## Ajustes

### Mestre (`favicon.svg`, 512)

Nova grade: **módulo de 32 u**, que equivale a 1 px em 16, 2 px em 32, 3 px em 48 e 4 px em 64.
A barra tem 2 módulos e o vão tem 1. É a mesma razão 10:5 do desenho original
(`favicon-barras.svg`, 34×55).

| Medida | Antes | Depois | Motivo |
|---|---|---|---|
| Altura da barra | 62,33 | **64** | Com 2 módulos, a barra vira 4 px exatos em 32 px, 8 px em 64 e 24 px em 192. Antes ela caía em 3,9 / 7,8 / 23,4 px. |
| Vão entre barras | 31,17 | **32** | É 1 módulo e mantém a razão barra:vão em 2:1. |
| Raio da pílula | 31,17 | **32** | Continua sendo meia altura, ou seja, pílula perfeita. |
| Margem vertical | 84,59 / 84,59 | **80 / 80** | Continua centrado. 80 u dá 5 px em 32, 10 px em 64 e 30 px em 192: as bordas de cima e de baixo de todas as barras caem em limite de pixel. Antes davam 5,29 / 10,57 / 31,7 px. |
| Altura do símbolo | 342,82 (67,0% do tile) | **352 (68,75%)** | Consequência da grade. São +2,7%, imperceptível em tamanho grande e uma ajuda em tamanho pequeno. |
| Barra longa | 211,92 | **216** | Número limpo. A proporção largura/altura do símbolo passa de 0,618 para 0,614 (−0,7%). Não é esticar. |
| Barra curta | 137,13 | **140** | A razão curta/longa passa de 0,647 para 0,648, ou seja, fica igual. |
| Margem horizontal | 150,04 | **148** | Continua centrado (148 + 216 + 148 = 512). |
| Arquivo | 518 bytes, `<rect …></rect>` | **429 bytes**, `<rect …/>` | Tags autofechadas e só números inteiros. `xmlns`, `width`/`height` = 512 e `viewBox` estão coerentes. |

Para medir o efeito, contei os **pixels de meio-tom**: pixels opacos que não têm exatamente
uma das 3 cores da marca.

| Tamanho | Antes | Depois |
|---|---|---|
| 16 px | 60 | **16** |
| 32 px | 108 | **48** |
| 48 px | 160 | **80** |

Os que sobraram depois do ajuste são só as pontas arredondadas das pílulas e os cantos do
tile. Isso é antisserrilhado intencional, não borrão.

### Versões com hinting (`favicon-16/32/48.svg`, com `viewBox` = tamanho em px)

| Tamanho | Barra / vão | Topo / base | Barra longa / curta (x) | Raio barra / tile | Observação |
|---|---|---|---|---|---|
| **16** | 2 / 1 px | **2 / 3 px** | 8 px (x 4–12) / 5 px | 1 / 3 | Antes: barra de 1,95 px em y = 2,64, espalhada por 3 linhas com marrom e verde-escuro. Agora: 2 px exatos e 1 px de vão limpo. O símbolo tem 11 px (ímpar) num tile de 16, então centrar exato é impossível. Ficou 0,5 px acima do centro, que é o lado do centro óptico. A ponta arredondada vira um único pixel a 78% em cada extremidade, o que indica a pílula sem borrar. A barra longa tem 8 px porque 7 px não centra num tile de 16; testei 6, 7 com meio pixel e 8 lado a lado, e 8 foi o mais nítido e o mais fiel ao tamanho original. |
| **32** | 4 / 2 px | 5 / 5 px | 14 px (x 9–23) / 9 px | 2 / 7 | Centrado exato. O x foi arredondado do mestre (13,5 / 8,75) para inteiros. |
| **48** | 6 / 3 px | **7 / 8 px** | 20 px (x 14–34) / 13 px | 3 / 10 | Altura de 33 px (ímpar): mesmo critério do 16, sobe 0,5 px. |

Rasterização: as formas são desenhadas na grade exata do SVG de cada tamanho. Cada forma vira
uma máscara a 16×, reduzida com filtro BOX. O resultado é a cobertura de área real, como o
navegador pinta. Não usei LANCZOS, que cria halo nas bordas.

### Plataformas

| Item | Antes | Depois | Motivo |
|---|---|---|---|
| `apple-touch-icon.png` 180 | Tile com cantos **transparentes** (α=0) | **Quadrado cheio** #1E1A14, RGB sem alfa | O iOS preenche a transparência de preto e aplica a própria máscara por cima. Com fundo cheio, a máscara do sistema passa a ser a única borda. |
| Maskable | Não existia | `icon-512-maskable.png`, com fundo cheio e símbolo de 286 px de altura (barra 52, vão 26, margens 113) | O ponto mais distante do centro (canto da pílula) fica a 158 px, dentro da zona segura de 204,8 px de raio com folga. O símbolo ocupa ~70% da zona segura, a mesma fração que ocupa do tile no mestre. |
| `site.webmanifest` | 192 e 512 | + entrada `"purpose": "maskable"` | Sem ela, o Android encolhe o ícone dentro de um círculo branco. |
| 64 / 192 / 512 | Reduzidos do mestre antigo | Rasterizados do mestre novo | Com o módulo de 4 px em 64 e de 12 px em 192, as bordas horizontais ficam nítidas. |

## Mantido de propósito

- **Cores, ordem e leitura:** café / verde à direita / verde à esquerda / café, sobre #1E1A14.
  Não mudei nenhum hex.
- **Composição centrada no mestre.** Testei subir o símbolo meio módulo (topo 64 / base 96)
  para deixar o próprio SVG nítido também em 16 e 48 px. Em 512 ficou visivelmente alto, então
  descartei. O deslocamento de 0,5 px ficou só onde ele é inevitável, no 16 e no 48 com hinting.
- **Raio do tile de 108 (21,1%).** Está bom e é próximo da máscara do iOS (~22%). Não há razão
  medida para trocar. Nas versões pequenas ele foi arredondado para o pixel inteiro (3 / 7 / 10).
- **Equilíbrio óptico.** O símbolo é simétrico por rotação, então o centro de massa fica em
  (256, 256). Todas as formas são pílulas, por isso não há overshoot a compensar entre formas
  redondas e retas.
- **192 / 512 ("any") com cantos arredondados transparentes,** como antes. É o uso esperado
  para `purpose: any`.

## Contraste (WCAG, só para registro: nenhuma cor foi mudada)

| Par | Razão | Leitura |
|---|---|---|
| Café × tile | 6,71 | Ótimo. |
| Verde × tile | 6,86 | Ótimo. |
| Café × verde | **1,02** | Mesma luminância: eles se distinguem só pelo matiz. Para quem tem deuteranopia ou protanopia, laranja e verde se confundem. O símbolo continua legível porque também se distingue pela **forma** (longa/curta, alinhamento). Fica como risco, não como mudança. |
| Tile × aba clara (#FFF / papel) | 17,3 / 16,3 | O tile se destaca muito bem. |
| Tile × aba escura do Chrome (#202124 / #35363A) | 1,08 / 1,43 | Em tema escuro o contorno do tile some e só as barras aparecem. Elas continuam com contraste alto, então a leitura se mantém. É aceitável. |

## Ressalva honesta

Chrome, Edge e Firefox usam o `favicon.svg` quando ele está declarado, e o desenham no tamanho
da aba:

- **Em telas 2× (aba = 32 px de dispositivo),** o mestre novo fica nítido por causa da grade.
- **Em telas 1× (16 px),** o mestre centrado cai em y = 2,5 px, com meia linha nas bordas. Ainda
  assim fica melhor que antes (2,64), mas não tão limpo quanto o `favicon-16.png` com hinting.

Os PNG de 16 e 32 ainda valem para navegadores e ferramentas que não usam SVG. Não há forma
confiável de entregar o `favicon-16.svg` só para abas 1×, então ele fica como fonte do PNG e
como referência.

## O que copiar se aprovado

| De `brand/revisao-favicon/` | Para |
|---|---|
| `favicon.svg` | `public/favicon.svg` **e** `brand/svg/favicon-tile-escuro.svg` |
| `favicon-16.png` | `public/favicon-16.png` **e** `brand/png/favicon-16.png` |
| `favicon-32.png` | `public/favicon-32.png` **e** `brand/png/favicon-32.png` |
| `favicon-48.png` | `brand/png/favicon-48.png` |
| `favicon-64.png` | `brand/png/favicon-64.png` |
| `apple-touch-icon.png` | `public/apple-touch-icon.png` **e** `brand/png/favicon-180.png` |
| `icon-192.png` | `public/icon-192.png` **e** `brand/png/favicon-192.png` |
| `icon-512.png` | `public/icon-512.png` **e** `brand/png/favicon-512.png` |
| `icon-512-maskable.png` | `public/icon-512-maskable.png` (novo) |
| `site.webmanifest` | `public/site.webmanifest` (só acrescenta a entrada maskable) |
| `favicon-16/32/48.svg`, `icon-512-maskable.svg` | Opcional: `brand/svg/` como fontes do hinting |

Outros ajustes, se aprovado:

- **Tags do `<head>`** (`src/layouts/Base.astro`, `src/pages/404.astro`, `src/pages/cv.astro`):
  nenhuma mudança necessária. Os nomes e caminhos são os mesmos.
- **`brand/README.md`:** acrescentar a linha do maskable no §3 (manifest) e no §8 (índice). Em
  §1, mapear `icon-512-maskable.png`. Como o README é normativo, quem decide é o dono da marca.
- **Fora do escopo (não feito):**
  - `favicon-barras.svg` e `favicon-circulo-escuro.svg` continuam com a grade antiga. Se quiser
    coerência total, eles podem receber o mesmo módulo.
  - Não existe `/favicon.ico`. Alguns clientes (leitores de RSS, visualizador de PDF) pedem esse
    arquivo direto e recebem 404. Dá para gerá-lo dos PNGs 16/32/48 com Pillow se quiser.

## Regenerar

```
python3 brand/revisao-favicon/_scripts/gerar.py
```

`_scripts/raster.py` é o rasterizador (só `<rect>` com `rx`). `_scripts/gerar.py` define as
geometrias e gera os SVG, os PNG, `comparacao.png`, `site.webmanifest`, e imprime os números
de contraste e de meio-tom.
