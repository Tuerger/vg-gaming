/* ==========================================================================
   VG.GAMING — Talen & Interactiviteit (script.js)
   1. Meertaligheid: Nederlands (nl), Portugees - Brazilië (pt) en Engels (en)
   2. Random Game Kiezer
   3. "Speel ik ook!" knoppen
   4. Actief menu-item tijdens scrollen
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. Woordenboek voor de 3 talen
   -------------------------------------------------------------------------- */
const vertalingen = {
  // ======================= NEDERLANDS =======================
  nl: {
    html_lang: "nl",
    page_title: "Vincent Greuter | Gaming Zone",
    epic_rl_url: "https://store.epicgames.com/nl/p/rocket-league",
    portrait_alt: "Vincent aan het gamen achter zijn computer",

    nav_home: "Home",
    nav_games: "Mijn Games",
    nav_about: "Over mij",
    nav_contact: "Contact",

    hero_badge: "Welkom in mijn gaming wereld",
    hero_title: 'HEY, IK BEN<br><span class="accent">VINCENT.</span>',
    hero_lead:
      "Welkom in mijn gaming zone! Ik ben Vincent Greuter en ik hou van gamen. Hier ontdek je mijn drie favoriete games: <strong>Rocket League</strong>, <strong>Fortnite</strong> en <strong>Roblox</strong>.",
    hero_btn_games: "Ontdek mijn games ↓",
    hero_btn_contact: "Stuur een bericht ✉️",
    install_app_btn: "📲 Installeer App",
    stat_favs: "Favoriete games",
    stat_setup: "Mijn gaming setup",
    stat_fun: "Zin in actie & fun",
    portrait_title: "VINCENT • GAMER",
    portrait_sub: "Klaar om te spelen ⚡",

    games_eyebrow: "Mijn top 3",
    games_title: 'FAVORIETE <span class="accent">GAMES</span>',
    games_intro: "Dit zijn de games waar ik graag tijd in steek. Welke speel jij ook?",
    random_btn: "🎲 Kies een game voor nu",
    picker_prefix: "Tip voor nu",

    rl_rank: "#1 Favoriet",
    rl_tag1: "Auto-voetbal",
    rl_tag2: "Teamwork",
    rl_desc:
      "Voetbal, maar dan met razendsnelle auto's! Goals maken, door de lucht vliegen en slim samenwerken met je team.",
    rl_download: "⬇ Download (Epic)",

    fn_rank: "#2 Favoriet",
    fn_tag1: "Battle Royale",
    fn_tag2: "Actie",
    fn_desc:
      "Actie, spanning en elke match weer een nieuw avontuur op het eiland. Tijd om te strijden voor een Victory Royale!",
    fn_download: "⬇ Download game",

    rb_rank: "#3 Favoriet",
    rb_tag1: "Avontuur",
    rb_tag2: "Creatief",
    rb_desc:
      "Ontelbaar veel werelden en mini-games om te ontdekken, samen met vrienden te spelen en zelf te bouwen.",
    rb_download: "⬇ Download Roblox",

    website_btn: "🌐 Website ↗",
    free_to_play: "Gratis te spelen",
    vote_default: "👍 Speel ik ook?",
    vote_active: "🔥 Speel ik ook!",

    about_eyebrow: "Leer mij kennen",
    about_title: 'OVER <span class="accent">MIJ</span>',
    about_p1:
      "Hoi! Ik ben <strong>Vincent Greuter</strong>. Gamen is een van mijn favoriete bezigheden. Of ik nu een doelpunt scoor in Rocket League, een potje Fortnite speel of nieuwe avonturen beleef in Roblox: ik heb altijd zin in een nieuwe uitdaging!",
    about_p2:
      "Het leukste aan gamen vind ik de afwisseling tussen snelle actie, samenwerken en steeds nieuwe werelden ontdekken achter mijn PC.",

    hl1_title: "Goals & Stunts",
    hl1_desc: "Met volle boost over het veld racen voor de winnende treffer.",
    hl2_title: "Victory Royale",
    hl2_desc: "Slim spelen, snel reageren en tot het laatste moment scherp blijven.",
    hl3_title: "Nieuwe Werelden",
    hl3_desc: "Altijd op zoek naar leuke games, challenges en creatieve maps.",
    hl4_title: "PC Gaming",
    hl4_desc: "Achter mijn eigen scherm en toetsenbord klaar voor de volgende match.",

    tips_title: '🎮 Game Tips van <span class="accent">Vincent</span>',
    tips_intro:
      "Welkom op mijn website! Hier deel ik mijn beste tips voor Rocket League, Fortnite en Roblox!",
    tip_rl_desc:
      "Rocket League is voetbal, maar dan met supersnelle auto's! Je kunt racen, springen en geweldige goals maken.",
    tip_rl_callout:
      "💡 <strong>Mijn tip:</strong> Oefen met vliegen en probeer de bal goed te raken. Zo word je steeds beter!",
    tip_fn_desc:
      "Fortnite is een spannend spel waarin je tegen andere spelers strijdt om als laatste over te blijven.",
    tip_fn_callout:
      "💡 <strong>Mijn tip:</strong> Blijf bewegen, verzamel goede wapens en zoek dekking. Zo maak je meer kans op een Victory Royale!",
    tip_rb_desc:
      "In Roblox kun je duizenden verschillende games spelen, van spannende avonturen tot obby's en races!",
    tip_rb_callout:
      "💡 <strong>Mijn tip:</strong> Probeer verschillende games uit en speel samen met vrienden. Zo ontdek je de leukste spellen!",
    tip_download: "⬇ Download",
    tip_site: "🌐 Officiële site ↗",
    vid_rl_badge: "🎬 Video: Leren vliegen",
    vid_fn_badge: "🎬 Video: Pro Fight Tips",
    vid_rb_badge: "🎬 Video: Obby Tricks",

    tips_outro_title: "🔥 Veel gameplezier!",
    tips_outro_desc:
      "Dit waren mijn tips! Blijf oefenen, ontdek nieuwe trucs en word een echte pro!",
    tips_signature: "Groetjes, Vincent 🎮",

    contact_eyebrow: "Laat iets horen",
    contact_title: 'STUUR EEN <span class="accent">BERICHTJE</span>',
    contact_intro:
      "Heb je zelf een goede game-tip, wil je laten weten welke game jij speelt, of gewoon even hoi zeggen? Laat hier een berichtje voor mij achter!",
    form_name_label: "Jouw naam",
    form_name_placeholder: "Bijv. Sem",
    form_email_label: "Jouw e-mailadres",
    form_email_placeholder: "naam@voorbeeld.nl",
    form_game_label: "Welke game speel jij het liefst?",
    form_game_other: "🎮 Een andere game",
    form_msg_label: "Jouw berichtje",
    form_msg_placeholder: "Schrijf hier je bericht of game-tip...",
    form_submit: "🚀 Verstuur bericht",
    form_sending: "⏳ Bezig met versturen...",
    form_success: "✅ Bedankt voor je berichtje! Vincent heeft hem ontvangen.",
    form_error: "❌ Oeps, het versturen lukte niet. Probeer het later nog eens.",
    form_setup_needed:
      "ℹ️ Bijna klaar! Vul in index.html nog je eigen Formspree-ID in om berichten te ontvangen.",

    footer_copy: "© 2026 Vincent Greuter • Gemaakt voor gamers 🎮",
    footer_top: "Terug naar boven ↑",

    random_tips: {
      "rocket-league": "Tijd om het veld op te vliegen en een mooie aerial goal te scoren! 🚗💨",
      fortnite: "Drop uit de Battle Bus en ga vol voor die Victory Royale! ⚡🏆",
      roblox: "Ontdek vandaag een gloednieuwe wereld of bouw zelf iets vets! 🧱✨"
    }
  },

  // ======================= PORTUGEES (BRAZILIË) =======================
  pt: {
    html_lang: "pt-BR",
    page_title: "Vincent Greuter | Zona Gamer",
    epic_rl_url: "https://store.epicgames.com/pt-BR/p/rocket-league",
    portrait_alt: "Vincent jogando no computador",

    nav_home: "Início",
    nav_games: "Meus Jogos",
    nav_about: "Sobre mim",
    nav_contact: "Contato",

    hero_badge: "Bem-vindo ao meu mundo gamer",
    hero_title: 'OI, EU SOU O<br><span class="accent">VINCENT.</span>',
    hero_lead:
      "Bem-vindo à minha zona gamer! Eu sou Vincent Greuter e adoro jogar videogame. Aqui você vai conhecer os meus três jogos favoritos: <strong>Rocket League</strong>, <strong>Fortnite</strong> e <strong>Roblox</strong>.",
    hero_btn_games: "Conheça meus jogos ↓",
    hero_btn_contact: "Enviar mensagem ✉️",
    install_app_btn: "📲 Instalar App",
    stat_favs: "Jogos favoritos",
    stat_setup: "Meu setup gamer",
    stat_fun: "Ação e diversão",
    portrait_title: "VINCENT • GAMER",
    portrait_sub: "Pronto para jogar ⚡",

    games_eyebrow: "Meu top 3",
    games_title: 'JOGOS <span class="accent">FAVORITOS</span>',
    games_intro: "Estes são os jogos que eu mais gosto de jogar. Qual deles você também joga?",
    random_btn: "🎲 Escolher um jogo agora",
    picker_prefix: "Dica para agora",

    rl_rank: "#1 Favorito",
    rl_tag1: "Futebol de carros",
    rl_tag2: "Trabalho em equipe",
    rl_desc:
      "Futebol, mas com carros supervelozes! Marque golaços, voe pela arena e jogue em equipe para vencer.",
    rl_download: "⬇ Baixar (Epic)",

    fn_rank: "#2 Favorito",
    fn_tag1: "Battle Royale",
    fn_tag2: "Ação",
    fn_desc:
      "Muita ação, adrenalina e uma nova aventura a cada partida na ilha. Hora de conquistar a Vitória Royale!",
    fn_download: "⬇ Baixar jogo",

    rb_rank: "#3 Favorito",
    rb_tag1: "Aventura",
    rb_tag2: "Criativo",
    rb_desc:
      "Milhares de mundos e minigames incríveis para explorar, jogar com os amigos e criar suas próprias ideias.",
    rb_download: "⬇ Baixar Roblox",

    website_btn: "🌐 Site oficial ↗",
    free_to_play: "Grátis para jogar",
    vote_default: "👍 Eu também jogo?",
    vote_active: "🔥 Eu também jogo!",

    about_eyebrow: "Conheça mais sobre mim",
    about_title: 'SOBRE <span class="accent">MIM</span>',
    about_p1:
      "Oi! Eu sou o <strong>Vincent Greuter</strong>. Jogar é um dos meus passatempos favoritos. Seja marcando um gol no Rocket League, jogando uma partida de Fortnite ou vivendo novas aventuras no Roblox: estou sempre pronto para um novo desafio!",
    about_p2:
      "O que eu mais gosto nos jogos é a mistura de ação rápida, trabalho em equipe e a chance de descobrir novos mundos no meu PC.",

    hl1_title: "Gols & Manobras",
    hl1_desc: "Acelerando com turbo máximo pelo campo para marcar o gol da vitória.",
    hl2_title: "Vitória Royale",
    hl2_desc: "Jogando com estratégia, reflexos rápidos e foco até o último segundo.",
    hl3_title: "Novos Mundos",
    hl3_desc: "Sempre procurando jogos divertidos, desafios e mapas criativos.",
    hl4_title: "PC Gamer",
    hl4_desc: "Na frente da minha tela e teclado, pronto para a próxima partida.",

    tips_title: '🎮 Dicas de Jogos do <span class="accent">Vincent</span>',
    tips_intro:
      "Bem-vindo ao meu site! Aqui eu compartilho minhas melhores dicas para Rocket League, Fortnite e Roblox!",
    tip_rl_desc:
      "Rocket League é futebol, só que com carros supervelozes! Você pode correr, pular e marcar gols incríveis.",
    tip_rl_callout:
      "💡 <strong>Minha dica:</strong> Treine os voos e tente acertar a bola no tempo certo. Assim você vai ficar cada vez melhor!",
    tip_fn_desc:
      "Fortnite é um jogo emocionante em que você enfrenta outros jogadores para ser o último sobrevivente.",
    tip_fn_callout:
      "💡 <strong>Minha dica:</strong> Continue se movimentando, pegue boas armas e procure cobertura. Assim você tem muito mais chance de conseguir uma Vitória Royale!",
    tip_rb_desc:
      "No Roblox você pode jogar milhares de jogos diferentes, desde aventuras emocionantes até obbys e corridas!",
    tip_rb_callout:
      "💡 <strong>Minha dica:</strong> Experimente vários jogos diferentes e jogue junto com seus amigos. Assim você descobre os jogos mais legais!",
    tip_download: "⬇ Baixar",
    tip_site: "🌐 Site oficial ↗",
    vid_rl_badge: "🎬 Vídeo: Aprender a voar",
    vid_fn_badge: "🎬 Vídeo: Dicas de combate",
    vid_rb_badge: "🎬 Vídeo: Truques de Obby",

    tips_outro_title: "🔥 Bom divertimento!",
    tips_outro_desc:
      "Essas foram as minhas dicas! Continue treinando, descubra novos truques e vire um verdadeiro pro!",
    tips_signature: "Um abraço, Vincent 🎮",

    contact_eyebrow: "Fale comigo",
    contact_title: 'DEIXE UMA <span class="accent">MENSAGEM</span>',
    contact_intro:
      "Tem uma boa dica de jogo, quer contar qual jogo você curte ou só mandar um oi? Deixe uma mensagem para mim aqui!",
    form_name_label: "Seu nome",
    form_name_placeholder: "Ex.: Lucas",
    form_email_label: "Seu e-mail",
    form_email_placeholder: "nome@exemplo.com",
    form_game_label: "Qual jogo você mais gosta de jogar?",
    form_game_other: "🎮 Outro jogo",
    form_msg_label: "Sua mensagem",
    form_msg_placeholder: "Escreva aqui sua mensagem ou dica de jogo...",
    form_submit: "🚀 Enviar mensagem",
    form_sending: "⏳ Enviando...",
    form_success: "✅ Obrigado pela mensagem! O Vincent recebeu seu recado.",
    form_error: "❌ Ops, não foi possível enviar. Tente novamente mais tarde.",
    form_setup_needed:
      "ℹ️ Quase pronto! Adicione seu código do Formspree no index.html para receber mensagens.",

    footer_copy: "© 2026 Vincent Greuter • Feito para gamers 🎮",
    footer_top: "Voltar ao topo ↑",

    random_tips: {
      "rocket-league": "Hora de voar pela arena e marcar um golaço aéreo! 🚗💨",
      fortnite: "Salte do Ônibus de Batalha e vá com tudo buscar a Vitória Royale! ⚡🏆",
      roblox: "Explore um mundo novinho hoje ou construa algo incrível! 🧱✨"
    }
  },

  // ======================= ENGELS =======================
  en: {
    html_lang: "en",
    page_title: "Vincent Greuter | Gaming Zone",
    epic_rl_url: "https://store.epicgames.com/en-US/p/rocket-league",
    portrait_alt: "Vincent gaming at his computer",

    nav_home: "Home",
    nav_games: "My Games",
    nav_about: "About me",
    nav_contact: "Contact",

    hero_badge: "Welcome to my gaming world",
    hero_title: 'HEY, I AM<br><span class="accent">VINCENT.</span>',
    hero_lead:
      "Welcome to my gaming zone! I'm Vincent Greuter and I love gaming. Here you can check out my top three favorite games: <strong>Rocket League</strong>, <strong>Fortnite</strong>, and <strong>Roblox</strong>.",
    hero_btn_games: "Explore my games ↓",
    hero_btn_contact: "Send a message ✉️",
    install_app_btn: "📲 Install App",
    stat_favs: "Favorite games",
    stat_setup: "My gaming setup",
    stat_fun: "Ready for action & fun",
    portrait_title: "VINCENT • GAMER",
    portrait_sub: "Ready to play ⚡",

    games_eyebrow: "My top 3",
    games_title: 'FAVORITE <span class="accent">GAMES</span>',
    games_intro: "These are the games I love spending time on. Which ones do you play too?",
    random_btn: "🎲 Pick a game for now",
    picker_prefix: "Pick for right now",

    rl_rank: "#1 Favorite",
    rl_tag1: "Car soccer",
    rl_tag2: "Teamwork",
    rl_desc:
      "Soccer, powered by rocket-fast cars! Score awesome goals, fly through the air, and team up for the win.",
    rl_download: "⬇ Download (Epic)",

    fn_rank: "#2 Favorite",
    fn_tag1: "Battle Royale",
    fn_tag2: "Action",
    fn_desc:
      "Fast action, excitement, and a brand-new adventure every match on the island. Time to go for a Victory Royale!",
    fn_download: "⬇ Download game",

    rb_rank: "#3 Favorite",
    rb_tag1: "Adventure",
    rb_tag2: "Creative",
    rb_desc:
      "Countless worlds and mini-games to explore, play together with friends, and build your own creations.",
    rb_download: "⬇ Download Roblox",

    website_btn: "🌐 Website ↗",
    free_to_play: "Free to play",
    vote_default: "👍 I play this too?",
    vote_active: "🔥 I play this too!",

    about_eyebrow: "Get to know me",
    about_title: 'ABOUT <span class="accent">ME</span>',
    about_p1:
      "Hi! I'm <strong>Vincent Greuter</strong>. Gaming is one of my favorite things to do. Whether I'm scoring a goal in Rocket League, playing a match of Fortnite, or going on new adventures in Roblox: I'm always up for a new challenge!",
    about_p2:
      "My favorite part about gaming is mixing fast-paced action, teamwork, and discovering cool new worlds on my PC.",

    hl1_title: "Goals & Stunts",
    hl1_desc: "Racing across the pitch at full boost to score the winning goal.",
    hl2_title: "Victory Royale",
    hl2_desc: "Playing smart, reacting fast, and staying sharp until the very end.",
    hl3_title: "New Worlds",
    hl3_desc: "Always looking for fun games, exciting challenges, and creative maps.",
    hl4_title: "PC Gaming",
    hl4_desc: "Behind my monitor and keyboard, ready for the next match.",

    tips_title: '🎮 Gaming Tips by <span class="accent">Vincent</span>',
    tips_intro:
      "Welcome to my website! Here I share my best tips for Rocket League, Fortnite, and Roblox!",
    tip_rl_desc:
      "Rocket League is soccer, but with super-fast cars! You can race, jump, and score amazing goals.",
    tip_rl_callout:
      "💡 <strong>My tip:</strong> Practice flying and work on hitting the ball cleanly. That way you'll keep getting better!",
    tip_fn_desc:
      "Fortnite is an exciting game where you battle against other players to be the last one standing.",
    tip_fn_callout:
      "💡 <strong>My tip:</strong> Keep moving, collect good weapons, and find cover. That gives you a much better shot at a Victory Royale!",
    tip_rb_desc:
      "In Roblox you can play thousands of different games, from exciting adventures to obbies and races!",
    tip_rb_callout:
      "💡 <strong>My tip:</strong> Try out lots of different games and play together with friends. That's how you discover the best ones!",
    tip_download: "⬇ Download",
    tip_site: "🌐 Official site ↗",
    vid_rl_badge: "🎬 Video: Learn to Aerial",
    vid_fn_badge: "🎬 Video: Pro Fight Tips",
    vid_rb_badge: "🎬 Video: Obby Tricks",

    tips_outro_title: "🔥 Have fun gaming!",
    tips_outro_desc:
      "Those were my tips! Keep practicing, learn new tricks, and become a real pro!",
    tips_signature: "Cheers, Vincent 🎮",

    contact_eyebrow: "Get in touch",
    contact_title: 'LEAVE A <span class="accent">MESSAGE</span>',
    contact_intro:
      "Got a cool gaming tip, want to share which game you play, or just want to say hi? Leave me a message right here!",
    form_name_label: "Your name",
    form_name_placeholder: "E.g. Alex",
    form_email_label: "Your email address",
    form_email_placeholder: "name@example.com",
    form_game_label: "Which game do you like playing most?",
    form_game_other: "🎮 Another game",
    form_msg_label: "Your message",
    form_msg_placeholder: "Write your message or gaming tip here...",
    form_submit: "🚀 Send message",
    form_sending: "⏳ Sending...",
    form_success: "✅ Thanks for your message! Vincent received it.",
    form_error: "❌ Oops, something went wrong. Please try again later.",
    form_setup_needed:
      "ℹ️ Almost ready! Add your Formspree ID in index.html to receive messages.",

    footer_copy: "© 2026 Vincent Greuter • Made for gaming 🎮",
    footer_top: "Back to top ↑",

    random_tips: {
      "rocket-league": "Time to take off and score an awesome aerial goal! 🚗💨",
      fortnite: "Drop from the Battle Bus and go all-in for that Victory Royale! ⚡🏆",
      roblox: "Explore a brand-new world today or build something awesome! 🧱✨"
    }
  }
};

/* --------------------------------------------------------------------------
   2. Taal-dropdown & Mobiel Hamburgermenu
   -------------------------------------------------------------------------- */
const LANG_STORAGE_KEY = "vg_gaming_language";
const VOTE_STORAGE_KEY = "vg_gaming_chosen_games";

const langDropdown = document.getElementById("lang-dropdown");
const langTrigger = document.getElementById("lang-trigger");
const langOptions = document.querySelectorAll(".lang-option");
const currentFlag = document.getElementById("current-flag");
const currentLangCode = document.getElementById("current-lang-code");

const hamburgerBtn = document.getElementById("hamburger-btn");
const mobileMenu = document.getElementById("mobile-menu");

const voteButtons = document.querySelectorAll(".vote-btn");
const portraitImg = document.getElementById("portrait-img");
const rlDownloadLinks = document.querySelectorAll(".rl-download-link");

let huidigeTaal = laadOpgeslagenWaarde(LANG_STORAGE_KEY, "nl");
if (!vertalingen[huidigeTaal]) {
  huidigeTaal = "nl";
}

let laatstGekozenRandomGame = null;
let gekozenGames = laadOpgeslagenLijst(VOTE_STORAGE_KEY);

// Hulpfuncties om dropdown en hamburgermenu netjes te openen/sluiten
function sluitTaalDropdown() {
  if (!langDropdown || !langTrigger) return;
  langDropdown.classList.remove("open");
  langTrigger.setAttribute("aria-expanded", "false");
}

function sluitHamburgerMenu() {
  if (!hamburgerBtn || !mobileMenu) return;
  hamburgerBtn.classList.remove("open");
  mobileMenu.classList.remove("open");
  hamburgerBtn.setAttribute("aria-expanded", "false");
}

if (langTrigger && langDropdown) {
  langTrigger.addEventListener("click", (event) => {
    event.stopPropagation();
    const wordtOpen = !langDropdown.classList.contains("open");
    sluitHamburgerMenu();
    langDropdown.classList.toggle("open", wordtOpen);
    langTrigger.setAttribute("aria-expanded", String(wordtOpen));
  });
}

if (hamburgerBtn && mobileMenu) {
  hamburgerBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const wordtOpen = !mobileMenu.classList.contains("open");
    sluitTaalDropdown();
    hamburgerBtn.classList.toggle("open", wordtOpen);
    mobileMenu.classList.toggle("open", wordtOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(wordtOpen));
  });

  // Sluit het mobiele menu zodra er op een menu-item wordt getikt
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      sluitHamburgerMenu();
    });
  });
}

// Sluit openstaande menu's wanneer je ergens buiten klikt of op Escape drukt
document.addEventListener("click", (event) => {
  if (langDropdown && !langDropdown.contains(event.target)) {
    sluitTaalDropdown();
  }
  if (
    mobileMenu &&
    hamburgerBtn &&
    !mobileMenu.contains(event.target) &&
    !hamburgerBtn.contains(event.target)
  ) {
    sluitHamburgerMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    sluitTaalDropdown();
    sluitHamburgerMenu();
  }
});

function stelTaalIn(taalCode) {
  const woorden = vertalingen[taalCode];
  if (!woorden) return;

  huidigeTaal = taalCode;
  slaWaardeOp(LANG_STORAGE_KEY, taalCode);

  // Pas <html lang="..."> en paginatitel aan
  document.documentElement.lang = woorden.html_lang;
  document.title = woorden.page_title;

  if (portraitImg) {
    portraitImg.alt = woorden.portrait_alt;
  }

  // Pas de Epic Games Store link voor Rocket League aan op de taal
  rlDownloadLinks.forEach((link) => {
    link.href = woorden.epic_rl_url;
  });

  // Vertaal alle gewone tekst-elementen (data-i18n)
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const sleutel = el.dataset.i18n;
    if (woorden[sleutel]) {
      el.textContent = woorden[sleutel];
    }
  });

  // Vertaal tekst-elementen met opmaak zoals <strong> of <span class="accent">
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const sleutel = el.dataset.i18nHtml;
    if (woorden[sleutel]) {
      el.innerHTML = woorden[sleutel];
    }
  });

  // Vertaal placeholders in het contactformulier
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const sleutel = el.dataset.i18nPlaceholder;
    if (woorden[sleutel]) {
      el.placeholder = woorden[sleutel];
    }
  });

  // Werk de actieve optie én het vlaggetje op de dropdown-knop bij
  langOptions.forEach((optie) => {
    const isActief = optie.dataset.lang === taalCode;
    optie.classList.toggle("active", isActief);

    if (isActief) {
      const svgVlag = optie.querySelector("svg");
      if (svgVlag && currentFlag) {
        currentFlag.innerHTML = svgVlag.outerHTML;
      }
      if (currentLangCode) {
        currentLangCode.textContent = optie.dataset.code;
      }
    }
  });

  // Werk de "Speel ik ook!" knoppen bij in de gekozen taal
  voteButtons.forEach((button) => {
    const isGekozen = gekozenGames.includes(button.dataset.vote);
    markeerVoteKnop(button, isGekozen);
  });

  // Als de Random Game Kiezer al open stond, vertaal die balk ook meteen mee
  if (laatstGekozenRandomGame) {
    toonRandomGameTip(laatstGekozenRandomGame);
  }
}

langOptions.forEach((optie) => {
  optie.addEventListener("click", () => {
    stelTaalIn(optie.dataset.lang);
    sluitTaalDropdown();
  });
});

/* --------------------------------------------------------------------------
   3. Random Game Kiezer
   -------------------------------------------------------------------------- */
const randomGameButton = document.getElementById("random-game-btn");
const pickerBanner = document.getElementById("picker-banner");
const pickerText = document.getElementById("picker-text");
const gameCards = document.querySelectorAll(".game-card");

const gameLijst = [
  { id: "rocket-league", naam: "Rocket League" },
  { id: "fortnite", naam: "Fortnite" },
  { id: "roblox", naam: "Roblox" }
];

function toonRandomGameTip(game) {
  const woorden = vertalingen[huidigeTaal];
  const tipTekst = woorden.random_tips[game.id];

  pickerText.innerHTML = `🎲 <strong>${woorden.picker_prefix}: ${game.naam}</strong> — ${tipTekst}`;
  pickerBanner.classList.add("visible");
}

if (randomGameButton) {
  randomGameButton.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * gameLijst.length);
    const gekozenGame = gameLijst[randomIndex];
    laatstGekozenRandomGame = gekozenGame;

    gameCards.forEach((card) => {
      card.classList.toggle("highlighted", card.dataset.game === gekozenGame.id);
    });

    toonRandomGameTip(gekozenGame);
  });
}

/* --------------------------------------------------------------------------
   4. "Speel ik ook!" knoppen
   -------------------------------------------------------------------------- */
function markeerVoteKnop(button, isActief) {
  const woorden = vertalingen[huidigeTaal];
  button.classList.toggle("voted", isActief);
  button.setAttribute("aria-pressed", String(isActief));
  button.textContent = isActief ? woorden.vote_active : woorden.vote_default;
}

voteButtons.forEach((button) => {
  const gameId = button.dataset.vote;

  button.addEventListener("click", () => {
    if (gekozenGames.includes(gameId)) {
      gekozenGames = gekozenGames.filter((id) => id !== gameId);
      markeerVoteKnop(button, false);
    } else {
      gekozenGames.push(gameId);
      markeerVoteKnop(button, true);
    }

    slaWaardeOp(VOTE_STORAGE_KEY, JSON.stringify(gekozenGames));
  });
});

/* --------------------------------------------------------------------------
   5. Markeer het actieve menu-item tijdens het scrollen
   -------------------------------------------------------------------------- */
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let huidigeSectie = "home";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 130;
    if (window.scrollY >= sectionTop) {
      huidigeSectie = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    const hoortBijSectie = link.getAttribute("href") === `#${huidigeSectie}`;
    link.classList.toggle("active", hoortBijSectie);
  });
});

/* --------------------------------------------------------------------------
   6. Hulpfuncties voor opslaan in de browser (localStorage)
   -------------------------------------------------------------------------- */
function laadOpgeslagenWaarde(key, standaard) {
  try {
    return localStorage.getItem(key) || standaard;
  } catch {
    return standaard;
  }
}

function laadOpgeslagenLijst(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

function slaWaardeOp(key, waarde) {
  try {
    localStorage.setItem(key, waarde);
  } catch {
    // Niks doen als opslaan geblokkeerd is
  }
}

// Start de website direct in de laatst gekozen taal (standaard Nederlands)
stelTaalIn(huidigeTaal);

/* --------------------------------------------------------------------------
   7. Formspree Contactformulier (Versturen zonder de pagina te verlaten)
   -------------------------------------------------------------------------- */
const contactForm = document.getElementById("contact-form");
const submitBtn = document.getElementById("submit-btn");
const formStatus = document.getElementById("form-status");

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const woorden = vertalingen[huidigeTaal];
    const endpoint = contactForm.getAttribute("action");

    // Controleer of de Formspree-ID al is ingevuld in index.html
    if (!endpoint || endpoint.includes("JOUW_FORMSPREE_ID")) {
      formStatus.className = "form-status error";
      formStatus.textContent = woorden.form_setup_needed;
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = woorden.form_sending;
    formStatus.className = "form-status";
    formStatus.textContent = "";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(contactForm),
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {
        contactForm.reset();
        formStatus.className = "form-status success";
        formStatus.textContent = woorden.form_success;
      } else {
        formStatus.className = "form-status error";
        formStatus.textContent = woorden.form_error;
      }
    } catch {
      formStatus.className = "form-status error";
      formStatus.textContent = woorden.form_error;
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span data-i18n="form_submit">${woorden.form_submit}</span>`;
    }
  });
}

/* --------------------------------------------------------------------------
   8. Progressive Web App (Installable website & Service Worker)
   -------------------------------------------------------------------------- */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // Service Worker werkt zodra de site via HTTPS (zoals Netlify) of localhost draait
    });
  });
}

let installPromptEvent = null;
const installAppBtn = document.getElementById("install-app-btn");

window.addEventListener("beforeinstallprompt", (event) => {
  // Bewaar het installatie-event zodat onze eigen knop het venster kan openen
  event.preventDefault();
  installPromptEvent = event;

  if (installAppBtn) {
    installAppBtn.classList.add("available");
  }
});

if (installAppBtn) {
  installAppBtn.addEventListener("click", async () => {
    if (!installPromptEvent) return;

    installPromptEvent.prompt();
    await installPromptEvent.userChoice;

    installPromptEvent = null;
    installAppBtn.classList.remove("available");
  });
}

window.addEventListener("appinstalled", () => {
  installPromptEvent = null;
  if (installAppBtn) {
    installAppBtn.classList.remove("available");
  }
});

/* --------------------------------------------------------------------------
   9. Interactieve Video-spelers bij Game Tips & Scroll-animaties
   -------------------------------------------------------------------------- */
const videoButtons = document.querySelectorAll(".tip-video");

videoButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const videoId = btn.dataset.videoId;
    if (!videoId) return;

    const frameWrapper = document.createElement("div");
    frameWrapper.className = "tip-video-frame";

    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
    iframe.title = "YouTube gaming tutorial";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;

    frameWrapper.appendChild(iframe);
    btn.replaceWith(frameWrapper);
  });
});

// Laat kaarten vloeiend in beeld schuiven tijdens het scrollen
const revealItems = document.querySelectorAll(
  ".game-card, .highlight-box, .tip-card, .tips-outro, .contact-form"
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => {
    item.classList.add("reveal-on-scroll");
    revealObserver.observe(item);
  });
}
