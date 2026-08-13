# Referência: ENZO — Restaurant Branding, Identity and Web Design

**Fonte**: https://dribbble.com/shots/27587971-ENZO-Restaurant-Branding-Identity-and-Web-Design
**Autor**: Brickclay (agência, Dribbble)
**Capturado em**: 2026-08-12
**Arquivos**: `enzo-01.png` a `enzo-28.png` (case study completo — branding, uniformes, mockups mobile e desktop, site inteiro em scroll único no `enzo-28.png`)

> Nota: ENZO é um steakhouse/ristorante italiano fictício (case de portfólio da agência) — usamos só a linguagem visual, não o conteúdo/copy. Bajas é bar+restaurante contemporâneo com influência italiana e churrasco, tom informal/trocadilhista — a adaptação precisa reescrever toda a copy no tom do Bajas (ver CLAUDE.md), nunca herdar frases do ENZO.

## Paleta de cor (extraída da própria página do Dribbble)

| Hex | Papel observado |
|---|---|
| `#020202` | Preto quase puro — fundo de seções escuras/fotos com overlay |
| `#4D0302` | Vermelho vinho profundo — cor de marca dominante, blocos de fundo cheios |
| `#EBC8B1` | Off-white/creme rosado — texto sobre vermelho, fundo de seções claras |
| `#615448` | Marrom acinzentado — texto secundário, legendas |
| `#A06151` | Terracota/rosé — acento, hover, detalhes |

Muito próximo da direção que o Bajas já vinha seguindo (`--cor-vermelho-vinho`, tons quentes) — dá pra reaproveitar boa parte do `tokens.css` existente em vez de recriar do zero.

## Tipografia

- **Display/títulos**: serifada alta e elegante (estilo transitional/Didone — visual parecido com Fraunces em peso mais clássico ou algo tipo Canela/Freight Display), sempre em CAIXA ALTA nos headlines grandes ("LA TAVOLA", "ITALIAN SOUL", "THE MODERN ITALIAN TABLE"). Em alguns lugares o wordmark "ENZO" aparece em itálico bold condensado (estilo slab/display), diferente da serifa dos headlines — dois pesos de personalidade (elegante vs. assinatura forte).
- **Corpo/rótulos**: sans-serif com tracking largo, caixa alta, tamanho pequeno para labels ("ENZO PRESENTS", "ROOTED IN ITALY", nav do header, botões) — cria contraste clássico serifa-grande / sans-pequena-espaçada.
- **Texto corrido**: sans-serif regular, tamanho pequeno, cor `#615448`-like sobre fundo claro ou creme translúcido sobre vermelho.

## Identidade / logo

- Monograma circular: letra "E" dentro de um círculo fino (outline), em vermelho sobre creme ou creme sobre vermelho — usado em uniformes (avental, camisa) e como ícone de app/favicon.
- Wordmark "ENZO" em itálico condensado aparece bordado no avental e como logotipo do header do site.
- Aplicação em uniforme (avental vinho com "ENZO" impresso em creme) — reforça a marca em pontos de contato físico, não só digital.

## Estrutura do site (ver `enzo-28.png`, scroll completo)

1. **Header fixo**: logo à esquerda, nav central (Menus / Gift Card / Experiences / Membership / Catering / Contact Us), à direita "Make a Reservation" (link texto) + "Order Online" (botão vermelho preenchido).
2. **Hero**: foto full-bleed do salão à noite (moody, luz baixa, pendentes acesos), headline serifada centralizada de duas linhas, dois CTAs (preenchido + outline).
3. **Bloco vermelho split**: texto à esquerda (headline + parágrafo + link "Discover full story →"), à direita colagem de fotos em formato de cruz/plus (grid vazado no centro).
4. **Seção com foto de fundo + card central**: headline curta + 3 cards de categoria lado a lado (equivalente a "Entradas / Pratos / Sobremesas") + CTA "View the menus →".
5. **Faixa vermelha cheia**: bloco de "membership"/clube — headline centralizada + texto pequeno + botão outline. (Não se aplica ao Bajas — não há programa de membros; pular ou adaptar para algo como "reservas em grupo"/eventos.)
6. **Seção clara (creme)**: heading + parágrafo, grid de 3 fotos com legenda (catering/eventos — corresponde ao que o Bajas poderia usar pra "eventos/confraternização", já tem fotos assim no Instagram).
7. **Split foto+vermelho**: foto do chef à esquerda, bloco vermelho com texto à direita — reaproveitável pra "sobre o Bajas"/equipe.
8. **Seção clara "Experiences/Eventos"**: heading + 3 cards de evento (foto + data + título + botão "Get ticket →") — adaptável pra "Copa do Mundo", promoções, etc. já presentes no Instagram do Bajas.
9. **CTA final full-bleed escuro**: "Reserve your table" + botão.
10. **Footer vermelho escuro**: headline grande à esquerda ("L'Italia, servita con eleganza."), newsletter, colunas de navegação/horário/contato.

## O que vale puxar pro Bajas

- Paleta vermelho-vinho + creme + preto quase puro — já é a direção do Bajas, só precisa calibrar contraste (ver nota AA em CLAUDE.md sobre `--cor-vermelho-maquina`).
- Contraste serifa grande caixa-alta (headline) vs. sans tracked pequeno (labels/nav/botões).
- Blocos de cor cheia (vermelho) alternando com seções claras (creme) e fotos full-bleed escuras — ritmo de scroll variado em vez de tudo branco.
- Grid de fotos em cruz/plus como elemento gráfico de "colagem" (dá pra usar fotos reais do Instagram do Bajas aqui).
- Cards de "categoria de cardápio" e "eventos" com foto+legenda+CTA — mapeiam bem pro cardápio e pros posts de evento do Bajas.
- Monograma circular como ícone/favicon — o Bajas ainda não tem logo vetorial (pendência registrada em CLAUDE.md); essa referência é um bom argumento pra propor um monograma simples (ex.: "B" circular) enquanto o logo caligráfico real não chega.

## O que NÃO copiar

- Copy/texto do ENZO (é case fictício em italiano/inglês) — Bajas tem tom de voz próprio (humor, trocadilhos, minúsculas propositais — ver CLAUDE.md).
- Estrutura de "membership"/clube fechado — não existe no Bajas.
- Fotos do ENZO em si (uso apenas como referência visual interna, nunca publicar no site do Bajas — são de propriedade da Brickclay/cliente deles).
