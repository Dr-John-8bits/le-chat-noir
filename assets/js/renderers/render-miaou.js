import { escapeHtml, prefersReducedMotion } from "../ui-states.js";

// Rubrique « Miaou Sessions » : une entrée par session, la plus récente en tête.
// Les photos vivent dans assets/media/miaou/<numéro>/, en WebP, déjà réduites :
// le carrousel ne fait que les afficher, sans aucune bibliothèque.
const SESSIONS = [
  {
    id: "01",
    title: "Miaou Session #01",
    date: "samedi 5 décembre 2026",
    place: "Le Bidule, 19 rue Henri Kolb, Lille",
    bandcamp: {
      album: "1640524167",
      href: "https://hometapingiskillingmusic.bandcamp.com/album/le-chat-noir-miaou-session-1",
      label: "Le Chat Noir · Miaou Session 1, par Home Taping Is Killing Music",
    },
    intro: [
      "Le Chat Noir a convié le public au Bidule pour la première MIAOU SESSION, un laboratoire public consacré aux musiques électroniques.",
      "Le temps d’une soirée, le Bidule est devenu un lieu d’observation, de recherche et d’expérimentation. Les instruments y ont été mis à l’épreuve, les machines ont dialogué entre elles, et les musiciens ont tenté, sous vos yeux, quelques expériences dont nul ne pouvait garantir l’issue.",
      "Toute la soirée a été retransmise en direct sur les ondes du Chat Noir. La voici en rediffusion, sets et interviews, dans l’ordre de passage.",
    ],
    artists: [
      {
        name: "Obsolete Lifeform",
        style: "human-generated electro",
        text: "Les dix premières minutes de la soirée manquent à l’enregistrement : la présentation de la Miaou Session et le début du set d’Obsolete Lifeform n’ont pas été captés. La rediffusion démarre donc en cours de route.",
        links: [["obsolete-lifeform.fr", "https://www.obsolete-lifeform.fr/"]],
      },
      {
        name: "Sircumflex",
        style: "recherche sonore modulaire",
        links: [
          ["circumflex.bandcamp.com", "https://circumflex.bandcamp.com/"],
          ["knbmusic1.bandcamp.com", "https://knbmusic1.bandcamp.com/"],
        ],
      },
      { name: "Gauffre", style: "style à définir", links: [] },
      {
        name: "Mac Hertz",
        style: "électro, IDM, tech",
        links: [["machertz.bandcamp.com", "https://machertz.bandcamp.com/"]],
      },
      {
        name: "Knobber",
        style: "improvisations modulaires",
        links: [
          ["knobber.bandcamp.com", "https://knobber.bandcamp.com/"],
          ["knbmusic1.bandcamp.com", "https://knbmusic1.bandcamp.com/"],
        ],
      },
    ],
    // Photos et vidéos du public et de l’équipe, dans l’ordre de la soirée.
    photos: [
      { src: "assets/media/miaou/01/01-le-bidule.webp", alt: "La salle du Bidule avant l’ouverture : les machines installées sur les tables, l’écran au fond, sous la lumière bleue.", width: 1200, height: 1600 },
      { src: "assets/media/miaou/01/02-le-bidule-2.webp", alt: "Une table de machines et un ordinateur sur pied, dans la fumée bleue de la salle.", width: 1200, height: 1600 },
      { src: "assets/media/miaou/01/03-obsolete-lifeform-1.webp", alt: "La salle noyée de fumée bleue pendant le set d’Obsolete Lifeform.", width: 1200, height: 1600 },
      { src: "assets/media/miaou/01/04-dr-john-1.webp", alt: "Dr. John à la table d’animation, derrière son ordinateur, dans la lumière bleue.", width: 1200, height: 1600 },
      { src: "assets/media/miaou/01/05-dr-john-2.webp", alt: "Dr. John aux commandes de l’antenne, penché sur ses machines.", width: 1200, height: 1600 },
      { src: "assets/media/miaou/01/06-obsolete-lifeform-2.webp", alt: "Obsolete Lifeform dans la pénombre bleue, derrière ses machines.", width: 1200, height: 1600 },
      { src: "assets/media/miaou/01/07-obsolete-lifeform-3.webp", alt: "Obsolete Lifeform, debout en t-shirt blanc, penché sur ses machines dans la fumée bleue.", width: 1200, height: 1600 },
      { src: "assets/media/miaou/01/08-obsolete-lifeform-4.webp", alt: "Obsolete Lifeform aux commandes, câbles et enceinte au premier plan.", width: 1200, height: 1600 },
      { src: "assets/media/miaou/01/09-obsolete-lifeform-5.webp", alt: "Obsolete Lifeform joue, traversé par les faisceaux laser, le site du Chat Noir projeté derrière lui.", width: 1200, height: 1600 },
      { src: "assets/media/miaou/01/10-sircumflex.webp", alt: "Sircumflex à ses machines dans la pénombre, un laser et l’écran projeté derrière lui.", width: 1200, height: 1600 },
      { video: "assets/media/miaou/01/11-sircumflex-video.mp4", poster: "assets/media/miaou/01/11-sircumflex-video-affiche.webp", alt: "Vidéo : Sircumflex en plein set.", width: 720, height: 1280 },
      { src: "assets/media/miaou/01/12-gauffre-1.webp", alt: "GAUFFRE, casque sur les oreilles, joue sur son clavier ; le public du bar derrière lui.", width: 1200, height: 1600 },
      { src: "assets/media/miaou/01/13-gauffre-2.webp", alt: "GAUFFRE dans la fumée, les mains sur ses machines illuminées.", width: 1200, height: 1600 },
      { src: "assets/media/miaou/01/14-gauffre-3.webp", alt: "GAUFFRE, concentré sur ses boutons lumineux.", width: 1200, height: 1600 },
      { src: "assets/media/miaou/01/15-gauffre-4.webp", alt: "GAUFFRE et l’écran lumineux de sa machine dans la pénombre.", width: 1200, height: 1600 },
      { src: "assets/media/miaou/01/16-mac-hertz-1.webp", alt: "Mac Hertz, casque et lunettes, règle sa machine sous la lumière rouge et les lasers.", width: 1200, height: 1600 },
      { src: "assets/media/miaou/01/17-mac-hertz-2.webp", alt: "Mac Hertz devant l’écran projeté, entre les lasers, un système modulaire jaune au premier plan.", width: 1200, height: 1600 },
      { src: "assets/media/miaou/01/18-mac-hertz-3.webp", alt: "Mac Hertz joue devant l’écran, une valise de synthés éclairée en orange au premier plan.", width: 1200, height: 1600 },
      { src: "assets/media/miaou/01/19-en-direct.webp", alt: "Le site du Chat Noir affiche « DIRECT » pendant le set de Mac Hertz.", width: 1200, height: 1600 },
      { video: "assets/media/miaou/01/20-mac-hertz-video.mp4", poster: "assets/media/miaou/01/20-mac-hertz-video-affiche.webp", alt: "Vidéo : Mac Hertz en plein set.", width: 960, height: 1280 },
      { src: "assets/media/miaou/01/21-mac-hertz-4.webp", alt: "Une machine sur trépied dans un nuage de fumée rose traversé par les lasers.", width: 1200, height: 1600 },
      { src: "assets/media/miaou/01/22-knobber-1.webp", alt: "Les mains de Knobber sur son système modulaire : une forêt de câbles colorés et une valise orange.", width: 1200, height: 1600 },
      { src: "assets/media/miaou/01/23-knobber-2.webp", alt: "Le système modulaire de Knobber vu de côté, sous la lumière violette.", width: 1200, height: 1600 },
      { video: "assets/media/miaou/01/24-knobber-video.mp4", poster: "assets/media/miaou/01/24-knobber-video-affiche.webp", alt: "Vidéo : Knobber et son système modulaire.", width: 720, height: 1280 },
    ],
  },
];

function renderArtist(artist) {
  const links = artist.links
    .map(
      ([label, href]) =>
        `<a class="ghost-link" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} ↗</a>`
    )
    .join(" ");
  return `
    <li class="miaou-artist">
      <p class="miaou-artist__name">${escapeHtml(artist.name)} <span class="miaou-artist__style">${escapeHtml(artist.style)}</span></p>
      ${artist.text ? `<p class="miaou-artist__text">${escapeHtml(artist.text)}</p>` : ""}
      ${links ? `<p class="miaou-artist__links">${links}</p>` : ""}
    </li>
  `;
}

function renderPlayer(bandcamp) {
  const src =
    `https://bandcamp.com/EmbeddedPlayer/album=${encodeURIComponent(bandcamp.album)}` +
    "/size=large/bgcol=ffffff/linkcol=0687f5/tracklist=false/transparent=true/";
  return `
    <div class="miaou-player">
      <iframe
        class="miaou-player__frame"
        src="${src}"
        title="${escapeHtml(bandcamp.label)}"
        loading="lazy"
        seamless
      ><a href="${escapeHtml(bandcamp.href)}">${escapeHtml(bandcamp.label)}</a></iframe>
      <a class="ghost-link miaou-player__link" href="${escapeHtml(bandcamp.href)}" target="_blank" rel="noopener noreferrer">écouter sur Bandcamp ↗</a>
    </div>
  `;
}

function renderImage(photo, index) {
  return `<img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.alt)}"
    width="${photo.width}" height="${photo.height}"
    loading="${index === 0 ? "eager" : "lazy"}" decoding="async" />`;
}

// Rien n'est téléchargé avant un clic sur lecture : seule l'affiche se charge.
function renderVideo(photo) {
  return `<video src="${escapeHtml(photo.video)}" poster="${escapeHtml(photo.poster)}"
    width="${photo.width}" height="${photo.height}" aria-label="${escapeHtml(photo.alt)}"
    controls playsinline preload="none"></video>`;
}

function renderCarousel(session) {
  if (!session.photos.length) return "";
  const total = session.photos.length;
  const slides = session.photos
    .map(
      (photo, index) => `
        <figure class="carousel__slide" aria-roledescription="diapositive" aria-label="${index + 1} sur ${total}">
          ${photo.video ? renderVideo(photo) : renderImage(photo, index)}
        </figure>`
    )
    .join("");
  return `
    <div class="carousel" aria-roledescription="carrousel" aria-label="Photos de la ${escapeHtml(session.title)}">
      <div class="carousel__track" data-carousel-track tabindex="0">${slides}</div>
      <div class="carousel__controls">
        <button class="carousel__button" type="button" data-carousel-step="-1" aria-label="Photo précédente">←</button>
        <span class="carousel__count mono" data-carousel-count aria-live="polite">1 / ${total}</span>
        <button class="carousel__button" type="button" data-carousel-step="1" aria-label="Photo suivante">→</button>
      </div>
    </div>
  `;
}

function renderSession(session) {
  const intro = session.intro.map((line) => `<p class="about-text">${escapeHtml(line)}</p>`).join("");
  const artists = session.artists.map(renderArtist).join("");
  return `
    <section class="page-section miaou-session" aria-labelledby="miaou-${session.id}">
      <div class="page-section__head">
        <h3 class="page-section__title" id="miaou-${session.id}">${escapeHtml(session.title)}</h3>
        <span class="kicker">${escapeHtml(session.date)} · ${escapeHtml(session.place)}</span>
      </div>
      <div class="miaou-session__grid">
        <div class="miaou-session__text">
          ${intro}
          <p class="kicker kicker--accent miaou-session__lineup">// au programme, dans l’ordre de passage</p>
          <ul class="miaou-artists">${artists}</ul>
        </div>
        ${renderPlayer(session.bandcamp)}
      </div>
      ${renderCarousel(session)}
    </section>
  `;
}

export function renderMiaou() {
  return `
    <h2 class="page-title">Miaou Sessions</h2>
    <p class="page-lead">Le laboratoire du Chat Noir sort du studio : une soirée d’expériences électroniques dans un lieu public, retransmise en direct, puis gardée ici en rediffusion.</p>
    ${SESSIONS.map(renderSession).join("")}
  `;
}

// Fait défiler un carrousel d'une photo, et met à jour son compteur.
export function stepCarousel(button) {
  const carousel = button.closest(".carousel");
  const track = carousel?.querySelector("[data-carousel-track]");
  if (!track) return;
  const step = Number(button.dataset.carouselStep) || 0;
  const width = track.clientWidth || 1;
  const count = track.children.length;
  // Pendant une animation, la position n'est pas encore la bonne : on part de la photo visée,
  // pour que deux clics rapides avancent bien de deux photos.
  const target = track.dataset.target;
  const current = target !== undefined ? Number(target) : Math.round(track.scrollLeft / width);
  const next = (current + step + count) % count;
  track.dataset.target = String(next);
  track.scrollTo({ left: next * width, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

export function updateCarouselCount(track) {
  const carousel = track.closest(".carousel");
  const counter = carousel?.querySelector("[data-carousel-count]");
  if (!counter) return;
  const width = track.clientWidth || 1;
  const index = Math.min(track.children.length - 1, Math.round(track.scrollLeft / width));
  const target = track.dataset.target;
  if (target !== undefined && Math.abs(track.scrollLeft - Number(target) * width) < 2) delete track.dataset.target;
  const text = `${index + 1} / ${track.children.length}`;
  if (counter.textContent !== text) counter.textContent = text;
  // Une vidéo qu'on quitte en faisant défiler s'arrête d'elle-même.
  Array.from(track.children).forEach((slide, i) => {
    const video = slide.querySelector("video");
    if (video && i !== index && !video.paused) video.pause();
  });
}
