const canvas = document.getElementById("vumeter");
const ctx = canvas.getContext("2d");
const loadBtn = document.getElementById("loadButton");
const toggleBtn = document.getElementById("toggleButton");
const fileInput = document.getElementById("fileInput");
const readout = document.getElementById("volumeDisplay");

let config = {
  columns: 8,
  gap: 8,
  fftSize: 1024,
  decay: 0.88,
  gainScale: 2.5
};

let audioCtx = null;
let analyser = null;
let data = null;
let audio = null;
let objectUrl = null;
let smoothLevel = 0;

fetch("./assets/meter-config.json")
  .then((res) => (res.ok ? res.json() : null))
  .then((loaded) => {
    if (loaded) config = { ...config, ...loaded };
  })
  .catch(() => {});

loadBtn.addEventListener("click", () => fileInput.click());

fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];
  if (!file) return;
  if (objectUrl) URL.revokeObjectURL(objectUrl);
  objectUrl = URL.createObjectURL(file);

  if (!audio) {
    audio = new Audio();
    audio.loop = true;
  }
  audio.src = objectUrl;

  if (!audioCtx) {
    audioCtx = new AudioContext();
    const src = audioCtx.createMediaElementSource(audio);
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = config.fftSize;
    data = new Uint8Array(analyser.fftSize);
    src.connect(analyser);
    analyser.connect(audioCtx.destination);
  }
  toggleBtn.disabled = false;
  toggleBtn.textContent = "Play";
});

toggleBtn.addEventListener("click", async () => {
  if (!audio) return;
  if (audioCtx.state === "suspended") await audioCtx.resume();
  if (audio.paused) {
    await audio.play();
    toggleBtn.textContent = "Pause";
  } else {
    audio.pause();
    toggleBtn.textContent = "Play";
  }
});

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  let rms = 0;
  if (analyser && audio && !audio.paused) {
    analyser.getByteTimeDomainData(data);
    let sumSq = 0;
    for (let i = 0; i < data.length; i++) {
      const n = (data[i] - 128) / 128;
      sumSq += n * n;
    }
    rms = Math.sqrt(sumSq / data.length);
  }
  smoothLevel = rms > smoothLevel ? rms : smoothLevel * config.decay;

  const cols = config.columns;
  const gap = config.gap;
  const barW = (canvas.width - gap * (cols + 1)) / cols;
  const activeCols = Math.round(Math.min(1, smoothLevel * config.gainScale) * cols);

  for (let i = 0; i < cols; i++) {
    const ratio = (i + 1) / cols;
    const h = Math.max(12, canvas.height * (0.25 + ratio * 0.65));
    const x = gap + i * (barW + gap);
    const y = canvas.height - h - 8;
    const lit = i < activeCols;

    ctx.fillStyle = !lit ? "#1f242b" : i >= 6 ? "#ef4444" : i >= 4 ? "#f59e0b" : "#22c55e";
    ctx.fillRect(x, y, barW, h);
  }

  const db = smoothLevel > 1e-4 ? (20 * Math.log10(smoothLevel)).toFixed(1) : "-inf";
  readout.textContent = `${db} dB`;
  requestAnimationFrame(draw);
}

draw();
