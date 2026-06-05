import { useState, useEffect, useRef } from "react";
import Clube1 from "./assets/clube1.jpg";
import Clube2 from "./assets/clube2.jpg";
import Clube3 from "./assets/clube3.jpg";
import Clube4 from "./assets/clube4.jpg";
import Shopping from "./assets/shopping.jpg";

// =====================================================
// 🌸 SITE PARA RAFAELA SOARES 🌸
// Feito com amor por você, para ela ❤️
// =====================================================

// =====================================================
// 📸 IMPORTE SUAS FOTOS AQUI
// Exemplo: import fotoPrincipal from "./assets/fotoPrincipal.jpg"
//          import foto1 from "./assets/foto1.jpg"
//          import foto2 from "./assets/foto2.jpg"
//          import foto3 from "./assets/foto3.jpg"
//          import foto4 from "./assets/foto4.jpg"
// Depois substitua as props src={null} pelo import correspondente
// =====================================================

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Tenor+Sans&display=swap');

  :root {
    --cream: #fdf6ee;
    --blush: #f2c4c4;
    --rose: #c9717b;
    --deep-rose: #8b3d45;
    --gold: #c8a96e;
    --text: #3a2a2a;
    --soft: #f7ede8;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    background: var(--cream);
    color: var(--text);
    font-family: 'Tenor Sans', sans-serif;
    overflow-x: hidden;
  }

  /* ── HERO ── */
  .hero {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
    background: linear-gradient(160deg, #fdf0e8 0%, #fde8e8 50%, #fdf6ee 100%);
  }

  .petals-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
  }

  .petal {
    position: absolute;
    font-size: 1.2rem;
    opacity: 0;
    animation: fall linear infinite;
  }

  @keyframes fall {
    0%   { transform: translateY(-60px) rotate(0deg); opacity: 0.7; }
    100% { transform: translateY(110vh) rotate(360deg); opacity: 0; }
  }

  .hero-inner {
    text-align: center;
    z-index: 2;
    padding: 2rem;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(40px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .hero-eyebrow {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: clamp(1rem, 2.5vw, 1.3rem);
    color: var(--rose);
    letter-spacing: 0.15em;
    margin-bottom: 1rem;
    animation: fadeUp 1.4s 0.2s ease both;
  }

  .hero-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(3.5rem, 10vw, 7rem);
    font-weight: 300;
    line-height: 1;
    color: var(--deep-rose);
    letter-spacing: -0.01em;
    animation: fadeUp 1.4s 0.4s ease both;
  }

  .hero-name span {
    display: block;
    font-style: italic;
    color: var(--rose);
  }

  .hero-divider {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    margin: 1.5rem auto;
    animation: fadeUp 1.4s 0.6s ease both;
  }

  .hero-divider::before,
  .hero-divider::after {
    content: '';
    display: block;
    width: 80px;
    height: 1px;
    background: linear-gradient(to right, transparent, var(--gold));
  }
  .hero-divider::after { background: linear-gradient(to left, transparent, var(--gold)); }

  .hero-date-badge {
    display: inline-block;
    border: 1px solid var(--gold);
    padding: 0.4rem 1.2rem;
    font-size: 0.75rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 1rem;
    animation: fadeUp 1.4s 0.3s ease both;
  }

  .hero-sub {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: clamp(1.1rem, 3vw, 1.5rem);
    color: var(--text);
    opacity: 0.75;
    max-width: 440px;
    line-height: 1.7;
    animation: fadeUp 1.4s 0.8s ease both;
    margin: 0 auto;
  }

  .scroll-hint {
    position: absolute;
    bottom: 2.5rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.4rem;
    opacity: 0.45;
    font-size: 0.7rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    animation: bounce 2s infinite;
  }

  @keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50%       { transform: translateY(6px); }
  }

  /* ── FOTO PRINCIPAL ── */
  .photo-hero {
    background: var(--soft);
    padding: 5rem 1.5rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
  }

  .photo-frame-main {
    width: min(420px, 90vw);
    border-radius: 2px;
    overflow: hidden;
    position: relative;
    box-shadow: 0 20px 60px rgba(139,61,69,0.18);
    background: linear-gradient(135deg, #f2c4c4 0%, #c9717b 100%);
  }

  /* Placeholder quando não há foto */
  .photo-placeholder {
    width: 100%;
    aspect-ratio: 3/4;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 1.1rem;
    color: rgba(255,255,255,0.8);
    flex-direction: column;
    gap: 0.5rem;
  }

  .photo-frame-main img {
    width: 100%;
    height: auto;         /* altura automática — foto aparece inteira, sem corte */
    display: block;
    object-fit: contain;
  }

  .photo-caption {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 1.15rem;
    color: var(--deep-rose);
    letter-spacing: 0.05em;
    text-align: center;
  }

  /* ── GALERIA ── */
  .gallery-section {
    padding: 5rem 1.5rem;
    max-width: 1100px;
    margin: 0 auto;
  }

  .section-label {
    text-align: center;
    margin-bottom: 3rem;
  }

  .section-label h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2rem, 6vw, 3.5rem);
    font-weight: 300;
    color: var(--deep-rose);
    font-style: italic;
  }

  .section-label p {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    color: var(--rose);
    margin-top: 0.5rem;
    font-size: 1.05rem;
  }

  .gallery-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.25rem;
  }

  .gallery-card {
    position: relative;
    border-radius: 2px;
    overflow: hidden;
    cursor: pointer;
    transition: transform 0.4s ease, box-shadow 0.4s ease;
    background: linear-gradient(135deg, #fde8e8, #c9717b);
  }

  .gallery-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 40px rgba(139,61,69,0.2);
  }

  .gallery-card:nth-child(2) { margin-top: 1.5rem; }
  .gallery-card:nth-child(4) { margin-top: -1.5rem; }

  /* Foto da galeria — aparece inteira */
  .gallery-card img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
  }

  /* Placeholder da galeria quando não há foto */
  .gallery-placeholder {
    width: 100%;
    aspect-ratio: 4/5;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 0.9rem;
    color: rgba(255,255,255,0.7);
    flex-direction: column;
    gap: 0.4rem;
  }

  .gallery-img-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(139,61,69,0.6) 0%, transparent 50%);
    opacity: 0;
    transition: opacity 0.3s;
    display: flex;
    align-items: flex-end;
    padding: 1rem;
    pointer-events: none;
  }

  .gallery-card:hover .gallery-img-overlay { opacity: 1; }

  .gallery-img-label {
    color: white;
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 1rem;
  }

  /* ── SONHOS (substitui linha do tempo de viagem/aliança) ── */
  .dreams-section {
    background: var(--soft);
    padding: 5rem 1.5rem;
  }

  .dreams-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 1.5rem;
    max-width: 900px;
    margin: 2.5rem auto 0;
  }

  .dream-card {
    background: white;
    border: 1px solid rgba(200,169,110,0.3);
    border-radius: 4px;
    padding: 2rem 1.5rem;
    text-align: center;
    position: relative;
    overflow: hidden;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }

  .dream-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 30px rgba(139,61,69,0.12);
  }

  .dream-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(to right, var(--blush), var(--gold));
  }

  .dream-emoji { font-size: 2.5rem; display: block; margin-bottom: 1rem; }

  .dream-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.3rem;
    color: var(--deep-rose);
    margin-bottom: 0.5rem;
  }

  .dream-desc {
    font-size: 0.85rem;
    line-height: 1.7;
    color: #5a3a3a;
    opacity: 0.8;
  }

  .dream-tag {
    display: inline-block;
    margin-top: 1rem;
    font-size: 0.65rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gold);
    border: 1px solid var(--gold);
    padding: 0.2rem 0.7rem;
    border-radius: 20px;
  }

  /* ── MENSAGEM DE AMOR ── */
  .love-section {
    background: linear-gradient(160deg, #8b3d45 0%, #c9717b 100%);
    padding: 6rem 2rem;
    text-align: center;
    position: relative;
    overflow: hidden;
  }

  .love-section::before {
    content: '❤';
    position: absolute;
    font-size: 30rem;
    opacity: 0.04;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }

  .love-quote {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: clamp(1.6rem, 5vw, 3rem);
    color: white;
    max-width: 700px;
    margin: 0 auto 2rem;
    line-height: 1.5;
    position: relative;
    z-index: 1;
  }

  .love-quote::before { content: '\u201C'; }
  .love-quote::after  { content: '\u201D'; }

  .love-signature {
    font-family: 'Tenor Sans', sans-serif;
    font-size: 0.8rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.6);
    position: relative;
    z-index: 1;
  }

  /* ── LINHA DO TEMPO ── */
  .timeline-section {
    padding: 5rem 1.5rem;
    max-width: 700px;
    margin: 0 auto;
  }

  .timeline-item {
    display: flex;
    gap: 1.5rem;
    margin-bottom: 2.5rem;
    position: relative;
    opacity: 0;
    transform: translateX(-20px);
    transition: all 0.7s ease;
  }

  .timeline-item.visible {
    opacity: 1;
    transform: translateX(0);
  }

  .timeline-item::before {
    content: '';
    position: absolute;
    left: 26px;
    top: 54px;
    bottom: -2.5rem;
    width: 1px;
    background: linear-gradient(to bottom, var(--gold), transparent);
  }

  .timeline-item:last-child::before { display: none; }

  .timeline-dot {
    min-width: 54px;
    height: 54px;
    border-radius: 50%;
    background: var(--soft);
    border: 2px solid var(--gold);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.3rem;
    flex-shrink: 0;
    position: relative;
    z-index: 1;
  }

  .timeline-content { padding-top: 0.5rem; }

  .timeline-date {
    font-size: 0.75rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 0.3rem;
  }

  .timeline-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.4rem;
    color: var(--deep-rose);
    margin-bottom: 0.3rem;
  }

  .timeline-desc {
    font-size: 0.9rem;
    line-height: 1.7;
    color: #5a3a3a;
    opacity: 0.8;
  }

  /* ── CONTADOR ── */
  .counter-section {
    background: var(--cream);
    padding: 5rem 2rem;
    text-align: center;
  }

  .counter-grid {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 2.5rem;
    margin-top: 2.5rem;
  }

  .counter-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.3rem;
  }

  .counter-number {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2.5rem, 8vw, 4.5rem);
    font-weight: 300;
    color: var(--deep-rose);
    line-height: 1;
  }

  .counter-label {
    font-size: 0.7rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: var(--rose);
  }

  /* ── FOOTER ── */
  footer {
    background: var(--deep-rose);
    color: rgba(255,255,255,0.7);
    text-align: center;
    padding: 3rem 1.5rem;
  }

  footer .footer-heart {
    font-size: 2rem;
    display: block;
    margin-bottom: 1rem;
    animation: heartbeat 1.5s ease infinite;
  }

  @keyframes heartbeat {
    0%, 100% { transform: scale(1); }
    30%       { transform: scale(1.2); }
    60%       { transform: scale(1.05); }
  }

  footer p {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 1rem;
    margin-bottom: 0.5rem;
  }

  footer small {
    font-size: 0.7rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    opacity: 0.4;
  }

  /* ── RESPONSIVO ── */
  @media (max-width: 600px) {
    .gallery-card:nth-child(2),
    .gallery-card:nth-child(4) { margin-top: 0; }
    .gallery-grid { grid-template-columns: 1fr 1fr; gap: 0.75rem; }
    .counter-grid { gap: 1.5rem; }
    .timeline-item::before { left: 26px; }
    .dreams-grid { grid-template-columns: 1fr; }
  }
`;

// =====================================================
// 📅 DATA DE INÍCIO DO RELACIONAMENTO — 21/12/2025
// =====================================================
const START_DATE = new Date(2025, 11, 21); // 21 de Dezembro de 2025

// =====================================================
// 💬 MENSAGEM DE AMOR
// Altere para a sua mensagem pessoal!
// =====================================================
const LOVE_MESSAGE =
  "Desde o dia 21 de dezembro, cada manhã ficou mais bonita e cada momento ganhou um novo sentido. Você é a melhor coisa que aconteceu pra mim.";

// =====================================================
// 📅 LINHA DO TEMPO — Nossa história
// Edite as datas e descrições com os momentos reais de vocês!
// =====================================================
const MOMENTS = [
  {
    emoji: "✨",
    date: "17/01/2026",
    title: "Quando eu te conheci",
    // ← Conte como foi o primeiro encontro de vocês!
    desc: "Aquele dia em que tudo mudou pra sempre. Eu não sabia ainda, mas estava do lado da pessoa mais importante da minha vida.",
  },
  {
    emoji: "💌",
    date: "17/01/2026",
    title: "O beijo que eu não esqueço",
    // ← Conta como foi!
    desc: "Esse momento ficará guardado pra sempre no meu coração.",
  },
  {
    emoji: "🌹",
    date: "21 de Dezembro de 2025",
    title: "Você disse sim",
    desc: "E desde então, cada dia tem sido mais especial que o anterior. Obrigado por escolher ficar ao meu lado.",
  },
];

// =====================================================
// 🌍 SONHOS E PLANOS DO CASAL
// Coisas que vocês ainda vão viver juntos!
// Adicione ou remova sonhos à vontade.
// =====================================================
const DREAMS = [
  {
    emoji: "✈️",
    title: "Nossa primeira viagem",
    desc: "Um destino ainda não escolhido, mas já cheio de expectativa. Mal posso esperar pra explorar o mundo ao seu lado.",
    tag: "em breve",
  },
  {
    emoji: "💍",
    title: "Nossa aliança",
    desc: "Um símbolo que ainda vai chegar — mas o compromisso já existe em cada gesto, em cada escolha, em cada dia juntos.",
    tag: "um dia",
  },
  {
    emoji: "🏠",
    title: "Nosso cantinho",
    desc: "Uma casa que vai ter o seu cheiro, o seu sorriso, e tudo que for nosso. Esse sonho eu quero construir com você.",
    tag: "nosso sonho",
  },
];

// =====================================================
// 🖼️ FOTOS DA GALERIA
// Substitua src={null} pelo import da sua foto.
// Exemplo: src={foto1}
// E troque o label pela legenda que você quiser.
// =====================================================
const GALLERY = [
  { src: Clube1, label: "Nossa memória favorita" },
  { src: Clube2, label: "Sempre juntos" },
  { src: Clube3, label: "Momentos assim" },
  { src: Clube4, label: "E muitos mais por vir" },
];
// ── Pétalas animadas ──────────────────────────────
function Petals() {
  const petals = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 8}s`,
    duration: `${6 + Math.random() * 6}s`,
    size: `${0.8 + Math.random() * 0.8}rem`,
  }));

  return (
    <div className="petals-bg">
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal"
          style={{
            left: p.left,
            top: "-30px",
            animationDelay: p.delay,
            animationDuration: p.duration,
            fontSize: p.size,
          }}
        >
          🌸
        </span>
      ))}
    </div>
  );
}

// ── Contador de tempo juntos ─────────────────────
function useCounter() {
  const [elapsed, setElapsed] = useState({});

  useEffect(() => {
    function calc() {
      const now = new Date();
      const diff = now - START_DATE;
      if (diff < 0) return;
      const totalDays  = Math.floor(diff / 86400000);
      const years      = Math.floor(totalDays / 365.25);
      const months     = Math.floor(totalDays / 30.44);
      const hours      = Math.floor((diff % 86400000) / 3600000);
      const minutes    = Math.floor((diff % 3600000) / 60000);
      setElapsed({ years, months, days: totalDays, hours, minutes });
    }
    calc();
    const id = setInterval(calc, 30000);
    return () => clearInterval(id);
  }, []);

  return elapsed;
}

// ── Timeline com scroll reveal ────────────────────
function TimelineItem({ item, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`timeline-item ${visible ? "visible" : ""}`}
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      <div className="timeline-dot">{item.emoji}</div>
      <div className="timeline-content">
        <div className="timeline-date">{item.date}</div>
        <div className="timeline-title">{item.title}</div>
        <p className="timeline-desc">{item.desc}</p>
      </div>
    </div>
  );
}

// ── Componente principal ──────────────────────────
export default function RafaelaSite() {
  const counter = useCounter();

  return (
    <>
      <style>{style}</style>

      {/* ── HERO ── */}
      <section className="hero">
        <Petals />
        <div className="hero-inner">
          <p className="hero-eyebrow">com todo o meu amor, para</p>
          <h1 className="hero-name">
            Rafaela
            <span>Soares</span>
          </h1>
          <div className="hero-divider">
            <span style={{ color: "var(--rose)", fontSize: "1.2rem" }}>❤</span>
          </div>
          <div className="hero-date-badge">juntos desde 21 · 12 · 2025</div>
          <p className="hero-sub">
            Um cantinho na internet feito só pra você.
          </p>
        </div>
        <div className="scroll-hint">
          <span>↓</span>
          <span>role para baixo</span>
        </div>
      </section>

      {/* ── FOTO PRINCIPAL ── */}
      {/*
       * 📸 FOTO PRINCIPAL
       * 1. No topo do arquivo, adicione: import fotoPrincipal from "./assets/fotoPrincipal.jpg"
       * 2. Substitua src={null} por src={fotoPrincipal}
       * 3. Troque a legenda pelo que você quiser escrever
      */}
      <section className="photo-hero">
        <div className="photo-frame-main">
          <img src={Shopping} alt="Foto principal do casal" />
          
        </div>
      </section>

      {/* ── CONTADOR ── */}
      <section className="counter-section">
        <div className="section-label">
          <h2>Juntos há</h2>
          <p>e cada segundo conta</p>
        </div>
        <div className="counter-grid">
          <div className="counter-item">
            <span className="counter-number">{counter.months ?? 0}</span>
            <span className="counter-label">meses</span>
          </div>
          <div className="counter-item">
            <span className="counter-number">{counter.days ?? 0}</span>
            <span className="counter-label">dias</span>
          </div>
          <div className="counter-item">
            <span className="counter-number">{counter.hours ?? 0}</span>
            <span className="counter-label">horas</span>
          </div>
          <div className="counter-item">
            <span className="counter-number">{counter.minutes ?? 0}</span>
            <span className="counter-label">minutos</span>
          </div>
        </div>
      </section>

      {/* ── LINHA DO TEMPO ── */}
      <section className="timeline-section">
        <div className="section-label">
          <h2>A nossa história</h2>
          <p>tudo que construímos juntos</p>
        </div>
        {MOMENTS.map((item, i) => (
          <TimelineItem key={i} item={item} index={i} />
        ))}
      </section>

      {/* ── MENSAGEM DE AMOR ── */}
      <section className="love-section">
        <p className="love-quote">{LOVE_MESSAGE}</p>
        <p className="love-signature">— com amor, pra você</p>
      </section>

      {/* ── GALERIA ── */}
      {/*
       * 📸 GALERIA DE FOTOS
       * 1. Importe as fotos no topo do arquivo
       * 2. No array GALLERY lá em cima, substitua src: null pelo import de cada foto
       *    Exemplo: src: foto1
      */}
      <section className="gallery-section">
        <div className="section-label">
          <h2>Nossas memórias</h2>
          <p>momentos que eu guardo no coração</p>
        </div>
        <div className="gallery-grid">
          {GALLERY.map((item, i) => (
            <div key={i} className="gallery-card">
              {item.src ? (
                <img src={item.src} alt={item.label} />
              ) : (
                /* Placeholder — some quando você adicionar a foto */
                <div className="gallery-placeholder">
                  <span>📸</span>
                  <span>Foto {i + 1}</span>
                </div>
              )}
              <div className="gallery-img-overlay">
                <span className="gallery-img-label">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SONHOS E PLANOS ── */}
      <section className="dreams-section">
        <div className="section-label">
          <h2>O que ainda vem por aí</h2>
          <p>sonhos que vamos viver juntos</p>
        </div>
        <div className="dreams-grid">
          {DREAMS.map((d, i) => (
            <div key={i} className="dream-card">
              <span className="dream-emoji">{d.emoji}</span>
              <div className="dream-title">{d.title}</div>
              <p className="dream-desc">{d.desc}</p>
              <span className="dream-tag">{d.tag}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <span className="footer-heart">❤</span>
        <p>Feito com amor pra Rafaela Soares</p>
        <small>desde 21 · 12 · 2025 · sempre</small>
      </footer>
    </>
  );
}