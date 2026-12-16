// ===== CONFIGURAÇÃO DAS FOTOS =====
// Substitua os nomes abaixo pelos nomes reais das fotos que você subiu na pasta "fotos"
const FOTOS = [
  "fotos/foto.jpg",
  "fotos/foto1.jpg",
  "fotos/foto2.jpg",
  "fotos/foto3.jpg",
  "fotos/foto4.jpg",
  "fotos/foto5.jpg",
  "fotos/foto6.jpg",
  "fotos/foto7.jpg",
  "fotos/foto8.jpg",
  "fotos/foto9.jpg",
  "fotos/foto10.jpg",
  "fotos/foto11.jpg",
  "fotos/foto12.jpg",
  "fotos/foto13.jpg",
  "fotos/foto14.jpg",
  "fotos/foto15.jpg",
  "fotos/foto16.jpg",
  "fotos/foto17.jpg",
  "fotos/foto18.jpg",
  "fotos/foto19.jpg",
  "fotos/foto20.jpg",
  "fotos/foto21.jpg",
  "fotos/foto22.jpg",
  "fotos/foto23.jpg",
  "fotos/foto24.jpg",
  "fotos/foto25.jpg",
  "fotos/foto26.jpg",
  "fotos/foto27.jpg",
  "fotos/foto28.jpg",
  "fotos/foto29.jpg",
];

// ===== GERAR GALERIA =====
const grid = document.getElementById("gridFotos");

FOTOS.forEach((src, index) => {
  const div = document.createElement("div");
  div.className = "foto-item";
  div.innerHTML = `<img src="${src}" alt="Foto da Estância Cachoeirinha ${index + 1}" loading="lazy" />`;
  div.addEventListener("click", () => abrirLightbox(index));
  grid.appendChild(div);
});

// ===== LIGHTBOX =====
const lightbox = document.getElementById("lightbox");
const imgLightbox = document.getElementById("imgLightbox");
const btnClose = document.querySelector(".close");
const btnPrev = document.querySelector(".prev");
const btnNext = document.querySelector(".next");

let indexAtual = 0;

function abrirLightbox(index) {
  indexAtual = index;
  imgLightbox.src = FOTOS[indexAtual];
  lightbox.classList.add("ativo");
  document.body.style.overflow = "hidden";
}

function fecharLightbox() {
  lightbox.classList.remove("ativo");
  document.body.style.overflow = "";
}

function mostrarFoto(index) {
  indexAtual = (index + FOTOS.length) % FOTOS.length;
  imgLightbox.src = FOTOS[indexAtual];
}

btnClose.addEventListener("click", fecharLightbox);
btnPrev.addEventListener("click", (e) => { e.stopPropagation(); mostrarFoto(indexAtual - 1); });
btnNext.addEventListener("click", (e) => { e.stopPropagation(); mostrarFoto(indexAtual + 1); });

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) fecharLightbox();
});

// Swipe (mobile)
let startX = 0;
lightbox.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
}, { passive: true });

lightbox.addEventListener("touchend", (e) => {
  const endX = e.changedTouches[0].clientX;
  const diff = startX - endX;
  if (Math.abs(diff) > 50) {
    if (diff > 0) mostrarFoto(indexAtual + 1);
    else mostrarFoto(indexAtual - 1);
  }
});

// Navegação teclado
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("ativo")) return;
  if (e.key === "Escape") fecharLightbox();
  if (e.key === "ArrowLeft") mostrarFoto(indexAtual - 1);
  if (e.key === "ArrowRight") mostrarFoto(indexAtual + 1);
});

// ===== CONFIGURAÇÃO DOS VÍDEOS =====
// Coloque os vídeos na pasta "fotos" (ou crie uma pasta "videos") e liste aqui
const VIDEOS = [
  "fotos/video1.mp4",
  "fotos/video2.mp4",
  "fotos/video3.mp4",
  "fotos/video4.mp4",
];

const gridVideos = document.getElementById("gridVideos");

VIDEOS.forEach((src) => {
  const div = document.createElement("div");
  div.className = "video-item";
  const video = document.createElement("video");
  video.src = src;
  video.preload = "metadata"; // não carrega o vídeo inteiro, só a capa
  video.playsInline = true;
  video.setAttribute("playsinline", ""); // importante para iOS
  div.appendChild(video);

  // Ao tocar, começa a reproduzir e mostra controles
  div.addEventListener("click", () => {
    if (video.paused) {
      // pausa os outros vídeos que estejam rodando
      document.querySelectorAll(".video-item video").forEach((v) => {
        if (v !== video) {
          v.pause();
          v.parentElement.classList.remove("playing");
        }
      });
      video.controls = true;
      video.play();
      div.classList.add("playing");
    }
  });

  video.addEventListener("pause", () => {
    if (video.currentTime === 0 || video.ended) {
      div.classList.remove("playing");
    }
  });

  gridVideos.appendChild(div);
});
