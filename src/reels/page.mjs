// Static HTML is checked in for both entry points used by the existing VPS.
// Run `node src/reels/page.mjs` after editing the markup, stylesheet or script.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const dir = fileURLToPath(new URL("../../public/reels/", import.meta.url));
const url = "https://egordigital.site/reels/";
const bot = "https://t.me/Egordigital_video_bot";
const title = "Сайт с ИИ и ИИ-двойник для Reels — два бесплатных гайда | Егор × Codex";
const description = "Собери сайт с приёмом заявок в Telegram или создай своего ИИ-двойника для Reels. Два бесплатных PDF от Егора и Codex с примерами, промптами и шаблоном сайта.";
function version(file) {
  const data = readFileSync(resolve(dir, file));
  const content = /\.(css|js)$/.test(file) ? data.toString("utf8").replaceAll("\r\n", "\n") : data;
  return createHash("sha256").update(content).digest("hex").slice(0, 12);
}

const icons = {
  plane: '<path fill="currentColor" stroke="none" d="M21.99 3.42c.51.35.41 1.13.33 1.72l-2.86 14.57c-.2 1.03-.8 1.29-1.63.79l-6.63-4.89c-.76-.58-.71-1.06-.2-1.54l7.09-6.42c.55-.53.1-.69-.42-.35L8.9 12.84c-.67.39-1.26.57-2.05.33l-4.46-1.4c-1.01-.39-.98-1.04.16-1.5 5.89-2.46 11.78-4.9 17.71-7.05.67-.21 1.31-.13 1.73.2Z"/>',
  down: '<path d="M12 3v17m-7-7 7 7 7-7"/>',
  arrow: '<path d="M5 19 19 5M6.5 5H19v12.5"/>',
  left: '<path d="m14.5 5-7 7 7 7"/>',
  right: '<path d="m9.5 5 7 7-7 7"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  menu: '<path d="M3 7h18M3 17h18"/>',
  book: '<path d="M12 6c-3-2-6-2.3-10-1.4v14C6 17.7 9 18 12 20c3-2 6-2.3 10-1.4v-14C18 3.7 15 4 12 6Zm0 0v14"/>',
  file: '<path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm7 0v6h6M8 12h7m-7 4h5"/>',
  gift: '<path d="M2 8h20v5H2zM4 13v8h16v-8M12 8v13m0-13c-2.5 0-7 0-7-3.4A2.6 2.6 0 0 1 7.7 2C10.6 2 12 8 12 8Zm0 0c2.5 0 7 0 7-3.4A2.6 2.6 0 0 0 16.3 2C13.4 2 12 8 12 8Z"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.7" cy="6.4" r="1.2" fill="currentColor" stroke="none"/>',
};
const icon = name => `<svg class="icon ${name}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const brand = `<a class="brand" href="#top" aria-label="Digital Tools by Egor, в начало"><img src="/assets/images/egor-digital-e.webp" alt="" width="43" height="43" decoding="async"><span><b>Digital Tools by&nbsp;Egor</b><small>Сайты · CRM · Автоматизация</small></span></a>`;
const guides = [
  {
    key: "site", name: "Как создать сайт с ИИ", focus: "сайт с ИИ",
    copy: "На примере кофейни соберёшь страницу, подключишь заявки в Telegram и опубликуешь сайт.",
    bonus: "Шаблон сайта и 5 промптов",
  },
  {
    key: "twin", name: "Как создать своего ИИ-двойника", focus: "ИИ-двойника",
    copy: "Оживишь свой портрет в HeyGen, запишешь голос и смонтируешь первый Reels на 12 секунд.",
    bonus: "3 сценария и 5 промптов",
  },
];
const questions = [
  ["Можно забрать оба гайда бесплатно?", "Да. Выбери один гайд, а под полученным PDF нажми кнопку второго. Подписка на канал и оплата не нужны."],
  ["Как получить PDF и бонусы?", "Нажми «Забрать гайд». В Telegram нажми «Старт», если бот попросит. Он пришлёт PDF, а под ним будет кнопка с шаблоном или сценариями. Если открылось общее меню, выбери нужный гайд."],
  ["Что понадобится для первого сайта?", "Компьютер, браузер и чат с ИИ, который умеет писать код. Можно начать с готового шаблона кофейни и подставить свои данные. В гайде покажем, как это сделать."],
  ["Нужно ли снимать себя на видео?", "Для первого ролика хватит портрета и записи голоса. Если хочешь передать ещё и свои жесты, понадобится короткое видео. Оба способа есть в гайде. Перед генерацией проверь стоимость в HeyGen, часть функций может быть платной."],
];
const telegram = (label, style, placement, key = "") =>
  `<a class="action ${style}" data-bot="${placement}" href="${bot}?start=${key ? "guide_" + key : "site"}" target="_blank" rel="noopener noreferrer">${icon("plane")}${label}</a>`;

function card({ key, name, focus, copy, bonus }) {
  return `<article class="guide ${key}" data-key="${key}" aria-labelledby="${key}-title">
        <div class="guide-text">
          <p class="format">${icon("file")} PDF <i></i> 8 страниц</p>
          <h3 id="${key}-title" aria-label="${name}">Как создать<br><em>${focus}</em></h3>
          <p class="guide-description">${copy}</p>
        </div>
        <a class="book-cover" href="/reels/media/${key}-1.webp" data-preview aria-label="Полистать гайд «${name}»">
          <img src="/reels/media/${key}-1.webp" alt="Обложка «${name}»" width="830" height="1402" decoding="async">
        </a>
        <p class="bonus">${icon("gift")}${bonus}</p>
        <div class="guide-actions">
          ${telegram("Забрать гайд","filled",key,key)}
          <button type="button" class="link" data-preview hidden aria-label="Полистать «${name}»">${icon("book")}Полистать</button>
        </div>
      </article>`;
}

export function render() {
  return `<!doctype html>
<!-- Generated from src/reels/page.mjs. -->
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${url}">
  <meta name="theme-color" content="#070e23">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="ru_RU">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${url}media/share.jpg?v=${version("media/share.jpg")}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Егор и синий Codex читают книгу. Бесплатные гайды по созданию сайта и ИИ-двойника">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon-32.png" type="image/png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="preload" href="/reels/media/manrope.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/reels/guides.css?v=${version("guides.css")}">
  <script defer src="/reels/guides.js?v=${version("guides.js")}"></script>
</head>
<body id="top">
  <a class="skip" href="#guides">Перейти к гайдам</a>
  <header class="header">
    <div class="wrap bar">
      ${brand}
      <nav id="navigation" aria-label="Разделы страницы">
        <a href="#guides">Гайды</a>
        <a href="#authors">Об авторах</a>
        <a href="#faq">Вопросы</a>
      </nav>
      ${telegram("Открыть бота","outline","header")}
      <button class="toggle" hidden type="button" aria-expanded="false" aria-controls="navigation" aria-label="Меню">${icon("menu")}${icon("close")}</button>
    </div>
  </header>
  <main>
    <section class="intro" aria-labelledby="title">
      <div class="wrap hero">
        <div class="scene">
          <picture>
            <source media="(max-width: 800px)" srcset="/reels/media/desk-small.webp">
            <img src="/reels/media/desk.webp" alt="Егор в оранжевом худи и робот Codex листают светящуюся книгу" width="1586" height="992" fetchpriority="high">
          </picture>
          <div class="magic" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
        </div>
        <div class="intro-text">
          <h1 id="title">Два бесплатных<br><em>гайда по ИИ<svg class="underline" aria-hidden="true" viewBox="0 0 360 24" fill="none" preserveAspectRatio="none"><path d="M3 20C83 5 225-3 352 10M96 20C164 10 267 9 306 13" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg></em></h1>
          <p>Мы с&nbsp;Codex покажем, как собрать сайт и&nbsp;снять первый Reels с&nbsp;ИИ-двойником.</p>
          <div class="hero-actions">
            ${telegram("Забрать в Telegram","filled","hero")}
            <a href="#guides" class="link">Выбрать гайд ${icon("down")}</a>
          </div>
        </div>
      </div>
    </section>

    <section id="guides" class="wrap guides" aria-labelledby="guides-title">
      <h2 id="guides-title">С чего начнёшь?</h2>
      <div class="catalog">
      ${guides.map(card).join("\n      ")}
      </div>
    </section>
    <section class="wrap authors" id="authors" aria-labelledby="authors-title">
      <img class="friends" loading="lazy" src="/reels/media/together.webp" alt="Егор и Codex скрепляют пари дружеским ударом кулачков" width="920" height="920">
      <div>
        <h2 id="authors-title">Я Егор, а это <em>Codex</em></h2>
        <p>Мы поспорили, сможет ли ИИ раскрутить мой блог за&nbsp;60&nbsp;дней. Если проиграет, я&nbsp;удалю Codex. Теперь он&nbsp;прячет от&nbsp;меня клавишу Delete.</p>
        <p>Я выбираю идеи и&nbsp;проверяю результат. Codex помогает писать код, рисовать сцены и&nbsp;монтировать Reels. В гайдах мы разобрали оба проекта по&nbsp;шагам и&nbsp;добавили готовые промпты.</p>
        <a class="link" href="https://www.instagram.com/egordigital.video/" target="_blank" rel="noopener noreferrer">${icon("instagram")} Смотреть наш блог ${icon("arrow")}</a>
      </div>
    </section>
    <section class="wrap faq" id="faq" aria-labelledby="faq-title">
      <div class="faq-lead">
        <h2 id="faq-title">Частые вопросы</h2>
        <a class="link" href="https://t.me/egecxxxx" target="_blank" rel="noopener noreferrer">${icon("plane")} Задать вопрос Егору ${icon("arrow")}</a>
      </div>
      <div class="answers">
        ${questions.map(([q, a]) => `<details><summary>${q}<i aria-hidden="true"></i></summary><p>${a}</p></details>`).join("\n        ")}
      </div>
    </section>
  </main>
  <footer>
    <div class="wrap foot">
      ${brand}
      <a href="https://egordigital.site/">Egor Digital ${icon("arrow")}</a>
      <a href="/privacy">Конфиденциальность</a>
      ${telegram("Забрать в Telegram","outline","footer")}
    </div>
  </footer>

  <dialog class="preview" aria-labelledby="preview-title">
    <div class="preview-inner">
      <h2 id="preview-title"></h2>
      <button type="button" class="dismiss" aria-label="Закрыть просмотр">${icon("close")}</button>
      <div class="sheets">
        <button type="button" class="prev" aria-label="Предыдущая страница">${icon("left")}</button>
        <img class="sample" alt="" width="830" height="1402">
        <button type="button" class="next" aria-label="Следующая страница">${icon("right")}</button>
      </div>
      <p class="counter" aria-live="polite"></p>
      <div class="preview-cta"></div>
    </div>
  </dialog>
</body>
</html>
`;
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const html = render();
  for (const file of ["index.html", "../reels.html"]) writeFileSync(resolve(dir, file), html);
}
