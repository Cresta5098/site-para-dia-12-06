/* ============================================================
   CARTA PARA MARIANA — SCRIPT
   ------------------------------------------------------------
   Sumario:
   1.  Texto da carta (EDITE AQUI)
   2.  Configuracoes gerais
   3.  Componente "flor" (buques)
   4.  Renderizacao da carta (paragrafos + decoracoes)
   5.  Animacao de entrada (Intersection Observer)
   6.  Abertura do envelope
   7.  Petalas caindo
   8.  Secao final (flores se aproximam)
   9.  Botao de musica
   10. Paralaxe sutil do envelope ao rolar
   11. Inicializacao
   ============================================================ */

/* ------------------------------------------------------------
   1. TEXTO DA CARTA
   ------------------------------------------------------------
   Escreva aqui o texto completo da carta para a Mariana.
   - Cada paragrafo deve ser separado por uma linha em branco.
   - O PRIMEIRO paragrafo recebe um destaque especial (fonte maior).
   - O conteudo abaixo e um exemplo: troque pelo seu texto.
------------------------------------------------------------ */
const cartaTexto = `Mary,

Às vezes me pergunto quantas coincidências precisaram acontecer para que nossos caminhos se cruzassem.

Entre bilhões de pessoas, incontáveis conversas e dias que pareciam comuns, você apareceu.

E, desde então, existe uma parte de mim que passou a procurar você em tudo.

Em uma música que toca sem aviso.

Em uma fotografia bonita.

Em um pôr do sol que parece bom demais para ser guardado sozinho.

Em qualquer coisa que me faça pensar: "A Mary gostaria de ver isso."

É engraçado, porque eu nunca segurei sua mão.

Nunca ouvi sua risada ecoando ao meu lado.

Nunca encontrei seu olhar através dos meus próprios olhos.

E, ainda assim, existem momentos em que você parece mais presente do que pessoas que estão a poucos metros de distância.

Você chegou através de palavras.

Depois vieram as fotos.

Os vídeos.

Os áudios.

E, sem que eu percebesse, cada pequena parte de você começou a ocupar um lugar dentro das minhas lembranças.

Hoje, quando escuto sua voz, ela já não parece apenas uma voz.

É uma sensação.

É aquele instante em que um dia difícil fica mais leve.

É aquele momento em que o coração encontra um motivo para sorrir sem que ninguém perceba.

Sei que ainda existem muitas coisas que não conheço sobre você.

Talvez centenas.

Talvez milhares.

Mas existe algo bonito nisso.

Porque pensar em você é como olhar para um céu cheio de estrelas e perceber que ainda há constelações inteiras esperando para serem descobertas.

E eu gosto disso.

Gosto da ideia de que ainda existem capítulos que não li, histórias que não ouvi e detalhes seus que o tempo ainda vai me permitir conhecer.

Você me fez perceber algo que eu nunca tinha entendido antes:

Algumas pessoas entram na nossa vida fazendo barulho.

Outras entram devagar.

Como a luz da manhã atravessando uma janela.

E quando percebemos, elas já iluminaram tudo.

Talvez seja por isso que, mesmo sem ter sentido o calor do seu abraço ou encontrado seus olhos de perto, eu tenha a sensação de que uma parte do meu coração aprendeu a reconhecer você.

Como se, em algum lugar entre as mensagens, os áudios e os silêncios compartilhados, ele tivesse encontrado algo que procurava sem saber.

E, se um dia eu tiver a sorte de te encontrar, não será para transformar um sonho em realidade.

Será apenas para finalmente alcançar alguém que, de alguma forma impossível de explicar, já conseguiu tocar minha alma estando tão longe.

Esta carta é simples, mas foi feita com bastante carinho. Espero que, ao chegar até aqui, você sinta um pouquinho desse cuidado chegando até você.
`;

/* ------------------------------------------------------------
   2. CONFIGURACOES GERAIS
------------------------------------------------------------ */

// Caminho do arquivo de musica de fundo.
// Para ativar: coloque o MP3 na mesma pasta deste site e
// escreva o nome do arquivo aqui, por exemplo: 'musica.mp3'
const MUSICA_URL = "until i found you completaa.mp3";

// Sequencia de decoracoes que aparecem entre os paragrafos da carta
const DECO_SEQUENCIA = ["flower", "sparkle", "heart", "flower", "sparkle"];

// Detecta preferencia por movimento reduzido (acessibilidade)
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/* ------------------------------------------------------------
   3. COMPONENTE "FLOR"
   Cria uma florzinha feita só com CSS (5 petalas + miolo),
   usada no buque do topo, no buque final e nas decoracoes
   dentro da carta.
------------------------------------------------------------ */
function createFlower({
  size = 70,
  left = 50,
  top = 50,
  rotate = 0,
  petalColor = "var(--color-rose-mid)",
  centerColor = "var(--color-gold)",
  blurred = false,
} = {}) {
  const flower = document.createElement("span");
  flower.className = "flower" + (blurred ? " is-blurred" : "");
  flower.style.setProperty("--size", `${size}px`);
  flower.style.setProperty("--rotate", `${rotate}deg`);
  flower.style.setProperty("--petal-color", petalColor);
  flower.style.setProperty("--center-color", centerColor);
  flower.style.left = `${left}%`;
  flower.style.top = `${top}%`;

  for (let i = 0; i < 5; i++) {
    const petal = document.createElement("span");
    petal.className = "flower-petal";
    flower.appendChild(petal);
  }

  const center = document.createElement("span");
  center.className = "flower-center";
  flower.appendChild(center);

  return flower;
}

/* Preenche o buque atrás do envelope (tela inicial) */
function populateHeroBouquet() {
  const container = document.getElementById("heroBouquet");
  if (!container) return;

  const isSmall = window.innerWidth < 480;

  const flowers = [
    { size: 170, left: 18, top: 28, rotate: -12, petalColor: "var(--color-rose-light)", blurred: true },
    { size: 140, left: 84, top: 22, rotate: 18, petalColor: "var(--color-rose-mid)", blurred: true },
    { size: 110, left: 14, top: 68, rotate: 8, petalColor: "var(--color-rose-mid)", blurred: true },
    { size: 130, left: 88, top: 70, rotate: -6, petalColor: "var(--color-rose-light)", blurred: true },
    { size: 78, left: 26, top: 48, rotate: 20, petalColor: "var(--color-rose-deep)" },
    { size: 64, left: 76, top: 46, rotate: -16, petalColor: "var(--color-rose-mid)" },
    { size: 56, left: 50, top: 12, rotate: 4, petalColor: "var(--color-rose-light)" },
  ];

  const list = isSmall ? flowers.slice(0, 5) : flowers;

  list.forEach((cfg) => container.appendChild(createFlower(cfg)));
}

/* Preenche o buque da secao final.
   Cada flor tem uma posicao "espalhada" (start) e uma
   posicao "convergida" (final), trocadas via classe .in-view */
function populateFinalBouquet() {
  const container = document.getElementById("finalBouquet");
  if (!container) return;

  const isSmall = window.innerWidth < 480;

  const flowers = [
    { start: { left: -8, top: 18 }, end: { left: 8, top: 16 }, size: 130, petalColor: "var(--color-rose-light)", rotate: -10, blurred: true },
    { start: { left: 108, top: 22 }, end: { left: 90, top: 18 }, size: 150, petalColor: "var(--color-rose-mid)", rotate: 16, blurred: true },
    { start: { left: -10, top: 86 }, end: { left: 12, top: 84 }, size: 120, petalColor: "var(--color-rose-mid)", rotate: 6, blurred: true },
    { start: { left: 110, top: 84 }, end: { left: 88, top: 86 }, size: 140, petalColor: "var(--color-rose-light)", rotate: -8, blurred: true },
    { start: { left: 50, top: -12 }, end: { left: 50, top: 8 }, size: 90, petalColor: "var(--color-rose-deep)", rotate: 4 },
  ];

  const list = isSmall ? flowers.slice(0, 4) : flowers;

  list.forEach((cfg, i) => {
    const el = createFlower({
      size: cfg.size,
      left: cfg.start.left,
      top: cfg.start.top,
      rotate: cfg.rotate,
      petalColor: cfg.petalColor,
      blurred: cfg.blurred,
    });
    el.style.setProperty("--delay", `${i * 0.12}s`);
    container.appendChild(el);

    // Guarda a posicao final para o observer aplicar depois
    el.dataset.endLeft = cfg.end.left;
    el.dataset.endTop = cfg.end.top;
  });
}

/* ------------------------------------------------------------
   4. RENDERIZACAO DA CARTA
   Divide cartaTexto em paragrafos (separados por linha em
   branco) e cria um <p> para cada um, intercalando pequenas
   decoracoes (flor, coracao, brilho).
------------------------------------------------------------ */
function renderLetter() {
  const content = document.getElementById("letterContent");
  if (!content) return;

  const paragrafos = cartaTexto
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter((p) => p.length > 0);

  paragrafos.forEach((texto, index) => {
    const p = document.createElement("p");
    p.textContent = texto;
    if (index === 0) p.classList.add("letter-greeting");
    content.appendChild(p);

    // Insere uma decoracao apos alguns paragrafos (nao no ultimo)
    const ehUltimo = index === paragrafos.length - 1;
    if (!ehUltimo && index % 2 === 1) {
      const tipo = DECO_SEQUENCIA[index % DECO_SEQUENCIA.length];
      content.appendChild(createDeco(tipo));
    }
  });
}

/* Cria um pequeno divisor decorativo entre paragrafos */
function createDeco(tipo) {
  const wrapper = document.createElement("div");
  wrapper.className = `deco deco-${tipo}`;
  wrapper.setAttribute("aria-hidden", "true");

  if (tipo === "flower") {
    const flower = createFlower({
      size: 38,
      left: 0,
      top: 0,
      rotate: Math.random() > 0.5 ? 14 : -14,
      petalColor: "var(--color-rose-mid)",
      centerColor: "var(--color-gold)",
    });
    flower.style.position = "relative";
    flower.style.transform = `rotate(${flower.style.getPropertyValue("--rotate")})`;
    wrapper.appendChild(flower);
  } else if (tipo === "heart") {
    wrapper.innerHTML = '<span class="deco-heart"></span>';
  } else if (tipo === "sparkle") {
    wrapper.innerHTML = '<span class="deco-sparkle"></span>';
  }

  return wrapper;
}

/* ------------------------------------------------------------
   5. ANIMACAO DE ENTRADA (Intersection Observer)
   Cada paragrafo e decoracao recebe a classe .visible quando
   entra na area visivel da tela, disparando o fade-in + subida
   suave definidos no CSS.
------------------------------------------------------------ */
function setupRevealObserver() {
  const targets = document.querySelectorAll(
    "#letterContent p, #letterContent .deco"
  );

  if (prefersReducedMotion) {
    targets.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ------------------------------------------------------------
   6. ABERTURA DO ENVELOPE
   Sequencia ao clicar/tocar (ou Enter/Espaco):
     1. .open   -> a aba levanta e a cartinha sobe (peek)
     2. .zoom   -> a cartinha "se aproxima" (aumenta) e o resto
                   do envelope/hero desaparece
     3. a capa de transicao (.page-cover) cobre a tela
     4. o hero e escondido e a rolagem e liberada -- a carta
        grande (com o texto) ja aparece na tela
     5. a capa some, revelando o texto
------------------------------------------------------------ */
function setupEnvelope() {
  const envelope = document.getElementById("envelope");
  const hero = document.getElementById("hero");
  const cover = document.getElementById("pageCover");
  const letterContent = document.getElementById("letterContent");
  if (!envelope || !hero || !cover) return;

  let aberto = false;

  function abrir() {
    if (aberto) return;
    aberto = true;
    envelope.setAttribute("aria-label", "Carta aberta");

    // Atalho para quem prefere pouca/nenhuma animacao:
    // troca de tela quase instantaneamente.
    if (prefersReducedMotion) {
      hero.style.display = "none";
      document.body.classList.remove("pre-open");
      if (letterContent) letterContent.focus();
      return;
    }

    // Passo 1: aba abre e a carta espia para fora do envelope
    envelope.classList.add("open");

    // Passo 2: a cartinha "se aproxima" da tela e o resto some
    setTimeout(() => hero.classList.add("zoom"), 950);

    // Passo 3: a capa cor de papel cobre a tela
    setTimeout(() => cover.classList.add("show"), 1500);

    // Passo 4: troca o hero pela carta grande e libera a rolagem
    setTimeout(() => {
      hero.style.display = "none";
      document.body.classList.remove("pre-open");
      if (letterContent) letterContent.focus();
    }, 2150);

    // Passo 5: a capa some, revelando o texto da carta
    setTimeout(() => cover.classList.remove("show"), 2200);

    // Limpeza final
    setTimeout(() => {
      cover.style.display = "none";
    }, 2900);
  }

  envelope.addEventListener("click", abrir);
  envelope.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
      e.preventDefault();
      abrir();
    }
  });
}

/* ------------------------------------------------------------
   7. PETALAS CAINDO
   Cria pequenas petalas que caem suavemente pela tela.
   A quantidade/tamanho diminui quando a secao final esta
   visivel (ver setupFinalObserver).
------------------------------------------------------------ */
let petalasNoFinal = false;

function spawnPetal() {
  const layer = document.getElementById("petalsLayer");
  if (!layer) return;

  const cores = [
    "var(--color-rose-light)",
    "var(--color-rose-mid)",
    "var(--color-rose-deep)",
  ];

  const petal = document.createElement("span");
  petal.className = "falling-petal";

  const tamanhoBase = petalasNoFinal ? 8 : 14;
  const tamanho = tamanhoBase + Math.random() * 8;
  const duracao = (petalasNoFinal ? 9 : 12) + Math.random() * 8;

  petal.style.setProperty("--start-left", `${Math.random() * 100}%`);
  petal.style.setProperty("--size", `${tamanho}px`);
  petal.style.setProperty("--duration", `${duracao}s`);
  petal.style.setProperty("--delay", `${Math.random() * 1.5}s`);
  petal.style.setProperty("--drift", `${(Math.random() - 0.5) * 160}px`);
  petal.style.setProperty("--start-rotate", `${Math.random() * 360}deg`);
  petal.style.setProperty(
    "--max-opacity",
    `${petalasNoFinal ? 0.35 : 0.55 + Math.random() * 0.3}`
  );
  petal.style.setProperty("--petal-color", cores[Math.floor(Math.random() * cores.length)]);

  petal.addEventListener("animationend", () => petal.remove());
  layer.appendChild(petal);
}

function setupPetals() {
  if (prefersReducedMotion) return;

  const intervalo = window.innerWidth < 480 ? 1100 : 750;

  // Primeiras petalas aparecem logo, depois em intervalos regulares
  for (let i = 0; i < 4; i++) {
    setTimeout(spawnPetal, i * 350);
  }

  setInterval(() => {
    spawnPetal();
    // Quando a secao final esta visivel, gera petalas com menos
    // frequencia tambem (alem de menores, conforme spawnPetal)
    if (petalasNoFinal && Math.random() < 0.4) spawnPetal();
  }, intervalo);
}

/* ------------------------------------------------------------
   8. SECAO FINAL
   Quando a secao final entra na tela:
     - as flores do buque final se movem para suas posicoes
       "convergidas" (mais proximas do texto)
     - as petalas passam a cair menores e mais devagar
     - a mensagem final e a assinatura aparecem com fade
------------------------------------------------------------ */
function setupFinalObserver() {
  const final = document.getElementById("final");
  if (!final) return;

  if (prefersReducedMotion) {
    final.classList.add("in-view");
    petalasNoFinal = true;
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          final.classList.add("in-view");
          petalasNoFinal = true;

          // Move cada flor do buque para sua posicao convergida
          final.querySelectorAll(".final-bouquet .flower").forEach((el) => {
            const endLeft = el.dataset.endLeft;
            const endTop = el.dataset.endTop;
            if (endLeft !== undefined) el.style.left = `${endLeft}%`;
            if (endTop !== undefined) el.style.top = `${endTop}%`;
          });

          observer.unobserve(entry.target);
        } else {
          petalasNoFinal = false;
        }
      });
    },
    { threshold: 0.35 }
  );

  observer.observe(final);
}

/* ------------------------------------------------------------
   9. BOTAO DE MUSICA
   Alterna play/pause de um audio de fundo. Se nenhum arquivo
   foi configurado em MUSICA_URL, o botao informa isso
   discretamente (sem travar a experiencia).
------------------------------------------------------------ */
function setupMusic() {
  const btn = document.getElementById("musicBtn");
  const audio = document.getElementById("bgAudio");
  if (!btn || !audio) return;

  let configurado = false;

  btn.addEventListener("click", () => {
    // Define a fonte do audio apenas na primeira interacao
    if (!configurado) {
      if (!MUSICA_URL) {
        btn.classList.add("playing");
        btn.querySelector(".music-label").textContent = "Em breve";
        setTimeout(() => {
          btn.classList.remove("playing");
          btn.querySelector(".music-label").textContent = "Música";
        }, 1600);
        return;
      }
      audio.src = MUSICA_URL;
      configurado = true;
    }

    if (audio.paused) {
      audio
        .play()
        .then(() => {
          btn.classList.add("playing");
          btn.setAttribute("aria-pressed", "true");
        })
        .catch(() => {
          // Reproducao automatica bloqueada pelo navegador; o
          // usuario pode tentar novamente tocando no botao.
        });
    } else {
      audio.pause();
      btn.classList.remove("playing");
      btn.setAttribute("aria-pressed", "false");
    }
  });
}

/* ------------------------------------------------------------
   10. INICIALIZACAO
------------------------------------------------------------ */
document.addEventListener("DOMContentLoaded", () => {
  populateHeroBouquet();
  populateFinalBouquet();
  renderLetter();
  setupRevealObserver();
  setupEnvelope();
  setupPetals();
  setupFinalObserver();
  setupMusic();
});
