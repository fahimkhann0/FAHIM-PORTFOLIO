export default function blast(root, onRestore) {
  const pieces = [];
  const hidden = [];
  const sources = [];
  let rain;
  let stop;
  let button;

  function drop({ node, rect, style }, fromTop) {
    const piece = node.cloneNode(true);
    const left = fromTop ? Math.random() * (window.innerWidth - rect.width) : rect.left;
    const top = fromTop ? -40 : rect.top;
    Object.assign(piece.style, {
      position: "fixed", left: left + "px", top: top + "px",
      width: rect.width + "px", height: rect.height + "px", margin: "0",
      font: style.font, color: style.color, whiteSpace: "pre",
      zIndex: "2", pointerEvents: "none", visibility: "visible",
    });
    root.appendChild(piece);
    pieces.push(piece);

    const x = (Math.random() - 0.5) * 300;
    const spin = (Math.random() - 0.5) * 540;
    const floor = window.innerHeight - top - rect.height - Math.random() * 80;
    piece.animate(
      [
        { transform: "none" },
        { transform: `translate(${x}px, ${floor}px) rotate(${spin}deg)` },
      ],
      { duration: 1000 + Math.random() * 1000, easing: "ease-in", fill: "forwards" }
    );
  }

  function add(el, node, rect) {
    if (!rect.width || rect.bottom < 0 || rect.top > window.innerHeight) return;
    const computed = getComputedStyle(el);
    const source = { node, rect, style: { font: computed.font, color: computed.color } };
    sources.push(source);
    drop(source);
  }

  function explode() {
    root.querySelectorAll(".screen p").forEach((p) => {
      const text = p.firstChild;
      if (!text || text.nodeType !== 3) return;
      for (const word of text.textContent.matchAll(/\S+/g)) {
        const range = document.createRange();
        range.setStart(text, word.index);
        range.setEnd(text, word.index + word[0].length);
        const span = document.createElement("span");
        span.textContent = word[0];
        add(p, span, range.getBoundingClientRect());
      }
      hidden.push(p);
    });
    root.querySelectorAll(".chips button, form span, form input").forEach((el) => {
      add(el, el.cloneNode(true), el.getBoundingClientRect());
      hidden.push(el);
    });
    hidden.forEach((el) => (el.style.visibility = "hidden"));

    button = document.createElement("button");
    button.textContent = "⟳ RESTORE SYSTEM";
    button.onclick = onRestore;
    Object.assign(button.style, {
      position: "fixed", top: "20px", left: "50%", transform: "translateX(-50%)",
      zIndex: "5", background: "#000", whiteSpace: "nowrap",
    });
    root.appendChild(button);
    

    rain = setInterval(() => {
      for (let i = 0; i < 6 && sources.length; i++) {
        drop(sources[Math.floor(Math.random() * sources.length)], true);
      }
    }, 300);
    stop = setTimeout(() => clearInterval(rain), 15000);
  }

  const start = setTimeout(explode, 3000);
    const audio = new AudioContext();
  const comp = audio.createDynamicsCompressor();
  const gain = audio.createGain();
  gain.gain.value = 0.6;
  gain.connect(comp).connect(audio.destination);
  for (let i = 0; i < 4; i++) {
    const time = audio.currentTime + i * 0.75;
    [110, 165, 220].forEach((freq) => {
      const horn = audio.createOscillator();
      horn.type = "sawtooth";
      horn.frequency.setValueAtTime(freq * 1.4, time);
      horn.frequency.exponentialRampToValueAtTime(freq, time + 0.6);
      horn.connect(gain);
      horn.start(time);
      horn.stop(time + 0.6);
    });
  }

  return () => {
    audio.close();
    clearTimeout(start);
    clearTimeout(stop);
    clearInterval(rain);
    button?.remove();
    pieces.forEach((p) => p.remove());
    hidden.forEach((el) => (el.style.visibility = ""));
  };
}
