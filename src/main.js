/* ============================================================================
   FOOD OUTLAWS (@atfols) — APPLICATION PRINCIPALE
   Vite + Vanilla JS + CSS. Aucun WebGL, aucune dépendance 3D, aucun backend.
   ========================================================================== */

import '@fontsource/anton/latin-400.css';
import '@fontsource/barlow-condensed/latin-600.css';
import '@fontsource/barlow-condensed/latin-700.css';
import '@fontsource/barlow-condensed/latin-800.css';
import '@fontsource/barlow-condensed/latin-600-italic.css';
import '@fontsource/barlow-condensed/latin-700-italic.css';
import '@fontsource/barlow-condensed/latin-800-italic.css';
import '@fontsource/space-grotesk/latin-400.css';
import '@fontsource/space-grotesk/latin-500.css';
import '@fontsource/space-grotesk/latin-600.css';
import '@fontsource/space-grotesk/latin-700.css';
import '@fontsource/roboto-mono/latin-500.css';
import '@fontsource/roboto-mono/latin-700.css';

import './tokens.css';
import './style.css';

import {
  BRAND,
  DUEL,
  WRAPS,
  TACOS_450,
  TACOS_SIZES,
  TACOS_MEATS,
  TACOS_SAUCES,
  TACOS_EXTRAS,
  TACOS_RULES,
  SIDES,
  LOADED,
  STEL,
  BOWLS,
  DESSERTS,
  DRINKS,
  WA_MESSAGES,
} from './data.js';

/* ============================================================================
   OUTILS
   ========================================================================== */

const year = new Date().getFullYear();

/* Liens WhatsApp pré-remplis */
const waOrder = BRAND.wa(WA_MESSAGES.order);
const waStel = BRAND.wa(WA_MESSAGES.stel);

/* Bouton agence Web Lik (même bouton que le modèle KORA CLUB) */
const WEBLIK = {
  whatsapp: '212619529213',
  label: 'Tu veux un site comme ça ?',
  message: "Bonjour Web Lik, j'ai vu le site démo Food Outlaws et je veux un site comme ça.",
};
const waWeblik = `https://wa.me/${WEBLIK.whatsapp}?text=${encodeURIComponent(WEBLIK.message)}`;

/* Échappe le texte avant injection dans le HTML */
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return map[char];
  });
}

/* Icônes SVG inline (aucune librairie) */
const ICON = {
  arrow:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square"/></svg>',
  arrowDown:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15M5 12l7 7 7-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square"/></svg>',
  check:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square"/></svg>',
  phone:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"/></svg>',
  instagram:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.3" fill="currentColor"/></svg>',
  pin:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 15 12 21 12 21Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="9.5" r="2.4" fill="currentColor"/></svg>',
  bag:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 13H4L5 8Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"/><path d="M9 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  shield:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6l8-3Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"/><path d="M8 12l2.8 2.8L16 9" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  star:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8L12 2.5Z" fill="currentColor"/></svg>',
  whatsapp:
    '<svg class="icon icon--fill" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.8.37-.27.3-1.03 1.02-1.03 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.34m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.89-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.89-9.88 9.89m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.09.55 4.14 1.59 5.94L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.9a11.82 11.82 0 0 0-3.48-8.41Z"/></svg>',
};

/* ============================================================================
   GABARITS (chaque section renvoie une chaîne HTML)
   ========================================================================== */

/* En-tête fixe + navigation bureau */
function headerTemplate() {
  return `
  <header class="site-header">
    <div class="site-header__inner">
      <a class="brand" href="#top" aria-label="Food Outlaws, retour en haut de page">
        <span class="brand__name">Food Outlaws</span>
        <span class="brand__city">Fès</span>
      </a>
      <nav class="nav" aria-label="Navigation principale">
        <a href="#duel">Le duel</a>
        <a href="#carte">La carte</a>
        <a href="#composer">Composer</a>
        <a href="#infos">Infos</a>
      </nav>
      <a class="btn btn--yellow btn--header" href="${BRAND.phoneHref}">
        ${ICON.phone}<span>Appeler</span>
      </a>
    </div>
  </header>`;
}

/* Mascotte animée : GIF du logo, fixée en haut au centre */
function mascotTemplate() {
  return `
  <div class="mascot" id="mascot">
    <a class="mascot__hit" href="#duel" aria-label="Mascotte Food Outlaws : aller au duel El Bandido contre El Patrón">
      <img class="mascot__img" src="./images/logo-loop.gif" alt="" width="480" height="480" decoding="async" />
    </a>
  </div>`;
}

/* 0. Hero */
function heroTemplate() {
  return `
  <section class="hero" aria-labelledby="hero-title">
    <div class="wrap hero__grid">
      <div class="hero__copy">
        <p class="eyebrow"><span class="eyebrow__dot" aria-hidden="true"></span>Fès · Route de Sefrou · À emporter &amp; WhatsApp</p>
        <h1 class="hero__title" id="hero-title">
          <span class="hero__line">Food</span>
          <span class="hero__line hero__line--accent">Outlaws</span>
        </h1>
        <p class="hero__tag">Nos recettes, ton appétit. <em>Le reste, on s'en occupe.</em></p>
        <p class="hero__text">Wraps, tacos 450 gr, french tacos à composer et loaded fries. Servi chaud, à emporter ou livré par WhatsApp.</p>
        <div class="hero__actions">
          <a class="btn btn--yellow btn--lg" href="${waOrder}" target="_blank" rel="noopener">${ICON.whatsapp}<span>Commander sur WhatsApp</span></a>
          <a class="btn btn--ghost btn--lg" href="#carte"><span>Voir la carte</span>${ICON.arrowDown}</a>
        </div>
      </div>

      <figure class="hero__media">
        <div class="hero__frame">
          <img
            class="hero__photo"
            src="./images/el-bandido.jpg"
            alt="El Bandido : pain ciabatta garni de poulet frit épicé, de dinde fumée et de sauce fromagère, servi avec des frites."
            width="832"
            height="1248"
            fetchpriority="high"
          />
          <figcaption class="hero__ticket">
            <span class="hero__ticket-kicker">Best-seller</span>
            <span class="hero__ticket-name">El Bandido</span>
            <span class="hero__ticket-price">43 DH</span>
          </figcaption>
        </div>
      </figure>

      <ul class="hero__facts" role="list">
        <li><strong>Dès 35 DH</strong><span>Wraps &amp; tacos 450 gr</span></li>
        <li><strong>180 DH</strong><span>Stel Chicken à partager</span></li>
        <li><strong>4,1/5</strong><span>317 avis Google</span></li>
      </ul>
    </div>
  </section>`;
}

/* Bandeau défilant jaune */
function tickerTemplate() {
  const items = [
    'El Bandido',
    'El Patrón',
    'Tacos 450 gr',
    'French tacos',
    'Loaded fries',
    'Stel Chicken',
    'Sauces maison',
    'Fès',
  ];
  const group = items
    .map((item) => `<span class="ticker__item">${escapeHtml(item)}</span><span class="ticker__star">★</span>`)
    .join('');
  return `
  <div class="ticker-wrap" aria-hidden="true">
    <div class="ticker">
      <div class="ticker__track">
        <div class="ticker__group">${group}</div>
        <div class="ticker__group">${group}</div>
      </div>
    </div>
  </div>`;
}

/* En-tête de section réutilisable */
function sectionHeadTemplate(num, kicker, title, lede = '') {
  return `
  <header class="section-head reveal">
    <p class="kicker"><span class="kicker__num">${num}</span>${kicker}</p>
    <h2 class="section-title">${title}</h2>
    ${lede ? `<p class="section-lede">${lede}</p>` : ''}
  </header>`;
}

/* 1. Duel */
function fighterTemplate(team) {
  return `
  <article class="fighter reveal" data-fighter="${team.id}">
    <img
      class="fighter__photo"
      src="${team.photo}"
      alt="${escapeHtml(team.alt)}"
      width="832"
      height="1248"
      loading="lazy"
      style="object-position:${team.position}"
    />
    <div class="fighter__shade" aria-hidden="true"></div>
    <p class="fighter__team">Team</p>
    <p class="fighter__price"><span class="fighter__price-num">${team.price}</span><span class="fighter__price-cur">DH</span></p>
    <div class="fighter__content">
      <h3 class="fighter__name">${escapeHtml(team.name)}</h3>
      <ul class="fighter__ing" role="list">
        ${team.ingredients.map((ing) => `<li>${escapeHtml(ing)}</li>`).join('')}
      </ul>
      <button type="button" class="fighter__vote" data-vote="${team.id}" aria-pressed="false">
        <span class="fighter__vote-off">Je suis Team ${escapeHtml(team.name)}</span>
        <span class="fighter__vote-on">${ICON.check}C'est mon camp</span>
      </button>
    </div>
  </article>`;
}

function duelTemplate() {
  return `
  <section class="section duel" id="duel" aria-labelledby="duel-title">
    <div class="wrap">
      <header class="section-head reveal">
        <p class="kicker"><span class="kicker__num">01</span>Le duel</p>
        <h2 class="section-title" id="duel-title">Team <em>El Bandido</em> ou Team <em>El Patrón</em> ?</h2>
        <p class="section-lede">Deux best-sellers, deux caractères. Choisis ton camp : la maison s'occupe du reste.</p>
      </header>
      <div class="duel__arena" data-stagger>
        ${fighterTemplate(DUEL.bandido)}
        <div class="duel__vs reveal" aria-hidden="true"><span>VS</span></div>
        ${fighterTemplate(DUEL.patron)}
      </div>
      <div class="duel__result reveal">
        <p class="duel__result-text" id="duel-result-text" role="status" aria-live="polite">Pas encore de camp choisi. Un clic, et c'est réglé.</p>
        <a class="btn btn--yellow duel__result-link" id="duel-result-link" href="#" target="_blank" rel="noopener" hidden>
          <span id="duel-result-label"></span>${ICON.whatsapp}
        </a>
      </div>
    </div>
  </section>`;
}

/* Ligne de prix (wraps et tacos 450 gr) */
function priceRowTemplate(item, index) {
  return `
  <li class="price-row reveal">
    <div class="price-row__main">
      <h3 class="price-row__name">
        <span class="price-row__idx" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
        <span class="price-row__label">${escapeHtml(item.name)}</span>
        ${item.tag ? `<span class="price-row__tag">${escapeHtml(item.tag)}</span>` : ''}
      </h3>
      <p class="price-row__desc">${escapeHtml(item.desc)}</p>
    </div>
    <p class="price-row__price"><span class="price-row__num">${item.price}</span><span class="price-row__cur">DH</span></p>
  </li>`;
}

/* Carte « affiche du resto » */
function posterTemplate(src, alt, width, height, label, extraClass = '') {
  return `
  <figure class="poster-card ${extraClass} reveal">
    <img src="${src}" alt="${escapeHtml(alt)}" width="${width}" height="${height}" loading="lazy" />
    <figcaption class="poster-card__cap">L'affiche du resto · <span>${escapeHtml(label)}</span></figcaption>
  </figure>`;
}

/* 2. Wraps & sandwichs */
function wrapsTemplate() {
  return `
  <section class="section" id="carte" aria-labelledby="carte-title">
    <div class="wrap">
      ${sectionHeadTemplate(
        '02',
        'Wraps &amp; sandwichs',
        'Le bon pain, <em>la bonne charge.</em>',
        `Tortilla ou ciabatta, garniture généreuse et sauces maison. Tous les wraps et sandwichs existent en menu : frites et boisson pour +${WRAPS.option} DH.`,
      )}
      <div class="menu-layout">
        <ol class="price-list" role="list" data-stagger>
          ${WRAPS.items.map((item, i) => priceRowTemplate(item, i)).join('')}
        </ol>
        ${posterTemplate(WRAPS.poster, WRAPS.posterAlt, 479, 270, 'Wraps & sandwichs')}
      </div>
      <p class="option-line reveal"><span class="option-line__plus">+${WRAPS.option} DH</span><span>Frites et boisson avec tous les wraps et sandwichs</span></p>
    </div>
  </section>`;
}

/* 3. Tacos 450 gr */
function tacos450Template() {
  const shots = TACOS_450.items.filter((item) => item.photo);
  return `
  <section class="section section--soft" id="tacos-450" aria-labelledby="tacos-title">
    <div class="wrap">
      ${sectionHeadTemplate(
        '03',
        'Tacos 450 gr',
        '450 grammes, <em>pas un de moins.</em>',
        `Sept recettes, une seule taille. Grillés, fondants, sauces au choix. Frites et boisson pour +${TACOS_450.optionMenu} DH, sauce fromagère en plus pour +${TACOS_450.optionCheese} DH.`,
      )}
      <div class="tacos-layout">
        <ol class="price-list" role="list" data-stagger>
          ${TACOS_450.items.map((item, i) => priceRowTemplate(item, i)).join('')}
        </ol>
        <div class="tacos-photos">
          <figure class="shot reveal tacos-photos__merguez">
        <img src="./images/merguez.jpg" alt="Tacos français Food Outlaws coupé en deux : tortilla dorée grillée, fromage fondu, merguez et frites, servi sur son papier." width="832" height="1248" loading="lazy" style="object-position:50% 42%" />
        <figcaption class="shot__cap">
          <span class="shot__name">Tacos français</span>
          <span class="shot__price">sur commande <small>DH</small></span>
        </figcaption>
      </figure>
      <div class="tacos-photos__row">
            ${shots
              .map(
                (item) => `
            <figure class="shot reveal">
              <img src="${item.photo}" alt="${escapeHtml(item.photoAlt)}" width="832" height="1248" loading="lazy" style="object-position:${item.position}" />
              <figcaption class="shot__cap">
                <span class="shot__name">${escapeHtml(item.name)}</span>
                <span class="shot__price">${item.price} <small>DH</small></span>
              </figcaption>
            </figure>`,
              )
              .join('')}
          </div>
          ${posterTemplate(TACOS_450.poster, TACOS_450.posterAlt, 501, 287, 'Tacos 450 gr', 'poster-card--flat')}
        </div>
      </div>
      <p class="option-line reveal">
        <span class="option-line__plus">+${TACOS_450.optionMenu} DH</span><span>Frites et boisson</span>
        <span class="option-line__sep" aria-hidden="true">/</span>
        <span class="option-line__plus">+${TACOS_450.optionCheese} DH</span><span>Sauce fromagère</span>
      </p>
    </div>
  </section>`;
}

/* 4. French tacos à composer */
function composerTemplate() {
  return `
  <section class="section composer" id="composer" aria-labelledby="composer-title">
    <div class="wrap">
      ${sectionHeadTemplate(
        '04',
        'French tacos à composer',
        'Compose <em>ton tacos.</em>',
        'Quatre étapes, treize sauces. Le prix se calcule en direct. Sauce fromagère et frites croustillantes incluses.',
      )}

      <div class="composer__layout">
        <form class="builder" id="tacos-builder" novalidate>
          <div class="step reveal" role="group" aria-labelledby="step-1-title">
            <h3 class="step__legend" id="step-1-title">
              <span class="step__num">01</span><span class="step__title">La taille</span>
              <span class="step__hint" id="size-hint">1 viande incluse</span>
            </h3>
            <div class="size-grid">
              ${TACOS_SIZES.map(
                (size) => `
              <button type="button" class="size-btn" data-size="${size.id}" aria-pressed="${size.id === 'M'}">
                <span class="size-btn__id">${size.id}</span>
                <span class="size-btn__weight">${size.weight}</span>
                <span class="size-btn__meats">${size.label}</span>
              </button>`,
              ).join('')}
            </div>
          </div>

          <div class="step reveal" role="group" aria-labelledby="step-2-title">
            <h3 class="step__legend" id="step-2-title">
              <span class="step__num">02</span><span class="step__title">La viande</span>
              <span class="step__hint" id="meat-hint">1 viande au choix</span>
            </h3>
            <div class="pill-grid">
              ${TACOS_MEATS.map(
                (meat, i) => `
              <button type="button" class="pill pill--meat" data-meat="${i}" aria-pressed="${i === 0}">
                <span class="pill__name">${escapeHtml(meat.name)}</span>
                <span class="pill__price" data-meat-price="${i}"></span>
              </button>`,
              ).join('')}
            </div>
          </div>

          <div class="step reveal" role="group" aria-labelledby="step-3-title">
            <h3 class="step__legend" id="step-3-title">
              <span class="step__num">03</span><span class="step__title">Les sauces</span>
              <span class="step__hint">1 incluse · +${TACOS_RULES.extraSauce} DH par sauce en plus</span>
            </h3>
            <div class="pill-grid pill-grid--sauces">
              ${TACOS_SAUCES.map(
                (sauce, i) => `
              <button type="button" class="pill pill--sauce" data-sauce="${i}" aria-pressed="${sauce === 'Blanche'}">
                <span class="pill__name">${escapeHtml(sauce)}</span>
                <span class="pill__check" aria-hidden="true"></span>
              </button>`,
              ).join('')}
            </div>
          </div>

          <div class="step reveal" role="group" aria-labelledby="step-4-title">
            <h3 class="step__legend" id="step-4-title">
              <span class="step__num">04</span><span class="step__title">Les suppléments</span>
              <span class="step__hint">Si tu veux plus</span>
            </h3>
            <div class="pill-grid">
              ${TACOS_EXTRAS.map(
                (extra, i) => `
              <button type="button" class="pill pill--extra" data-extra="${i}" aria-pressed="false">
                <span class="pill__name">${escapeHtml(extra.name)}</span>
                <span class="pill__price">+${extra.price} DH</span>
              </button>`,
              ).join('')}
            </div>
            <button type="button" class="toggle" id="tacos-menu" aria-pressed="false">
              <span class="toggle__box" aria-hidden="true"></span>
              <span class="toggle__name">Frites et boisson</span>
              <span class="toggle__price">+${TACOS_RULES.menuOption} DH</span>
            </button>
          </div>

          ${posterTemplate(TACOS_RULES.poster, TACOS_RULES.posterAlt, 492, 290, 'French tacos', 'poster-card--builder')}
        </form>

        <aside class="ticket" aria-label="Récapitulatif de ton tacos">
          <div class="ticket__box reveal">
            <div class="ticket__head">
              <p class="ticket__eyebrow">Ton tacos</p>
              <button type="button" class="ticket__reset" id="tacos-reset">Réinitialiser</button>
            </div>
            <dl class="ticket__lines">
              <div><dt>Taille</dt><dd id="tk-size"></dd></div>
              <div><dt>Viande</dt><dd id="tk-meat"></dd></div>
              <div><dt>Sauces</dt><dd id="tk-sauces"></dd></div>
              <div><dt>Suppléments</dt><dd id="tk-extras"></dd></div>
              <div><dt>Option</dt><dd id="tk-menu"></dd></div>
            </dl>
            <p class="ticket__total"><span>Total</span><strong><span id="tk-total-num">30</span> DH</strong></p>
            <a class="btn btn--black btn--block" id="tk-wa" href="${waOrder}" target="_blank" rel="noopener">
              ${ICON.whatsapp}<span>Envoyer sur WhatsApp</span>
            </a>
            <p class="ticket__note">Prix calculés depuis la carte du restaurant. Le restaurant confirme le total sur WhatsApp.</p>
          </div>
        </aside>
      </div>
    </div>
  </section>`;
}

/* 5. Guilty sides */
function sidesTemplate() {
  return `
  <section class="section section--soft" id="sides" aria-labelledby="sides-title">
    <div class="wrap">
      ${sectionHeadTemplate(
        '05',
        'Guilty sides',
        'Les à-côtés <em>qui font du bien.</em>',
        'À partager, ou pas. Choisis ta taille : chaque côté a son prix par portion.',
      )}
      <div class="sides-layout">
        <figure class="sides-poster reveal">
          <img src="./images/guilty-sides-poster.png" alt="Affiche Food Outlaws : Guilty Sides." width="493" height="282" loading="lazy" />
          <figcaption class="poster-card__cap">Affiche du resto · <span>Guilty Sides</span></figcaption>
        </figure>
        <figure class="sides-photo reveal">
          <img src="./images/sides.jpg" alt="Sides Food Outlaws : tenders croustillants, mozza sticks et nuggets, oignons et frites, dans des contenants sombres." width="832" height="1248" loading="lazy" style="object-position:50% 30%" />
        </figure>
        <div class="sides-grid" data-stagger>
          ${SIDES.map(
            (side) => `
          <article class="side reveal">
            <h3 class="side__name">${escapeHtml(side.name)}</h3>
            <ul class="side__tiers" role="list">
              ${side.tiers
                .map(
                  (tier) => `
              <li>
                <span class="side__qty">${escapeHtml(tier.qty)}</span>
                <span class="side__dots" aria-hidden="true"></span>
                <span class="side__price"><strong>${tier.price}</strong> DH</span>
              </li>`,
                )
                .join('')}
            </ul>
          </article>`,
          ).join('')}
        </div>
      </div>
    </div>
  </section>`;
}

/* Bande photo pleine largeur (original.jpg) */
function bandTemplate() {
  return `
  <section class="band" aria-label="Sauces maison, servi chaud">
    <img class="band__img" src="./images/original.jpg" alt="Wrap Food Outlaws coupé, frites et sauce fromagère sur un plateau." width="832" height="1248" loading="lazy" />
    <div class="wrap band__inner reveal">
      <p class="kicker">Sauces maison · Servi chaud</p>
      <p class="band__title">Généreux, <em>sans détour.</em></p>
    </div>
  </section>`;
}

/* 6. Loaded fries */
function loadedTemplate() {
  return `
  <section class="section" id="loaded" aria-labelledby="loaded-title">
    <div class="wrap">
      ${sectionHeadTemplate(
        '06',
        'Loaded fries',
        'Des frites <em>qui débordent.</em>',
        `Six recettes chargées, en L ou en XL. ${escapeHtml(LOADED.note)}`,
      )}
      <div class="loaded-layout">
        ${posterTemplate(LOADED.poster, LOADED.posterAlt, 500, 285, 'Loaded fries', 'poster-card--loaded')}
        <ol class="loaded-list" role="list" data-stagger>
          ${LOADED.items
            .map(
              (item) => `
          <li class="loaded-row reveal">
            <h3 class="loaded-row__name">${escapeHtml(item.name)}</h3>
            <p class="loaded-row__prices">
              <span class="loaded-pill"><span class="loaded-pill__size">L</span><span class="loaded-pill__price">${item.l}<small> DH</small></span></span>
              <span class="loaded-pill"><span class="loaded-pill__size">XL</span><span class="loaded-pill__price">${item.xl}<small> DH</small></span></span>
            </p>
          </li>`,
            )
            .join('')}
        </ol>
      </div>
    </div>
  </section>`;
}

/* 7. Stel Chicken (bandeau jaune) */
function stelTemplate() {
  return `
  <section class="stel" id="stel" aria-labelledby="stel-title">
    <div class="wrap stel__inner">
      <figure class="stel-photo reveal">
        <img src="./images/stel.jpg" alt="Stel Chicken Food Outlaws : poche blanche de poulet frit, frites et coca-cola sur plateau sombre." width="832" height="1248" loading="lazy" style="object-position:50% 35%" />
      </figure>
      <div class="stel__copy reveal">
        <p class="kicker kicker--dark"><span class="kicker__num">07</span>Stel Chicken · À partager</p>
        <h2 class="stel__title" id="stel-title">Stel <em>Chicken</em></h2>
        <p class="stel__lead">Onze tenders, une grande frite et quatre sauces. Le tout avec un Coca 1,5 L offert. À emporter ou à manger sur place.</p>
        <ul class="stel__list" role="list">
          ${STEL.includes.map((line) => `<li>${ICON.check}<span>${escapeHtml(line)}</span></li>`).join('')}
        </ul>
      </div>
      <div class="stel__card reveal">
        <div class="stel__prices">
          <p class="stel__price"><span class="stel__price-label">À emporter</span><strong>${STEL.takeaway}<small> DH</small></strong></p>
          <p class="stel__price"><span class="stel__price-label">Sur place</span><strong>${STEL.dineIn}<small> DH</small></strong></p>
        </div>
        <a class="btn btn--black btn--lg btn--block" href="${waStel}" target="_blank" rel="noopener">${ICON.whatsapp}<span>Réserver sur WhatsApp</span></a>
        <p class="stel__note">Commande par téléphone ou WhatsApp : ${escapeHtml(BRAND.phoneDisplay)}</p>
      </div>
    </div>
  </section>`;
}

/* 8. Bowls, desserts & boissons */
function extrasTemplate() {
  return `
  <section class="section section--soft" id="douceurs" aria-labelledby="douceurs-title">
    <div class="wrap">
      ${sectionHeadTemplate('08', 'Bowls, desserts &amp; boissons', 'Pour finir <em>ou pour partager.</em>')}
      <div class="extras-grid" data-stagger>
        <article class="extra-block reveal">
          <h3 class="extra-block__title">${escapeHtml(BOWLS.title)}</h3>
          <p class="extra-block__line">${escapeHtml(BOWLS.line)}</p>
          <p class="extra-block__desc">${escapeHtml(BOWLS.desc)}</p>
          <figure class="extra-photo reveal">
            <img src="./images/bowl.jpg" alt="Bowl Food Outlaws : salade avec frites et pièces de poulet panées, recouverte d'une sauce fromagère jaune." width="832" height="1248" loading="lazy" />
          </figure>
          <p class="extra-block__note">${escapeHtml(BOWLS.note)}</p>
        </article>
        <article class="extra-block reveal">
          <h3 class="extra-block__title">${escapeHtml(DESSERTS.title)}</h3>
          ${DESSERTS.items.map((item) => `<p class="extra-block__line">${escapeHtml(item)}</p>`).join('')}
          <figure class="extra-photo reveal">
            <img src="./images/flan.jpg" alt="Flan vénézuélien Food Outlaws : portion triangulaire de flan caramélisé dans un contenant triangulaire sombre." width="832" height="1248" loading="lazy" />
          </figure>
          <p class="extra-block__note">${escapeHtml(DESSERTS.note)}</p>
        </article>
        <article class="extra-block extra-block--drinks reveal">
          <h3 class="extra-block__title">${escapeHtml(DRINKS.title)} <span class="extra-block__price">${DRINKS.price} DH</span></h3>
          <p class="extra-block__desc">${escapeHtml(DRINKS.note)}</p>
          <ul class="drinks" role="list">
            ${DRINKS.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>
        </article>
      </div>
    </div>
  </section>`;
}

/* 9. Infos pratiques */
function infosTemplate() {
  return `
  <section class="section infos" id="infos" aria-labelledby="infos-title">
    <div class="wrap">
      ${sectionHeadTemplate('09', 'Infos pratiques', "On t'attend <em>Route de Sefrou.</em>")}
      <div class="infos-grid">
        <div class="infos__contact reveal">
          <a class="infos__phone" href="${BRAND.phoneHref}">${escapeHtml(BRAND.phoneDisplay)}</a>
          <address class="infos__address">${escapeHtml(BRAND.addressLine1)}<br />${escapeHtml(BRAND.addressLine2)}</address>
          <div class="infos__actions">
            <a class="btn btn--yellow btn--lg" href="${waOrder}" target="_blank" rel="noopener">${ICON.whatsapp}<span>Commander sur WhatsApp</span></a>
            <a class="btn btn--ghost btn--lg" href="${BRAND.phoneHref}">${ICON.phone}<span>Appeler</span></a>
          </div>
          <div class="infos__links">
            <a href="${BRAND.instagram}" target="_blank" rel="noopener">${ICON.instagram}<span>Instagram ${escapeHtml(BRAND.instagramLabel)}</span>${ICON.arrow}</a>
            <a href="${BRAND.mapsUrl}" target="_blank" rel="noopener">${ICON.pin}<span>Ouvrir l'itinéraire</span>${ICON.arrow}</a>
          </div>
        </div>
        <ul class="infos__cards" role="list" data-stagger>
          <li class="info-card reveal">
            <span class="info-card__icon" aria-hidden="true">${ICON.bag}</span>
            <div>
              <h3 class="info-card__title">Emporté &amp; livraison</h3>
              <p>Commande par téléphone ou WhatsApp. À récupérer sur place, ou livré par WhatsApp.</p>
            </div>
          </li>
          <li class="info-card reveal">
            <span class="info-card__icon" aria-hidden="true">${ICON.shield}</span>
            <div>
              <h3 class="info-card__title">Satisfait ou remboursé</h3>
              <p>Un produit ne te plaît pas ? On l'échange ou on te rembourse.</p>
            </div>
          </li>
          <li class="info-card reveal">
            <span class="info-card__icon" aria-hidden="true">${ICON.star}</span>
            <div>
              <h3 class="info-card__title">${escapeHtml(BRAND.ratingValue)} sur Google</h3>
              <p>${escapeHtml(BRAND.ratingCount)}.</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>`;
}

/* Pied de page + crédit Web Lik (même style que Dar Jellaba) */
function footerTemplate() {
  return `
  <footer class="site-footer">
    <div class="wrap">
      <p class="site-footer__word" aria-hidden="true">Food Outlaws</p>
      <div class="site-footer__row">
        <p class="site-footer__meta">© ${year} Food Outlaws · Fès · Route de Sefrou</p>
        <nav class="site-footer__nav" aria-label="Liens de pied de page">
          <a href="#duel">Le duel</a>
          <a href="#carte">La carte</a>
          <a href="#composer">Composer</a>
          <a href="#infos">Infos</a>
        </nav>
        <div class="footer-credit-weblik">
          <img src="./images/weblik-logo.png" alt="Web Lik" class="footer-weblik-logo" width="32" height="32" loading="lazy" />
          <span class="footer-weblik-text">Site de démonstration</span>
        </div>
      </div>
      <p class="site-footer__legal">Photos non contractuelles. Prix en dirhams (DH) issus de la carte du restaurant, susceptibles de changer.</p>
    </div>
  </footer>`;
}

/* ============================================================================
   ASSEMBLAGE DE LA PAGE
   ========================================================================== */
function buildApp() {
  return `
  <a class="skip-link" href="#carte">Aller à la carte</a>
  ${headerTemplate()}
  ${mascotTemplate()}
  <main id="top">
    ${heroTemplate()}
    ${tickerTemplate()}
    ${duelTemplate()}
    ${wrapsTemplate()}
    ${tacos450Template()}
    ${composerTemplate()}
    ${sidesTemplate()}
    ${bandTemplate()}
    ${loadedTemplate()}
    ${stelTemplate()}
    ${extrasTemplate()}
    ${infosTemplate()}
  </main>
  ${footerTemplate()}
  <a class="agency" id="agencyBtn" href="${waWeblik}" target="_blank" rel="noopener">
    <span class="agency__dot" aria-hidden="true"></span>
    <span>${WEBLIK.label}</span>
  </a>`;
}

/* ============================================================================
   EN-TÊTE : fond plein dès qu'on quitte le haut de page
   ========================================================================== */
function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  let ticking = false;
  const update = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
    ticking = false;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  update();
}

/* ============================================================================
   RÉVÉLATIONS AU SCROLL (CSS + IntersectionObserver, désactivées si mouvement réduit)
   ========================================================================== */
function initReveal() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('has-motion');

  /* Léger décalage entre voisins d'un même groupe */
  document.querySelectorAll('[data-stagger]').forEach((parent) => {
    [...parent.children].forEach((child, i) => {
      if (child.classList.contains('reveal')) {
        child.style.setProperty('--reveal-delay', `${Math.min(i, 5) * 70}ms`);
      }
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

/* ============================================================================
   MASCOTTE : GIF en boucle, flotte, grossit au survol / au toucher,
   suit le pointeur avec un ressort amorti (aucun WebGL)
   ========================================================================== */
function initMascot() {
  const mascot = document.getElementById('mascot');
  if (!mascot) return;
  const hit = mascot.querySelector('.mascot__hit');
  if (!hit) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let hotTimer = 0;

  const wake = () => {
    mascot.classList.add('is-hot');
    window.clearTimeout(hotTimer);
  };
  const cool = (delay = 0) => {
    window.clearTimeout(hotTimer);
    hotTimer = window.setTimeout(() => {
      mascot.classList.remove('is-hot');
      mascot.classList.remove('is-pop');
    }, delay);
  };

  /* Souris : grossit au survol. Tactile : grossit et rebondit au toucher. */
  hit.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') wake();
  });
  hit.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse') cool();
  });
  hit.addEventListener('focus', wake);
  hit.addEventListener('blur', () => cool());

  hit.addEventListener('pointerdown', () => {
    mascot.classList.remove('is-pop');
    void mascot.offsetWidth; /* relance l'animation de rebond */
    mascot.classList.add('is-pop');
    wake();
  });
  hit.addEventListener('pointerup', (event) => {
    if (event.pointerType !== 'mouse') cool(1100);
  });
  hit.addEventListener('pointercancel', (event) => {
    if (event.pointerType !== 'mouse') cool(400);
  });
  hit.addEventListener('animationend', (event) => {
    if (event.animationName === 'mascot-pop') mascot.classList.remove('is-pop');
  });

  /* Effet aimanté : le logo se décale de quelques pixels vers le pointeur */
  const RANGE = 320; /* rayon d'influence en px */
  const PULL = 0.14; /* traction vers le curseur */
  const MAX_X = 16;
  const MAX_Y = 12;
  let targetX = 0;
  let targetY = 0;
  let x = 0;
  let y = 0;
  let rafId = 0;
  let lastTime = 0;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function step(time) {
    const dt = Math.min(48, time - lastTime || 16);
    lastTime = time;
    const k = 1 - Math.exp(-dt / 110); /* raideur du ressort */
    x += (targetX - x) * k;
    y += (targetY - y) * k;
    mascot.style.setProperty('--mx', `${x.toFixed(2)}px`);
    mascot.style.setProperty('--my', `${y.toFixed(2)}px`);

    if (Math.abs(targetX - x) > 0.05 || Math.abs(targetY - y) > 0.05) {
      rafId = requestAnimationFrame(step);
    } else {
      x = targetX;
      y = targetY;
      mascot.style.setProperty('--mx', `${x.toFixed(2)}px`);
      mascot.style.setProperty('--my', `${y.toFixed(2)}px`);
      rafId = 0;
    }
  }

  function start() {
    if (!rafId) {
      lastTime = 0;
      rafId = requestAnimationFrame(step);
    }
  }

  function onMove(event) {
    if (reduce.matches || event.pointerType !== 'mouse') return;
    const rect = hit.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = event.clientX - cx;
    const dy = event.clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist < RANGE) {
      const force = (1 - dist / RANGE) * PULL;
      targetX = clamp(dx * force, -MAX_X, MAX_X);
      targetY = clamp(dy * force, -MAX_Y, MAX_Y);
    } else {
      targetX = 0;
      targetY = 0;
    }
    start();
  }

  function onLeave() {
    targetX = 0;
    targetY = 0;
    if (!reduce.matches) start();
  }

  function resetMagnet() {
    targetX = 0;
    targetY = 0;
    x = 0;
    y = 0;
    mascot.style.setProperty('--mx', '0px');
    mascot.style.setProperty('--my', '0px');
    if (reduce.matches) {
      mascot.classList.remove('is-hot', 'is-pop');
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }
  }

  window.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('pointerleave', onLeave);
  window.addEventListener('blur', onLeave);
  if (reduce.addEventListener) reduce.addEventListener('change', resetMagnet);
  resetMagnet();
}

/* ============================================================================
   DUEL : vote visuel (aucun serveur), puis lien WhatsApp pré-rempli
   ========================================================================== */
function initDuel() {
  const duel = document.getElementById('duel');
  if (!duel) return;
  const fighters = [...duel.querySelectorAll('[data-fighter]')];
  const votes = [...duel.querySelectorAll('[data-vote]')];
  const text = document.getElementById('duel-result-text');
  const link = document.getElementById('duel-result-link');
  const linkLabel = document.getElementById('duel-result-label');
  if (!text || !link || !linkLabel) return;
  let pick = null;

  function apply(teamId) {
    pick = teamId;
    if (teamId) duel.dataset.pick = teamId;
    else delete duel.dataset.pick;

    fighters.forEach((fighter) => {
      const on = fighter.dataset.fighter === teamId;
      fighter.classList.toggle('is-picked', on);
      fighter.classList.toggle('is-dim', Boolean(teamId) && !on);
    });
    votes.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.vote === teamId)));

    if (!teamId) {
      text.textContent = "Pas encore de camp choisi. Un clic, et c'est réglé.";
      link.hidden = true;
      return;
    }

    const team = DUEL[teamId];
    text.textContent = `Team ${team.name}. ${team.price} DH. Un message WhatsApp et c'est prêt.`;
    link.href = BRAND.wa(team.orderMessage);
    linkLabel.textContent = `Commander ${team.name}`;
    link.hidden = false;
  }

  votes.forEach((btn) => {
    btn.addEventListener('click', () => apply(pick === btn.dataset.vote ? null : btn.dataset.vote));
  });
}

/* ============================================================================
   COMPOSEUR DE FRENCH TACOS : prix en direct, récapitulatif, message WhatsApp
   ========================================================================== */
function initComposer() {
  const form = document.getElementById('tacos-builder');
  if (!form) return;
  const sizeBtns = [...form.querySelectorAll('[data-size]')];
  const meatBtns = [...form.querySelectorAll('[data-meat]')];
  const sauceBtns = [...form.querySelectorAll('[data-sauce]')];
  const extraBtns = [...form.querySelectorAll('[data-extra]')];
  const menuBtn = document.getElementById('tacos-menu');
  const resetBtn = document.getElementById('tacos-reset');
  const sizeHint = document.getElementById('size-hint');
  const meatHint = document.getElementById('meat-hint');
  const els = {
    size: document.getElementById('tk-size'),
    meat: document.getElementById('tk-meat'),
    sauces: document.getElementById('tk-sauces'),
    extras: document.getElementById('tk-extras'),
    menu: document.getElementById('tk-menu'),
    total: document.getElementById('tk-total-num'),
    wa: document.getElementById('tk-wa'),
  };
  if (!els.size || !els.wa) return;

  /* État par défaut : M 350 gr, blanc poulet, sauce blanche */
  const state = {
    sizeId: 'M',
    meats: [0],
    sauces: [TACOS_SAUCES.indexOf('Blanche')],
    extras: new Set(),
    menu: false,
  };

  const sizeIndex = () => TACOS_SIZES.findIndex((size) => size.id === state.sizeId);
  const extraSauceCount = () => Math.max(0, state.sauces.length - TACOS_RULES.includedSauces);

  function computeTotal() {
    const si = sizeIndex();
    const base = state.meats.length ? Math.max(...state.meats.map((i) => TACOS_MEATS[i].prices[si])) : 0;
    const extras = [...state.extras].reduce((sum, i) => sum + TACOS_EXTRAS[i].price, 0);
    const menu = state.menu ? TACOS_RULES.menuOption : 0;
    return base + extraSauceCount() * TACOS_RULES.extraSauce + extras + menu;
  }

  function buildMessage() {
    const size = TACOS_SIZES[sizeIndex()];
    const meatNames = state.meats.map((i) => TACOS_MEATS[i].name);
    const sauceNames = state.sauces.map((i) => TACOS_SAUCES[i]);
    const extraNames = [...state.extras].map((i) => TACOS_EXTRAS[i].name);
    const extraSauces = extraSauceCount();
    const lines = [
      'Salut Food Outlaws ! Je veux composer un French Tacos :',
      `- Taille : ${size.id} (${size.weight}, ${size.label})`,
      `- Viande : ${meatNames.length ? meatNames.join(', ') : 'à voir avec vous'}`,
      `- Sauces : ${sauceNames.length ? sauceNames.join(', ') + (extraSauces ? ` (${extraSauces} en plus)` : '') : 'aucune'}`,
      `- Suppléments : ${extraNames.length ? extraNames.join(', ') : 'aucun'}`,
    ];
    if (state.menu) lines.push('- Option : frites et boisson');
    lines.push(`Total estimé : ${computeTotal()} DH`);
    lines.push("C'est possible à emporter ?");
    return lines.join('\n');
  }

  function render() {
    const si = sizeIndex();
    const size = TACOS_SIZES[si];

    sizeBtns.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.size === state.sizeId)));
    sizeHint.textContent = `${size.label} incluse${size.meats > 1 ? 's' : ''}`;

    meatHint.textContent = size.meats > 1 ? `${size.meats} viandes au choix` : '1 viande au choix';
    meatBtns.forEach((btn, i) => {
      btn.setAttribute('aria-pressed', String(state.meats.includes(i)));
      const price = btn.querySelector('[data-meat-price]');
      if (price) price.textContent = `${TACOS_MEATS[i].prices[si]} DH`;
    });

    sauceBtns.forEach((btn, i) => btn.setAttribute('aria-pressed', String(state.sauces.includes(i))));
    extraBtns.forEach((btn, i) => btn.setAttribute('aria-pressed', String(state.extras.has(i))));
    if (menuBtn) menuBtn.setAttribute('aria-pressed', String(state.menu));

    els.size.textContent = `${size.id} · ${size.weight} · ${size.label}`;
    els.meat.textContent = state.meats.length ? state.meats.map((i) => TACOS_MEATS[i].name).join(' + ') : 'À choisir';
    const extraSauces = extraSauceCount();
    els.sauces.textContent = state.sauces.length
      ? state.sauces.map((i) => TACOS_SAUCES[i]).join(' + ') + (extraSauces ? ` (${extraSauces} en plus, +${extraSauces * TACOS_RULES.extraSauce} DH)` : '')
      : 'Aucune';
    els.extras.textContent = state.extras.size
      ? [...state.extras].map((i) => `${TACOS_EXTRAS[i].name} +${TACOS_EXTRAS[i].price} DH`).join(' · ')
      : 'Aucun';
    els.menu.textContent = state.menu ? `Frites et boisson +${TACOS_RULES.menuOption} DH` : 'Sans';
    els.total.textContent = String(computeTotal());
    els.wa.href = BRAND.wa(buildMessage());
  }

  form.addEventListener('click', (event) => {
    const btn = event.target.closest('button');
    if (!btn || !form.contains(btn)) return;

    if (btn.dataset.size) {
      state.sizeId = btn.dataset.size;
      const max = TACOS_SIZES[sizeIndex()].meats;
      if (state.meats.length > max) state.meats = state.meats.slice(0, max);
    } else if (btn.dataset.meat !== undefined) {
      const i = Number(btn.dataset.meat);
      const max = TACOS_SIZES[sizeIndex()].meats;
      if (state.meats.includes(i)) {
        if (state.meats.length > 1) state.meats = state.meats.filter((m) => m !== i);
      } else {
        if (state.meats.length >= max) state.meats.shift();
        state.meats.push(i);
      }
      state.meats.sort((a, b) => a - b);
    } else if (btn.dataset.sauce !== undefined) {
      const i = Number(btn.dataset.sauce);
      if (state.sauces.includes(i)) {
        state.sauces = state.sauces.filter((s) => s !== i);
      } else {
        /* 1 sauce incluse, la 2e est facturée +3 DH : on garde 2 sauces maximum */
        if (state.sauces.length >= 2) state.sauces.shift();
        state.sauces.push(i);
      }
    } else if (btn.dataset.extra !== undefined) {
      const i = Number(btn.dataset.extra);
      if (state.extras.has(i)) state.extras.delete(i);
      else state.extras.add(i);
    } else if (btn.id === 'tacos-menu') {
      state.menu = !state.menu;
    } else {
      return;
    }
    render();
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.sizeId = 'M';
      state.meats = [0];
      state.sauces = [TACOS_SAUCES.indexOf('Blanche')];
      state.extras.clear();
      state.menu = false;
      render();
    });
  }

  render();
}

/* ============================================================================
   DÉMARRAGE
   ========================================================================== */
const app = document.getElementById('app');
if (app) {
  app.innerHTML = buildApp();
  initHeader();
  initReveal();
  initMascot();
  initDuel();
  initComposer();
}
