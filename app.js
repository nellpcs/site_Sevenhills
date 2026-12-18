/* ==========================================================================
   SEVEN HILLS — Logique du site (JavaScript vanille, sans dépendance)
   --------------------------------------------------------------------------
   Pour adapter le site à un autre restaurant, modifiez uniquement :
     1. CONFIG      → nom, téléphone, WhatsApp, adresse, horaires, délais
     2. CATEGORIES  → onglets du menu
     3. MENU        → plats, descriptions, prix, photos
     4. envoyerCommande() → à brancher sur le vrai backend / paiement
   ========================================================================== */
'use strict';

/* --------------------------------------------------------------------------
   1. CONFIGURATION DU RESTAURANT  ▼ À PERSONNALISER
   -------------------------------------------------------------------------- */
const CONFIG = {
  nom: 'Seven Hills',                                                  // ▼ Nom du restaurant
  telephone: '+237 654 777 222',                                       // ▼ Numéro affiché
  telephoneLien: '+237654777222',                                      // ▼ Même numéro sans espaces (lien tel:)
  whatsapp: '237654777222',                                            // ▼ WhatsApp : indicatif + numéro, sans "+" ni espaces
  messageWhatsApp: 'Bonjour Seven Hills, je souhaiterais avoir des informations.',
  adresse: 'Carrefour Police Judiciaire, Elig-Essono, Yaoundé, Cameroun', // ▼ Adresse
  // ▼ Horaires : ouvert tous les jours. Format 24 h "HH:MM". Une fermeture
  //   après minuit (00:30) est gérée automatiquement.
  horaires: { jours: '7j/7', ouverture: '11:00', fermeture: '00:30' },
  fuseau: 'Africa/Douala',                                             // ▼ Fuseau horaire (statut "Ouvert maintenant")
  devise: 'FCFA',
  // ▼ Temps d'attente affiché sur l'écran de confirmation, selon le mode
  delais: {
    'sur-place': '25 – 35 min',
    'a-emporter': '25 – 35 min',
    'livraison': '40 – 55 min',
  },
};

/* --------------------------------------------------------------------------
   2. CATÉGORIES (onglets du menu, dans l'ordre d'affichage)
   -------------------------------------------------------------------------- */
const CATEGORIES = [
  { id: 'entrees', label: 'Entrées' },
  { id: 'plats', label: 'Plats' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'boissons', label: 'Boissons' },
];

/* --------------------------------------------------------------------------
   3. MENU  ▼ À PERSONNALISER
   - id        : identifiant unique (lettres, chiffres, tirets)
   - categorie : un des id de CATEGORIES
   - prix      : nombre entier en FCFA (sans espace)
   - image     : URL ou chemin local (ex. 'images/pizza.jpg')
   Dans chaque catégorie, le 1er plat est affiché en grand (vedette) et le
   4e en carte large : placez vos plats phares en premier.
   Les photos actuelles viennent d'Unsplash : remplacez-les par les vraies.
   -------------------------------------------------------------------------- */
const MENU = [
  // Entrées
  { id: 'bruschetta', nom: 'Bruschetta Tomate-Basilic', categorie: 'entrees',
    description: 'Pain grillé, tomates confites, basilic frais et huile d\'olive.', prix: 3000,
    image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=600&q=70' },
  { id: 'salade-signature', nom: 'Salade Signature', categorie: 'entrees',
    description: 'Jeunes pousses, avocat, graines grillées et vinaigrette maison.', prix: 4000,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=70' },
  { id: 'veloute', nom: 'Velouté du Moment', categorie: 'entrees',
    description: 'Velouté de saison, crème légère et croûtons dorés.', prix: 2500,
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=70' },
  { id: 'ailes-croustillantes', nom: 'Ailes Croustillantes', categorie: 'entrees',
    description: 'Ailes de poulet marinées, sauce miel-piment.', prix: 3500,
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=70' },

  // Plats
  { id: 'pizza-signature', nom: 'Pizza Signature', categorie: 'plats',
    description: 'Une pizza savoureuse avec des ingrédients frais.', prix: 8500,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=70' },
  { id: 'burger-double-steak', nom: 'Burger Double Steak', categorie: 'plats',
    description: 'Un burger gourmand au double steak.', prix: 6500,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=70' },
  { id: 'plat-du-chef', nom: 'Plat du Chef', categorie: 'plats',
    description: 'Un plat raffiné du chef.', prix: 5000,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=70' },
  { id: 'saumon-grille', nom: 'Saumon Grillé', categorie: 'plats',
    description: 'Pavé de saumon, légumes rôtis et beurre citronné.', prix: 7500,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=70' },

  // Desserts
  { id: 'fondant-chocolat', nom: 'Fondant au Chocolat', categorie: 'desserts',
    description: 'Cœur coulant, chocolat noir intense.', prix: 3000,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=70' },
  { id: 'tiramisu', nom: 'Tiramisu Maison', categorie: 'desserts',
    description: 'Mascarpone onctueux, café et cacao.', prix: 2500,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=70' },
  { id: 'cheesecake', nom: 'Cheesecake Fruits Rouges', categorie: 'desserts',
    description: 'Biscuit croquant, crème légère, coulis de fruits rouges.', prix: 3000,
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=70' },
  { id: 'coupe-glacee', nom: 'Coupe Glacée', categorie: 'desserts',
    description: 'Trois boules artisanales au choix.', prix: 2000,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=70' },

  // Boissons
  { id: 'cocktail-maison', nom: 'Cocktail Maison', categorie: 'boissons',
    description: 'Un cocktail frais et exotique.', prix: 3500,
    image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=600&q=70' },
  { id: 'mojito', nom: 'Virgin Mojito', categorie: 'boissons',
    description: 'Menthe fraîche, citron vert, eau pétillante.', prix: 3000,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=70' },
  { id: 'jus-frais', nom: 'Jus Pressé du Jour', categorie: 'boissons',
    description: 'Fruits frais pressés à la minute.', prix: 2000,
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=70' },
  { id: 'citronnade', nom: 'Citronnade Maison', categorie: 'boissons',
    description: 'Citron, gingembre et une touche de miel.', prix: 1500,
    image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=600&q=70' },
];

/* --------------------------------------------------------------------------
   4. ENVOI DE LA COMMANDE  ▼ BRANCHER LE BACKEND ICI
   Reçoit un objet `commande` :
     { numero, date, mode, adresse, articles: [{id, nom, prix, quantite}], total, devise }
   Aujourd'hui : enregistre la commande dans le navigateur (localStorage).
   Plus tard : remplacer le contenu par un appel réseau, par exemple :
     const rep = await fetch('https://votre-api/commandes', {
       method: 'POST', headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify(commande),
     });
     if (!rep.ok) throw new Error('Envoi impossible');
     return await rep.json();
   Si la fonction lève une erreur, un message s'affiche et le panier est conservé.
   -------------------------------------------------------------------------- */
async function envoyerCommande(commande) {
  await new Promise((r) => setTimeout(r, 700)); // simule le temps de réponse d'un serveur
  const historique = lireJSON(CLE_COMMANDES, []);
  historique.push(commande);
  localStorage.setItem(CLE_COMMANDES, JSON.stringify(historique));
  return commande;
}

/* ==========================================================================
   Ci-dessous : fonctionnement interne (pas besoin d'y toucher)
   ========================================================================== */
const CLE_PANIER = 'sevenhills_panier';
const CLE_COMMANDES = 'sevenhills_commandes';
const RM = window.matchMedia('(prefers-reduced-motion: reduce)');
const SOURIS = window.matchMedia('(hover: hover) and (pointer: fine)');
const MOBILE = window.matchMedia('(max-width: 900px)');
const mouvement = () => !RM.matches;
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const parId = new Map(MENU.map((p) => [p.id, p]));
const lerp = (a, b, t) => a + (b - a) * t;
const borner = (v, min, max) => Math.min(max, Math.max(min, v));
const EASE = { out: 'cubic-bezier(.16, 1, .3, 1)', spring: 'cubic-bezier(.34, 1.56, .64, 1)', io: 'cubic-bezier(.65, 0, .35, 1)' };

/* ---------- Format des prix : "8 500 FCFA" (espace insécable comme séparateur) ---------- */
const nombreFR = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 });
const NBSP = '\u00A0';
function formatNombre(n) { return nombreFR.format(n).replace(/[\s\u202F]/g, NBSP); }
function formatPrix(n) { return `${formatNombre(n)}${NBSP}${CONFIG.devise}`; }
function prixHTML(n) { return `${formatNombre(n)}${NBSP}<small>${CONFIG.devise}</small>`; }
function formatHeure(hhmm) { const [h, m] = hhmm.split(':'); return m === '00' ? `${Number(h)}h` : `${h}h${m}`; }

function echapper(txt) {
  return String(txt).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function lireJSON(cle, defaut) {
  try { const v = JSON.parse(localStorage.getItem(cle)); return v ?? defaut; } catch { return defaut; }
}
function animer(el, images, options) {
  if (!el || !el.animate) return { finished: Promise.resolve(), cancel() {} };
  return el.animate(images, options);
}

/* ==========================================================================
   BOUCLE D'ANIMATION UNIQUE (requestAnimationFrame)
   Toutes les animations continues s'y inscrivent. Elle s'arrête d'elle-même
   quand l'onglet est caché (visibilitychange) et repart au retour.
   ========================================================================== */
const Boucle = (() => {
  const taches = new Set();
  let raf = 0;
  function frame(t) {
    raf = 0;
    if (document.hidden) return;
    taches.forEach((fn) => fn(t));
    if (taches.size) raf = requestAnimationFrame(frame);
  }
  function reveiller() { if (!raf && taches.size && !document.hidden) raf = requestAnimationFrame(frame); }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else reveiller();
  });
  return {
    ajouter(fn) { taches.add(fn); reveiller(); },
    retirer(fn) { taches.delete(fn); },
  };
})();

// Position du pointeur, partagée par le curseur, les particules et la parallaxe
const pointeur = { x: innerWidth / 2, y: innerHeight / 2, actif: false };
addEventListener('pointermove', (e) => { pointeur.x = e.clientX; pointeur.y = e.clientY; pointeur.actif = true; }, { passive: true });
document.documentElement.addEventListener('pointerleave', () => { pointeur.actif = false; });

/* ---------- État du panier (sauvegardé dans localStorage) ---------- */
const panier = chargerPanier();

function chargerPanier() {
  const brut = lireJSON(CLE_PANIER, {});
  const items = {};
  for (const [id, q] of Object.entries(brut.items || {})) {
    const qte = Math.floor(Number(q));
    if (parId.has(id) && qte > 0) items[id] = Math.min(qte, 99);
  }
  const mode = CONFIG.delais[brut.mode] ? brut.mode : 'sur-place';
  return { items, mode, adresse: typeof brut.adresse === 'string' ? brut.adresse : '' };
}
function sauverPanier() {
  try { localStorage.setItem(CLE_PANIER, JSON.stringify(panier)); } catch { /* stockage plein ou désactivé */ }
}
function nbArticles() { return Object.values(panier.items).reduce((a, b) => a + b, 0); }
function sousTotal() { return Object.entries(panier.items).reduce((s, [id, q]) => s + parId.get(id).prix * q, 0); }

/* ==========================================================================
   PETITS EFFETS RÉUTILISABLES
   ========================================================================== */
/** Compteur qui défile : l'ancien chiffre sort, le nouveau entre. */
function defiler(el, valeur) {
  const texte = String(valeur);
  if (el.dataset.v === texte) return;
  const monte = Number(valeur) >= Number(el.dataset.v || 0);
  el.dataset.v = texte;
  const ancien = el.querySelector('span:not(.roll-out)');
  const nouveau = document.createElement('span');
  nouveau.textContent = texte;
  el.append(nouveau);
  if (!mouvement() || !ancien) { ancien?.remove(); return; }
  animer(nouveau, [{ transform: `translateY(${monte ? 100 : -100}%)` }, { transform: 'none' }], { duration: 480, easing: EASE.spring });
  ancien.classList.add('roll-out');
  animer(ancien, [{ transform: 'none', opacity: 1 }, { transform: `translateY(${monte ? -100 : 100}%)`, opacity: 0 }], { duration: 380, easing: EASE.out })
    .finished.then(() => ancien.remove(), () => ancien.remove());
}

/** Nombre qui s'anime d'une valeur à une autre (totaux du panier). */
const tweens = new WeakMap();
function compterVers(el, cible, format = formatPrix, duree = 700) {
  const depart = Number(el.dataset.n || 0);
  el.dataset.n = cible;
  cancelAnimationFrame(tweens.get(el));
  if (!mouvement() || depart === cible) { el.textContent = format(cible); return; }
  const t0 = performance.now();
  const pas = (t) => {
    const p = borner((t - t0) / duree, 0, 1);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = format(Math.round(lerp(depart, cible, e)));
    if (p < 1) tweens.set(el, requestAnimationFrame(pas));
  };
  tweens.set(el, requestAnimationFrame(pas));
}

/* ==========================================================================
   MENU : onglets à indicateur liquide + cartes en vague
   ========================================================================== */
const tabsEl = $('#tabs');
const indicateur = $('.tabs__indicator', tabsEl);
const gridEl = $('#menu-grid');
let categorieActive = CATEGORIES[0].id;
let jetonCategorie = 0;
const posIndicateur = { x: 0, w: 0 };

function renderTabs() {
  CATEGORIES.forEach((c) => {
    const b = document.createElement('button');
    b.className = 'tab';
    b.type = 'button';
    b.id = `tab-${c.id}`;
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-controls', 'menu-grid');
    b.dataset.cat = c.id;
    b.textContent = c.label;
    tabsEl.append(b);
  });
  majOnglets();
  requestAnimationFrame(() => placerIndicateur(false));
}
function majOnglets() {
  $$('.tab', tabsEl).forEach((t) => {
    const actif = t.dataset.cat === categorieActive;
    t.setAttribute('aria-selected', actif);
    t.tabIndex = actif ? 0 : -1;
  });
  gridEl.setAttribute('aria-labelledby', `tab-${categorieActive}`);
}

/** L'indicateur s'étire vers le nouvel onglet puis se resserre, comme une goutte. */
function placerIndicateur(anime = true) {
  const tab = $(`.tab[data-cat="${categorieActive}"]`, tabsEl);
  if (!tab) return;
  const x = tab.offsetLeft;
  const w = tab.offsetWidth;
  const de = { ...posIndicateur };
  posIndicateur.x = x; posIndicateur.w = w;
  indicateur.style.transform = `translateX(${x}px)`;
  indicateur.style.width = `${w}px`;
  if (!anime || !mouvement() || !de.w) return;
  // Étape 1 : la goutte s'étire jusqu'à couvrir les deux onglets (et s'amincit)
  // Étape 2 : l'arrière rattrape l'avant, avec un léger rebond vertical
  const gauche = Math.min(de.x, x);
  const etendue = Math.max(de.x + de.w, x + w) - gauche;
  animer(indicateur, [
    { transform: `translateX(${de.x}px) scaleY(1)`, width: `${de.w}px` },
    { transform: `translateX(${gauche}px) scaleY(.78)`, width: `${etendue}px`, offset: .45 },
    { transform: `translateX(${x}px) scaleY(1.08)`, width: `${w}px`, offset: .8 },
    { transform: `translateX(${x}px) scaleY(1)`, width: `${w}px` },
  ], { duration: 720, easing: EASE.io });
}

function carteHTML(p, i, total) {
  const num = String(i + 1).padStart(2, '0');
  const variante = i === 0 && total >= 3 ? ' card--feature' : (i === 3 ? ' card--wide' : '');
  const cat = CATEGORIES.find((c) => c.id === p.categorie)?.label || '';
  return `
    <article class="card${variante}" data-id="${p.id}">
      ${i === 3 ? `<span class="card__ghost-num" aria-hidden="true">${num}</span>` : ''}
      <div class="card__media"><img src="${echapper(p.image)}" alt="${echapper(p.nom)}" loading="lazy" width="600" height="450"></div>
      <div class="card__body">
        <p class="card__meta"><span class="card__num">${num}</span><i aria-hidden="true"></i><span>${echapper(cat)}</span></p>
        <h3 class="card__name">${echapper(p.nom)}</h3>
        <p class="card__desc">${echapper(p.description)}</p>
        <div class="card__foot">
          <p class="price">${prixHTML(p.prix)}</p>
          <button class="add-btn" type="button" data-add="${p.id}" aria-label="Ajouter ${echapper(p.nom)} au panier, ${formatPrix(p.prix)}">
            <span class="add-btn__icon" aria-hidden="true"><svg class="icon"><use href="#i-plus"/></svg></span><span class="add-btn__label">Ajouter</span>
          </button>
        </div>
      </div>
    </article>`;
}

function renderMenu() {
  const plats = MENU.filter((p) => p.categorie === categorieActive);
  gridEl.innerHTML = plats.length
    ? plats.map((p, i) => carteHTML(p, i, plats.length)).join('')
    : '<p class="section-sub" style="grid-column:1/-1;text-align:center">Bientôt de nouvelles créations.</p>';
}

/** Les cartes sortent en vague, puis les nouvelles entrent avec un décalage progressif. */
async function choisirCategorie(id, focus = false) {
  if (id === categorieActive) return;
  categorieActive = id;
  const jeton = ++jetonCategorie;
  majOnglets();
  placerIndicateur(true);
  const tab = $(`.tab[data-cat="${id}"]`, tabsEl);
  if (focus) tab.focus();
  tab.scrollIntoView({ block: 'nearest', inline: 'center', behavior: mouvement() ? 'smooth' : 'auto' });

  if (!mouvement()) { renderMenu(); return; }
  const anciennes = [...gridEl.children];
  gridEl.style.minHeight = `${gridEl.offsetHeight}px`;
  await Promise.all(anciennes.map((el, i) => animer(el, [
    { transform: 'none', opacity: 1 },
    { transform: 'translateY(-36px) rotateX(18deg) scale(.95)', opacity: 0 },
  ], { duration: 340, delay: i * 60, easing: 'cubic-bezier(.5, 0, .75, 0)', fill: 'forwards' }).finished.catch(() => {})));
  if (jeton !== jetonCategorie) return; // un autre onglet a été choisi entre-temps
  renderMenu();
  gridEl.style.minHeight = '';
  [...gridEl.children].forEach((el, i) => animer(el, [
    { transform: 'translateY(70px) rotateX(-16deg) scale(.96)', opacity: 0 },
    { transform: 'none', opacity: 1 },
  ], { duration: 900, delay: i * 90, easing: EASE.out, fill: 'backwards' }));
}

tabsEl.addEventListener('click', (e) => {
  const tab = e.target.closest('.tab');
  if (tab) choisirCategorie(tab.dataset.cat);
});
tabsEl.addEventListener('keydown', (e) => {
  const ids = CATEGORIES.map((c) => c.id);
  let i = ids.indexOf(categorieActive);
  if (e.key === 'ArrowRight') i = (i + 1) % ids.length;
  else if (e.key === 'ArrowLeft') i = (i - 1 + ids.length) % ids.length;
  else if (e.key === 'Home') i = 0;
  else if (e.key === 'End') i = ids.length - 1;
  else return;
  e.preventDefault();
  choisirCategorie(ids[i], true);
});
addEventListener('resize', () => placerIndicateur(false));
document.fonts?.ready.then(() => placerIndicateur(false));

/* ==========================================================================
   AJOUT AU PANIER : vol de la photo, rebond, badge liquide, toast
   ========================================================================== */
function cibleePanier() {
  const capsule = $('.tabbar__cart');
  if (MOBILE.matches && capsule && capsule.offsetParent) return capsule;
  return $('.cart-btn');
}

/** Une copie de la photo s'envole en courbe jusqu'à l'icône du panier. */
function envolerVersPanier(img) {
  const cible = cibleePanier();
  if (!mouvement() || !img || !cible) return Promise.resolve();
  const photoPrete = img.complete && img.naturalWidth > 0;
  const a = img.getBoundingClientRect();
  const b = cible.getBoundingClientRect();
  if (!a.width || a.bottom < 0 || a.top > innerHeight) return Promise.resolve();
  // Photo pas encore chargée : une bille dorée s'envole à la place
  const taille = photoPrete ? Math.min(a.width, a.height, 180) : 56;
  let clone;
  if (photoPrete) {
    clone = img.cloneNode();
    clone.removeAttribute('loading');
    clone.alt = '';
  } else {
    clone = document.createElement('span');
    clone.style.background = 'radial-gradient(circle at 35% 30%, #F6E2AD, #D4A94F 55%, #A87B2F)';
  }
  clone.className = 'fly';
  Object.assign(clone.style, {
    left: `${a.left + a.width / 2 - taille / 2}px`, top: `${a.top + a.height / 2 - taille / 2}px`,
    width: `${taille}px`, height: `${taille}px`,
  });
  document.body.append(clone);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  // Courbe de Bézier quadratique : point de contrôle au-dessus du trajet
  const cx = dx * .25;
  const cy = Math.min(dy, 0) - Math.max(140, Math.abs(dx) * .25);
  const fin = 26 / taille;
  const images = [];
  const N = 24;
  for (let k = 0; k <= N; k++) {
    const lin = k / N;
    const p = lin < .5 ? 2 * lin * lin : 1 - Math.pow(-2 * lin + 2, 2) / 2; // ease-in-out
    const x = 2 * (1 - p) * p * cx + p * p * dx;
    const y = 2 * (1 - p) * p * cy + p * p * dy;
    const s = lerp(1, fin, p);
    images.push({
      transform: `translate(${x}px, ${y}px) scale(${s}) rotate(${p * -18}deg)`,
      borderRadius: `${lerp(18, 50, p) / s}%`,
      opacity: k === N ? .6 : 1,
    });
  }
  images[0].transform = 'translate(0px, 0px) scale(1.06) rotate(0deg)';
  return animer(clone, images, { duration: 900, easing: 'linear' }).finished
    .catch(() => {}).then(() => clone.remove());
}

function ajouter(id, bouton) {
  const plat = parId.get(id);
  if (!plat) return;
  panier.items[id] = Math.min((panier.items[id] || 0) + 1, 99);
  sauverPanier();
  majPanier({ compteurs: false });
  toast(`${plat.nom} ajouté${estFeminin(plat.nom) ? 'e' : ''} au panier`);

  if (bouton) {
    const label = $('.add-btn__label', bouton);
    bouton.classList.add('is-added');
    if (label) label.textContent = 'Ajouté ✓';
    clearTimeout(bouton._t);
    bouton._t = setTimeout(() => { bouton.classList.remove('is-added'); if (label) label.textContent = 'Ajouter'; }, 1400);
  }
  const img = bouton?.closest('.card, .float-card')?.querySelector('img');
  envolerVersPanier(img).then(() => majCompteurs(true));
}
// Accord simple du toast ("Pizza Signature ajoutée", "Burger Double Steak ajouté")
function estFeminin(nom) {
  return /^(pizza|salade|bruschetta|coupe|citronnade|aile|glace|tarte)/i.test(nom);
}

document.addEventListener('click', (e) => {
  const add = e.target.closest('[data-add]');
  if (add && add.dataset.add) ajouter(add.dataset.add, add);
});

/* ==========================================================================
   PANIER : rendu animé (FLIP), quantités, mode, adresse
   ========================================================================== */
const cartEl = $('#cart');
const overlayEl = $('#overlay');
const listEl = $('#cart-list');
const checkoutBtn = $('#checkout');
const addressField = $('#address-field');
const addressInput = $('#address');
const addressError = $('#address-error');
const modesGrid = $('#modes-grid');

function creerLigne(p) {
  const li = document.createElement('li');
  li.className = 'cart-item';
  li.dataset.id = p.id;
  li.innerHTML = `
    <img class="cart-item__img" src="${echapper(p.image)}" alt="" width="64" height="64">
    <div>
      <p class="cart-item__name">${echapper(p.nom)}</p>
      <p class="cart-item__price"></p>
      <div class="qty" role="group" aria-label="Quantité de ${echapper(p.nom)}">
        <button class="qty__btn" type="button" data-qty="-1" aria-label="Retirer un ${echapper(p.nom)}"><svg class="icon" aria-hidden="true"><use href="#i-minus"/></svg></button>
        <span class="qty__value" aria-live="polite"></span>
        <button class="qty__btn" type="button" data-qty="1" aria-label="Ajouter un ${echapper(p.nom)}"><svg class="icon" aria-hidden="true"><use href="#i-plus"/></svg></button>
      </div>
    </div>
    <button class="icon-btn cart-item__remove" type="button" data-remove aria-label="Supprimer ${echapper(p.nom)} du panier">
      <svg class="icon" aria-hidden="true"><use href="#i-trash"/></svg>
    </button>`;
  return li;
}
function majLigne(li, p, q) {
  $('.cart-item__price', li).innerHTML = `${formatPrix(p.prix)}${q > 1 ? `<span class="cart-item__line">× ${q} = ${formatPrix(p.prix * q)}</span>` : ''}`;
  defiler($('.qty__value', li), q);
}

/** Met à jour la liste en gardant les lignes existantes, puis anime les déplacements (FLIP). */
function renderListe() {
  const lignes = new Map($$('.cart-item:not(.is-leaving)', listEl).map((li) => [li.dataset.id, li]));
  const avant = new Map();
  lignes.forEach((li, id) => avant.set(id, li.getBoundingClientRect().top));
  const anime = mouvement() && cartEl.classList.contains('is-open');

  // Lignes supprimées : elles sortent du flux puis s'effacent en glissant
  lignes.forEach((li, id) => {
    if (panier.items[id]) return;
    lignes.delete(id);
    if (!anime) { li.remove(); return; }
    const top = li.offsetTop;
    li.classList.add('is-leaving');
    li.style.top = `${top}px`;
    animer(li, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(60px) scale(.96)' }], { duration: 380, easing: EASE.out, fill: 'forwards' })
      .finished.catch(() => {}).then(() => li.remove());
  });

  // Lignes nouvelles ou mises à jour
  Object.entries(panier.items).forEach(([id, q]) => {
    const p = parId.get(id);
    let li = lignes.get(id);
    if (!li) {
      li = creerLigne(p);
      listEl.append(li);
      majLigne(li, p, q);
      if (anime) animer(li, [{ opacity: 0, transform: 'translateX(40px)' }, { opacity: 1, transform: 'none' }], { duration: 500, easing: EASE.out });
    } else {
      majLigne(li, p, q);
    }
  });

  // Les lignes restantes glissent vers leur nouvelle place
  if (anime) {
    lignes.forEach((li, id) => {
      const dy = (avant.get(id) ?? 0) - li.getBoundingClientRect().top;
      if (Math.abs(dy) > 1) animer(li, [{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 520, easing: EASE.spring });
    });
  }
}

/** Met à jour tout ce qui dépend du panier. */
function majPanier({ compteurs = true, bump = false } = {}) {
  const n = nbArticles();
  const total = sousTotal();
  renderListe();
  cartEl.classList.toggle('is-empty', n === 0);
  compterVers($('#subtotal'), total);
  compterVers($('#total'), total);
  checkoutBtn.disabled = n === 0;
  if (compteurs) majCompteurs(bump);
}

/** Badges du panier : chiffre qui défile, effet liquide, icône qui rebondit. */
function majCompteurs(bump = false) {
  const n = nbArticles();
  $$('[data-cart-count]').forEach((b) => {
    defiler(b, n > 99 ? '99+' : n);
    b.classList.toggle('is-empty', n === 0);
    if (bump && n > 0 && mouvement()) {
      animer(b, [
        { transform: 'scale(1)', borderRadius: '999px' },
        { transform: 'scale(1.45, .75)', borderRadius: '40% 60% 55% 45% / 60% 40% 60% 40%', offset: .25 },
        { transform: 'scale(.8, 1.25)', borderRadius: '55% 45% 40% 60% / 40% 60% 40% 60%', offset: .5 },
        { transform: 'scale(1.1, .92)', borderRadius: '999px', offset: .75 },
        { transform: 'scale(1)', borderRadius: '999px' },
      ], { duration: 700, easing: 'ease-out' });
    }
  });
  if (bump && mouvement()) {
    $$('.cart-btn .icon, .tabbar__cart > .icon').forEach((ic) => animer(ic, [
      { transform: 'translateY(0) scale(1)' },
      { transform: 'translateY(-7px) scale(1.15, .9)', offset: .3 },
      { transform: 'translateY(0) scale(.92, 1.08)', offset: .6 },
      { transform: 'translateY(-2px) scale(1)', offset: .8 },
      { transform: 'translateY(0) scale(1)' },
    ], { duration: 650, easing: 'ease-out' }));
  }
  const libelle = n === 0 ? 'Ouvrir le panier (vide)' : `Ouvrir le panier, ${n} article${n > 1 ? 's' : ''}`;
  $$('.cart-btn').forEach((b) => b.setAttribute('aria-label', libelle));
}

function changerQuantite(id, delta) {
  const q = (panier.items[id] || 0) + delta;
  if (q <= 0) delete panier.items[id]; else panier.items[id] = Math.min(q, 99);
  sauverPanier();
  majPanier();
}

listEl.addEventListener('click', (e) => {
  const qtyBtn = e.target.closest('[data-qty]');
  const rmBtn = e.target.closest('[data-remove]');
  if (!qtyBtn && !rmBtn) return;
  const li = (qtyBtn || rmBtn).closest('.cart-item');
  if (!li || li.classList.contains('is-leaving')) return;
  const id = li.dataset.id;
  const index = $$('.cart-item:not(.is-leaving)', listEl).indexOf(li);

  if (qtyBtn) changerQuantite(id, Number(qtyBtn.dataset.qty));
  else { delete panier.items[id]; sauverPanier(); majPanier(); }

  // Si la ligne a disparu, le focus passe à la suivante (ou au bouton "Voir le menu")
  if (!panier.items[id]) {
    const restants = $$('.cart-item:not(.is-leaving)', listEl);
    const cible = restants[Math.min(index, restants.length - 1)];
    (cible ? $('[data-remove]', cible) : $('#empty-to-menu')).focus();
  }
});

// Mode de commande : l'indicateur doré glisse vers l'option choisie
const radios = $$('input[name="mode"]');
radios.forEach((r) => {
  r.checked = r.value === panier.mode;
  r.addEventListener('change', () => {
    panier.mode = r.value;
    sauverPanier();
    majMode();
    if (panier.mode === 'livraison') addressInput.focus({ preventScroll: true });
  });
});
function majMode() {
  const livraison = panier.mode === 'livraison';
  modesGrid.style.setProperty('--i', radios.findIndex((r) => r.value === panier.mode));
  const etaitCache = addressField.hidden;
  addressField.hidden = !livraison;
  if (livraison && etaitCache && mouvement()) {
    animer(addressField, [{ opacity: 0, transform: 'translateY(-10px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: EASE.out });
  }
  if (!livraison) effacerErreur();
}
addressInput.value = panier.adresse;
addressInput.addEventListener('input', () => {
  panier.adresse = addressInput.value;
  sauverPanier();
  if (addressInput.value.trim()) effacerErreur();
});
function effacerErreur() {
  addressField.classList.remove('has-error');
  addressInput.removeAttribute('aria-invalid');
  addressError.textContent = '';
}

/* ---------- Ouverture / fermeture du panneau ---------- */
let dernierFocus = null;

function ouvrirPanier() {
  dernierFocus = document.activeElement;
  fermerNav();
  cartEl.classList.add('is-open');
  overlayEl.classList.add('is-open');
  document.body.classList.add('no-scroll', 'cart-open');
  setTimeout(() => $('[data-close-cart]', cartEl).focus({ preventScroll: true }), 80);
}
function fermerPanier({ rendreFocus = true } = {}) {
  if (!cartEl.classList.contains('is-open')) return;
  cartEl.classList.remove('is-open');
  overlayEl.classList.remove('is-open');
  document.body.classList.remove('no-scroll', 'cart-open');
  if (rendreFocus && dernierFocus && document.contains(dernierFocus)) dernierFocus.focus({ preventScroll: true });
}

document.addEventListener('click', (e) => {
  if (e.target.closest('[data-open-cart]')) ouvrirPanier();
  else if (e.target.closest('[data-close-cart]')) fermerPanier();
});
$('#empty-to-menu').addEventListener('click', () => {
  fermerPanier({ rendreFocus: false });
  allerAuMenu();
});

// Piège de focus + Échap dans les fenêtres modales
function pieger(e, conteneur) {
  if (e.key !== 'Tab') return;
  const focusables = $$('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])', conteneur)
    .filter((el) => el.offsetParent !== null && !el.closest('.is-leaving') && !(el.type === 'radio' && !el.checked));
  if (!focusables.length) return;
  const premier = focusables[0];
  const dernier = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
  else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
}
document.addEventListener('keydown', (e) => {
  if (!confirmEl.hidden) { pieger(e, confirmEl); return; }
  if (cartEl.classList.contains('is-open')) {
    if (e.key === 'Escape') fermerPanier();
    else pieger(e, cartEl);
    return;
  }
  if (e.key === 'Escape' && headerEl.classList.contains('nav-open')) { fermerNav(); burgerEl.focus(); }
});

/* ==========================================================================
   VALIDATION + CONFIRMATION
   ========================================================================== */
const confirmEl = $('#confirm');

function genererNumero() {
  const n = (window.crypto?.getRandomValues
    ? crypto.getRandomValues(new Uint16Array(1))[0]
    : Math.floor(Math.random() * 65536)) % 10000;
  return `#SH-${String(n).padStart(4, '0')}`;
}

async function validerCommande() {
  if (nbArticles() === 0) return;

  if (panier.mode === 'livraison' && !addressInput.value.trim()) {
    addressField.classList.add('has-error');
    addressInput.setAttribute('aria-invalid', 'true');
    addressError.textContent = 'Indiquez votre adresse pour que notre livreur puisse vous trouver.';
    addressInput.focus();
    animer($('.field__control', addressField), [
      { transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(5px)' },
      { transform: 'translateX(-3px)' }, { transform: 'translateX(0)' },
    ], { duration: mouvement() ? 400 : 0 });
    return;
  }

  const commande = {
    numero: genererNumero(),
    date: new Date().toISOString(),
    mode: panier.mode,
    adresse: panier.mode === 'livraison' ? addressInput.value.trim() : '',
    articles: Object.entries(panier.items).map(([id, quantite]) => {
      const p = parId.get(id);
      return { id, nom: p.nom, prix: p.prix, quantite };
    }),
    total: sousTotal(),
    devise: CONFIG.devise,
  };

  const label = $('#checkout-label');
  checkoutBtn.classList.add('is-loading');
  checkoutBtn.setAttribute('aria-busy', 'true');
  label.textContent = 'Envoi en cours…';
  try {
    await envoyerCommande(commande);
    fermerPanier({ rendreFocus: false });
    afficherConfirmation(commande);
  } catch (err) {
    console.error(err);
    toast('La commande n\'a pas pu être envoyée. Réessayez dans un instant.');
  } finally {
    checkoutBtn.classList.remove('is-loading');
    checkoutBtn.removeAttribute('aria-busy');
    label.textContent = 'Commander';
  }
}
checkoutBtn.addEventListener('click', validerCommande);

const libellesModes = { 'sur-place': 'Sur place', 'a-emporter': 'À emporter', 'livraison': 'Livraison' };

/** Le numéro défile au hasard puis se fixe chiffre après chiffre. */
function stabiliserNumero(el, final, delai = 1500, duree = 1000) {
  if (!mouvement()) { el.textContent = final; return; }
  const prefixe = final.slice(0, 4);
  const chiffres = final.slice(4);
  const t0 = performance.now();
  el.textContent = `${prefixe}----`;
  const pas = (t) => {
    const ecoule = t - t0 - delai;
    if (ecoule < 0) { requestAnimationFrame(pas); return; }
    const fixes = Math.floor(borner(ecoule / duree, 0, 1) * chiffres.length);
    let s = '';
    for (let k = 0; k < chiffres.length; k++) s += k < fixes ? chiffres[k] : Math.floor(Math.random() * 10);
    el.textContent = prefixe + s;
    if (ecoule < duree) requestAnimationFrame(pas); else el.textContent = final;
  };
  requestAnimationFrame(pas);
}

function afficherConfirmation(commande) {
  const n = commande.articles.reduce((s, a) => s + a.quantite, 0);
  $('#order-number-sr').textContent = commande.numero;
  $('#order-time').textContent = CONFIG.delais[commande.mode];
  $('#order-recap').textContent = `${n} article${n > 1 ? 's' : ''} · ${formatPrix(commande.total)} · ${libellesModes[commande.mode]}`;
  confirmEl.hidden = false;
  // Rejoue les animations CSS à chaque affichage
  $$('.confirm__ring, .confirm__tick, .confirm__inner > *', confirmEl).forEach((el) => {
    el.style.animation = 'none'; void el.getBoundingClientRect(); el.style.animation = '';
  });
  const check = $('#confirm-check');
  check.classList.remove('is-done');
  setTimeout(() => check.classList.add('is-done'), 1600);
  stabiliserNumero($('#order-number'), commande.numero);
  document.body.classList.add('no-scroll');
  $('#confirm-title').focus({ preventScroll: true });
  Confettis.demarrer();
}

$('#back-home').addEventListener('click', () => {
  // "Retour à l'accueil" vide le panier, comme demandé
  panier.items = {};
  addressInput.value = '';
  panier.adresse = '';
  sauverPanier();
  majPanier();
  Confettis.arreter();
  confirmEl.hidden = true;
  document.body.classList.remove('no-scroll');
  window.scrollTo({ top: 0, behavior: 'instant' });
  $('#logo-link').focus({ preventScroll: true });
});

/* ---------- Particules de la confirmation : explosion depuis le centre puis dérive ---------- */
const Confettis = (() => {
  const canvas = $('#particles');
  const ctx = canvas.getContext('2d');
  let parts = [];
  let w = 0; let h = 0;
  let explosionFaite = false;
  let debut = 0;
  const redim = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    w = innerWidth; h = innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const ambiante = (initiale) => ({
    x: Math.random() * w, y: initiale ? Math.random() * h : h + 10,
    vx: (Math.random() - .5) * .3, vy: -(.25 + Math.random() * .6), g: 0, f: 1,
    r: .8 + Math.random() * 2, vie: 0, duree: 400 + Math.random() * 400,
    c: Math.random() > .5 ? '#F1D9A0' : '#D4A94F', forme: Math.random() > .75, rot: Math.random() * 6, ambiante: true,
  });
  function exploser() {
    const r = $('#confirm-check').getBoundingClientRect();
    const cx = r.left + r.width / 2; const cy = r.top + r.height / 2;
    const n = w < 600 ? 70 : 120;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = 3 + Math.random() * 9;
      parts.push({
        x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: .07, f: .955,
        r: 1 + Math.random() * 2.6, vie: 0, duree: 90 + Math.random() * 90,
        c: ['#F6E2AD', '#D4A94F', '#F1D9A0', '#C8553D'][i % 4], forme: Math.random() > .5, rot: Math.random() * 6, ambiante: false,
      });
    }
  }
  function etape(t) {
    if (!debut) debut = t;
    if (!explosionFaite && t - debut > 1150) { explosionFaite = true; exploser(); }
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.vx *= p.f; p.vy = p.vy * p.f + p.g; p.x += p.vx; p.y += p.vy; p.vie++; p.rot += .05;
      if (p.ambiante) p.x += Math.sin((p.y + i * 40) / 50) * .3;
      const alpha = p.ambiante ? Math.sin((p.vie / p.duree) * Math.PI) * .7 : 1 - p.vie / p.duree;
      if (p.vie > p.duree) { if (p.ambiante) parts[i] = ambiante(false); else parts.splice(i, 1); continue; }
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle = p.c;
      if (p.forme) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillRect(-p.r * 1.4, -p.r * .45, p.r * 2.8, p.r * .9); ctx.restore(); }
      else { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
  }
  return {
    demarrer() {
      if (!mouvement()) return;
      redim();
      addEventListener('resize', redim);
      parts = Array.from({ length: w < 600 ? 30 : 60 }, () => ambiante(true));
      explosionFaite = false; debut = 0;
      Boucle.ajouter(etape);
    },
    arreter() {
      Boucle.retirer(etape);
      removeEventListener('resize', redim);
      ctx.clearRect(0, 0, w, h);
      parts = [];
    },
  };
})();

/* ==========================================================================
   TOAST : glisse depuis le bord, barre de progression qui se vide
   ========================================================================== */
const toastEl = $('#toast');
let toastTimer;
function toast(message) {
  $('#toast-text').textContent = message;
  toastEl.classList.add('is-visible');
  animer($('.toast__bar', toastEl), [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: 2800, easing: 'linear', fill: 'forwards' });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2800);
}

/* ==========================================================================
   HERO VIVANT
   ========================================================================== */
const heroEl = $('#accueil');

// Titre : chaque lettre est enveloppée pour une révélation fluide
function decouperTitre() {
  let d = 0;
  $$('.hero__line').forEach((ligne) => {
    const texte = ligne.textContent.trim();
    ligne.textContent = '';
    [...texte].forEach((ch, i) => {
      const o = document.createElement('span');
      o.className = `char${i === 0 ? ' char--cap' : ''}`;
      const inner = document.createElement('span');
      inner.textContent = ch;
      inner.style.setProperty('--d', d++);
      o.append(inner);
      ligne.append(o);
    });
    d += 2;
  });
}

// Cartes flottantes remplies depuis MENU
function remplirCartesHero() {
  $$('[data-dish]').forEach((carte) => {
    const p = parId.get(carte.dataset.dish);
    if (!p) { carte.remove(); return; }
    const img = $('img', carte);
    img.src = p.image.replace('w=600', carte.classList.contains('float-card--main') ? 'w=900' : 'w=600');
    img.alt = p.nom;
    $('.float-card__name', carte).textContent = p.nom;
    $('.float-card__price', carte).innerHTML = prixHTML(p.prix);
    const b = $('[data-add]', carte);
    b.dataset.add = p.id;
    b.setAttribute('aria-label', `Ajouter ${p.nom} au panier, ${formatPrix(p.prix)}`);
  });
}

// Champ de particules dorées qui dérivent et se rapprochent de la souris
function creerParticules() {
  const canvas = $('#hero-canvas');
  const ctx = canvas.getContext('2d');
  let w = 0; let h = 0; let pts = [];
  // Halo pré-dessiné une seule fois (plus rapide que shadowBlur)
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 32;
  const sctx = sprite.getContext('2d');
  const grad = sctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, 'rgba(255,240,200,1)');
  grad.addColorStop(.25, 'rgba(241,217,160,.8)');
  grad.addColorStop(1, 'rgba(212,169,79,0)');
  sctx.fillStyle = grad; sctx.fillRect(0, 0, 32, 32);

  const nouveau = () => ({
    x: Math.random() * w, y: Math.random() * h,
    vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3,
    r: .7 + Math.random() * 1.8, a: .25 + Math.random() * .6, ph: Math.random() * 6.28,
  });
  function redim() {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    w = heroEl.clientWidth; h = heroEl.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = w < 760 ? 42 : Math.round(borner((w * h) / 11000, 80, 120));
    while (pts.length < n) pts.push(nouveau());
    pts.length = n;
  }
  function etape(t) {
    ctx.clearRect(0, 0, w, h);
    const r = heroEl.getBoundingClientRect();
    const mx = pointeur.x - r.left; const my = pointeur.y - r.top;
    const souris = pointeur.actif && SOURIS.matches && my > 0 && my < h;
    const liens = w >= 760;
    for (const p of pts) {
      p.vx += (Math.random() - .5) * .012; p.vy += (Math.random() - .5) * .012;
      if (souris) {
        const dx = mx - p.x; const dy = my - p.y; const d = Math.hypot(dx, dy);
        if (d < 240 && d > 1) { const f = (1 - d / 240) * .045; p.vx += (dx / d) * f; p.vy += (dy / d) * f; }
      }
      p.vx *= .982; p.vy *= .982;
      const v = Math.hypot(p.vx, p.vy);
      if (v > 1.3) { p.vx *= 1.3 / v; p.vy *= 1.3 / v; }
      p.x += p.vx; p.y += p.vy;
      if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
      if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
    }
    if (liens) {
      ctx.lineWidth = .6;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dx = a.x - b.x; const dy = a.y - b.y;
          if (dx > 110 || dx < -110 || dy > 110 || dy < -110) continue;
          const d = Math.hypot(dx, dy);
          if (d < 110) {
            ctx.strokeStyle = `rgba(212,169,79,${(1 - d / 110) * .16})`;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        if (souris) {
          const d = Math.hypot(a.x - mx, a.y - my);
          if (d < 170) {
            ctx.strokeStyle = `rgba(241,217,160,${(1 - d / 170) * .3})`;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mx, my); ctx.stroke();
          }
        }
      }
    }
    ctx.globalCompositeOperation = 'lighter';
    for (const p of pts) {
      ctx.globalAlpha = p.a * (.6 + .4 * Math.sin(t * .0018 + p.ph));
      const s = p.r * 7;
      ctx.drawImage(sprite, p.x - s / 2, p.y - s / 2, s, s);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }
  redim();
  addEventListener('resize', redim);
  return etape;
}

// Cartes de verre : parallaxe 3D (rotation max 8°) qui suit la souris et le défilement
function creerParallaxe() {
  const cartes = $$('.float-card');
  const etat = cartes.map(() => ({ rx: 0, ry: 0, tx: 0, ty: 0 }));
  return () => {
    const souris = SOURIS.matches && !MOBILE.matches;
    const r = heroEl.getBoundingClientRect();
    const nx = souris && pointeur.actif ? borner((pointeur.x - r.left) / r.width * 2 - 1, -1, 1) : 0;
    const ny = souris && pointeur.actif ? borner((pointeur.y - r.top) / r.height * 2 - 1, -1, 1) : 0;
    const defil = Math.min(scrollY, 900);
    cartes.forEach((c, i) => {
      const prof = Number(c.dataset.depth || 1);
      const e = etat[i];
      e.ry = lerp(e.ry, souris ? nx * 8 : 0, .08);
      e.rx = lerp(e.rx, souris ? -ny * 8 : 0, .08);
      e.tx = lerp(e.tx, nx * 16 * prof, .08);
      e.ty = lerp(e.ty, ny * 12 * prof - defil * .09 * prof, .12);
      c.style.transform = `translate3d(${e.tx.toFixed(2)}px, ${e.ty.toFixed(2)}px, 0) rotateX(${e.rx.toFixed(2)}deg) rotateY(${e.ry.toFixed(2)}deg)`;
    });
  };
}

// Ligne lumineuse ondulante sous le hero ; la phase et l'amplitude suivent le défilement
function creerVague() {
  const chemins = [$('#wave-a'), $('#wave-b'), $('#wave-c')];
  const W = 1440; const H = 140; const N = 64;
  const trace = (phase, amp, decalage) => {
    let d = '';
    for (let k = 0; k <= N; k++) {
      const x = (k / N) * W;
      const env = .55 + .45 * Math.sin((k / N) * Math.PI);
      const y = H * .58 + decalage + Math.sin(k * .21 + phase) * amp * env + Math.sin(k * .07 - phase * .6) * amp * .5;
      d += `${k ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    return d;
  };
  return (t) => {
    const s = scrollY;
    const phase = t * .0007 + s * .008;
    const amp = 14 + Math.min(s * .04, 26);
    const principal = trace(phase, amp, 0);
    chemins[0].setAttribute('d', principal);
    chemins[1].setAttribute('d', principal);
    chemins[2].setAttribute('d', trace(phase + 1.3, amp * .7, 12));
  };
}

function initHero() {
  decouperTitre();
  remplirCartesHero();
  const vague = creerVague();
  if (!mouvement()) { vague(0); return; }
  const taches = [creerParticules(), creerParallaxe(), vague];
  const lancer = () => taches.forEach((t) => Boucle.ajouter(t));
  const stopper = () => taches.forEach((t) => Boucle.retirer(t));
  // Le hero ne s'anime que lorsqu'il est visible à l'écran
  new IntersectionObserver(([e]) => (e.isIntersecting ? lancer() : stopper())).observe(heroEl);
}

/* ==========================================================================
   CURSEUR PERSONNALISÉ + BOUTONS MAGNÉTIQUES + INCLINAISON DES CARTES
   (souris uniquement, désactivés si l'utilisateur préfère moins d'animations)
   ========================================================================== */
function initCurseur() {
  if (!SOURIS.matches || !mouvement()) return;
  document.documentElement.classList.add('has-cursor');
  const curseur = $('.cursor');
  const point = $('.cursor__dot');
  const anneau = $('.cursor__ring');
  let rx = pointeur.x; let ry = pointeur.y; let s = 1; let cible = 1; let visible = false;
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    if (!visible) { visible = true; curseur.classList.add('is-visible'); rx = e.clientX; ry = e.clientY; }
    point.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
  }, { passive: true });
  document.addEventListener('pointerover', (e) => {
    const cibleEl = e.target.closest('a, button, label, input, .card, .float-card, .tab');
    cible = cibleEl ? (cibleEl.matches('.card, .float-card') ? 2.4 : 1.9) : 1;
    curseur.classList.toggle('is-hover', !!cibleEl);
  });
  document.documentElement.addEventListener('pointerleave', () => { visible = false; curseur.classList.remove('is-visible'); });
  addEventListener('pointerdown', () => { cible *= .75; });
  addEventListener('pointerup', () => { cible /= .75; });
  Boucle.ajouter(() => {
    if (!visible) return;
    rx = lerp(rx, pointeur.x, .2); ry = lerp(ry, pointeur.y, .2); s = lerp(s, cible, .18);
    anneau.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0) scale(${s.toFixed(3)})`;
  });
}

function initMagnetique() {
  if (!SOURIS.matches || !mouvement()) return;
  let enAttente = false;
  addEventListener('pointermove', () => {
    if (enAttente) return;
    enAttente = true;
    requestAnimationFrame(() => {
      enAttente = false;
      $$('[data-magnetic]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
        const dx = pointeur.x - (r.left + r.width / 2);
        const dy = pointeur.y - (r.top + r.height / 2);
        const zone = Math.max(r.width, r.height) * .7 + 40;
        if (Math.hypot(dx, dy) < zone) {
          el.classList.add('is-magnet');
          el.style.setProperty('--mx', `${(dx * .28).toFixed(1)}px`);
          el.style.setProperty('--my', `${(dy * .34).toFixed(1)}px`);
        } else if (el.classList.contains('is-magnet')) {
          el.classList.remove('is-magnet');
          el.style.setProperty('--mx', '0px');
          el.style.setProperty('--my', '0px');
        }
      });
    });
  }, { passive: true });
}

function initInclinaison() {
  if (!SOURIS.matches || !mouvement()) return;
  gridEl.addEventListener('pointermove', (e) => {
    const carte = e.target.closest('.card');
    if (!carte || MOBILE.matches) return;
    const r = carte.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const force = carte.matches('.card--feature, .card--wide') ? 5 : 8;
    carte.classList.add('is-tilting');
    carte.style.setProperty('--ry', `${((px - .5) * force).toFixed(2)}deg`);
    carte.style.setProperty('--rx', `${((.5 - py) * force).toFixed(2)}deg`);
    carte.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
    carte.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
  });
  gridEl.addEventListener('pointerout', (e) => {
    const carte = e.target.closest('.card');
    if (!carte || carte.contains(e.relatedTarget)) return;
    carte.classList.remove('is-tilting');
    carte.style.setProperty('--rx', '0deg');
    carte.style.setProperty('--ry', '0deg');
  });
}

/* ==========================================================================
   DÉFILEMENT : révélation des sections, chaîne lumineuse, compteurs
   ========================================================================== */
function initRevelation() {
  const sections = $$('.reveal');
  if (!mouvement() || !('IntersectionObserver' in window)) {
    sections.forEach((s) => s.classList.add('is-revealed'));
    lancerCompteurs();
    return;
  }
  document.documentElement.classList.add('reveal-ready');
  const io = new IntersectionObserver((entrees) => entrees.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add('is-revealed'); // uniquement au premier passage
    setTimeout(() => en.target.classList.add('reveal-done'), 1700); // retire le masque (ombres et survols non rognés)
    if (en.target.id === 'apropos') lancerCompteurs();
    io.unobserve(en.target);
  }), { threshold: .1, rootMargin: '0px 0px -6% 0px' });
  sections.forEach((s) => io.observe(s));
}

function lancerCompteurs() {
  $$('[data-count]').forEach((el) => {
    const cible = Number(el.dataset.count);
    el.dataset.n = 0;
    compterVers(el, cible, (n) => String(n), 1600);
  });
}

/** Chaîne lumineuse qui relie les sections ; sa progression suit le défilement. */
function initChaine() {
  const svg = $('#chain');
  const main = $('main');
  const piste = $('.chain__track', svg);
  const halo = $('.chain__halo', svg);
  const ligne = $('.chain__line', svg);
  const tete = $('.chain__head', svg);
  const groupe = $('.chain__nodes', svg);
  let longueur = 0; let debutY = 0; let finY = 1; let noeuds = [];

  function construire() {
    const W = main.clientWidth;
    const H = main.scrollHeight;
    svg.setAttribute('width', W); svg.setAttribute('height', H);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const mobile = W <= 900;
    const conteneur = Math.min(W - 2 * (mobile ? 16 : Math.min(56, W * .04)), 1240);
    const marge = (W - conteneur) / 2;
    const x = mobile ? 7 : Math.max(18, marge / 2);
    const ecart = mobile ? 4 : Math.min(26, marge / 3);
    const sections = $$('main > section:not(.hero)');
    debutY = heroEl.offsetHeight - 40;
    const ys = [debutY, ...sections.map((s) => s.offsetTop + (mobile ? 60 : 110)), H - 30];
    let d = `M${x} ${ys[0]}`;
    for (let i = 1; i < ys.length; i++) {
      const y1 = ys[i - 1]; const y2 = ys[i]; const hh = y2 - y1;
      d += ` C${x + ecart} ${y1 + hh * .35} ${x - ecart} ${y1 + hh * .65} ${x} ${y2}`;
    }
    [piste, halo, ligne].forEach((p) => p.setAttribute('d', d));
    longueur = ligne.getTotalLength();
    [halo, ligne].forEach((p) => { p.style.strokeDasharray = longueur; });
    finY = ys[ys.length - 1];
    groupe.innerHTML = '';
    noeuds = ys.slice(1, -1).map((y) => {
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('class', 'chain__node');
      c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', mobile ? 3.5 : 5);
      groupe.append(c);
      return { el: c, y };
    });
    maj();
  }
  function maj() {
    const repere = scrollY + innerHeight * .6 - (main.getBoundingClientRect().top + scrollY);
    const p = borner((repere - debutY) / (finY - debutY), 0, 1);
    const off = longueur * (1 - p);
    halo.style.strokeDashoffset = off;
    ligne.style.strokeDashoffset = off;
    const pt = ligne.getPointAtLength(longueur * p);
    tete.setAttribute('cx', pt.x); tete.setAttribute('cy', pt.y);
    tete.style.opacity = p > 0 && p < 1 ? 1 : 0;
    noeuds.forEach((n) => n.el.classList.toggle('is-lit', n.y <= repere));
  }
  let attente = false;
  addEventListener('scroll', () => {
    if (attente) return;
    attente = true;
    requestAnimationFrame(() => { attente = false; maj(); });
  }, { passive: true });
  let minuterie;
  new ResizeObserver(() => { clearTimeout(minuterie); minuterie = setTimeout(construire, 120); }).observe(main);
  construire();
}

/* ==========================================================================
   NAVIGATION : header, hamburger, lien actif, capsule mobile
   ========================================================================== */
const headerEl = $('#header');
const burgerEl = $('#burger');
const tabbarEl = $('#tabbar');

function fermerNav() {
  headerEl.classList.remove('nav-open');
  burgerEl.setAttribute('aria-expanded', 'false');
  burgerEl.setAttribute('aria-label', 'Ouvrir la navigation');
  if (!cartEl.classList.contains('is-open') && confirmEl.hidden) document.body.classList.remove('no-scroll');
}
burgerEl.addEventListener('click', () => {
  const ouvert = headerEl.classList.toggle('nav-open');
  burgerEl.setAttribute('aria-expanded', ouvert);
  burgerEl.setAttribute('aria-label', ouvert ? 'Fermer la navigation' : 'Ouvrir la navigation');
  document.body.classList.toggle('no-scroll', ouvert);
});
$$('.nav__link').forEach((a) => a.addEventListener('click', fermerNav));

function allerAuMenu() {
  $('#menu').scrollIntoView({ behavior: mouvement() ? 'smooth' : 'auto' });
  history.replaceState(null, '', '#menu');
}
$$('[data-scroll-menu]').forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault();
  allerAuMenu();
  setTimeout(() => $('.tab[aria-selected="true"]')?.focus({ preventScroll: true }), mouvement() ? 700 : 0);
}));

const majHeader = () => headerEl.classList.toggle('is-scrolled', window.scrollY > 30);
window.addEventListener('scroll', majHeader, { passive: true });
majHeader();

// Lien actif + indicateur de la capsule selon la section visible
const ordreCapsule = { accueil: 0, menu: 1, contact: 3 };
const observer = new IntersectionObserver((entrees) => {
  entrees.forEach((entree) => {
    if (!entree.isIntersecting) return;
    const id = entree.target.id;
    $$('.nav__link').forEach((l) => {
      const actif = l.dataset.section === id;
      l.classList.toggle('is-active', actif);
      if (actif) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
    });
    const i = ordreCapsule[id];
    tabbarEl.classList.toggle('no-active', i === undefined);
    if (i !== undefined) $('.tabbar__indicator', tabbarEl).style.setProperty('--i', i);
    $$('.tabbar__item[data-section]').forEach((l) => l.classList.toggle('is-active', l.dataset.section === id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach((s) => observer.observe(s));

/* ==========================================================================
   CONFIG → page (nom, adresse, horaires, téléphone, WhatsApp, statut)
   ========================================================================== */
function minutes(hhmm) { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; }

function majStatut() {
  const el = $('#open-status');
  if (!el) return;
  try {
    const parts = new Intl.DateTimeFormat('fr-FR', { timeZone: CONFIG.fuseau, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    const maintenant = Number(parts.find((p) => p.type === 'hour').value) * 60 + Number(parts.find((p) => p.type === 'minute').value);
    const o = minutes(CONFIG.horaires.ouverture);
    const f = minutes(CONFIG.horaires.fermeture);
    const ouvert = f <= o ? (maintenant >= o || maintenant < f) : (maintenant >= o && maintenant < f);
    el.textContent = ouvert ? 'Ouvert maintenant' : `Fermé · ouverture à ${formatHeure(CONFIG.horaires.ouverture)}`;
    el.classList.toggle('is-open', ouvert);
    el.classList.toggle('is-closed', !ouvert);
  } catch { el.textContent = `Ouvert ${CONFIG.horaires.jours}`; }
}

function appliquerConfig() {
  $$('[data-cfg]').forEach((el) => { el.textContent = CONFIG[el.dataset.cfg]; });
  $$('[data-cfg-jours]').forEach((el) => { el.textContent = CONFIG.horaires.jours; });
  $$('[data-cfg-horaires]').forEach((el) => {
    el.textContent = `${formatHeure(CONFIG.horaires.ouverture)} – ${formatHeure(CONFIG.horaires.fermeture)}`;
  });
  $$('[data-cfg-tel]').forEach((a) => {
    a.href = `tel:${CONFIG.telephoneLien}`;
    if (a.classList.contains('phone-link')) a.textContent = CONFIG.telephone;
  });
  $$('[data-cfg-whatsapp]').forEach((a) => {
    a.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.messageWhatsApp)}`;
  });
  $$('[data-cfg-maps]').forEach((a) => {
    a.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.adresse)}`;
  });
  $('#year').textContent = new Date().getFullYear();
  majStatut();
  setInterval(majStatut, 60000);
}

// Images qui ne chargent pas : on garde le fond doré au lieu d'une icône cassée
document.addEventListener('error', (e) => {
  if (e.target.tagName === 'IMG') e.target.classList.add('img-failed');
}, true);

// Synchronisation si le panier change dans un autre onglet
window.addEventListener('storage', (e) => {
  if (e.key !== CLE_PANIER) return;
  Object.assign(panier, chargerPanier());
  addressInput.value = panier.adresse;
  radios.forEach((r) => { r.checked = r.value === panier.mode; });
  majMode();
  majPanier();
});

/* ---------- Démarrage ---------- */
appliquerConfig();
renderTabs();
renderMenu();
majMode();
majPanier();
initHero();
initCurseur();
initMagnetique();
initInclinaison();
initRevelation();
initChaine();
