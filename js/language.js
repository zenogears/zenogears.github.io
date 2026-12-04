// Переключение языка: текст каждого элемента с data-i18n="ключ" берётся из словаря выбранного языка.

const translations = {
  rus: {
    "nav.about": "Обо мне",
    "nav.skills": "Навыки",
    "nav.education": "Образование",
    "nav.projects": "Проекты",
    "about.location": "Москва, Россия",
    "about.text": "Руковожу командой разработки. Пишу на Python. В повседневной жизни использую Linux. " +
      "В свободное время делаю игры на Godot, сейчас — свою MMORPG <a href='https://zeroro.ru/'>ZeRO</a>.",
    "about.focus": "Использую в задачах: Python, PostgreSQL/MySQL, Kafka, Docker, Nginx, Godot, GDScript, Lua",
    "skills.title": "Навыки",
    "skills.tools": "Используемые технологии",
    "education.title": "Образование",
    "education.mti": "МТИ",
    "education.mti.degree": "Прикладная информатика. Вычислительные машины, комплексы, системы и сети",
    "education.sber": "СБЕР Университет",
    "education.sber.degree": "Основы архитектуры программного обеспечения",
    "projects.title": "Мои pet-проекты",
    "projects.zero": "MMORPG для Linux, Windows и macOS. Сервер — Python 3.15 без GIL (free-threaded, карты работают в своих потоках), asyncio и WebSocket, бинарный протокол на " +
      "msgpack, PostgreSQL. Клиент на Godot 4 (GDScript), игровые данные и диалоги NPC — на Lua. Сайт на FastAPI " +
      "с форумом Discourse, приложение-компаньон для Android (Godot). Свой патчер клиента, сборка и выкладка через " +
      "GitLab CI и Docker, обновление сервера без остановки игры.",
    "projects.dnd": "Планировщик режима «Не беспокоить» для PureOS — телефона Librem 5. Python + GTK4. " +
      "Собирается в flatpak-приложение.",
    "projects.smarthome": "Умный дом — веб-приложение для Raspberry Pi: управление выводами GPIO. " +
      "Python + Flask + SQLAlchemy.",
    "projects.charcreator": "Приложение для генерации спрайтов персонажей. Godot, GDScript.",
    "projects.poweriso": "GUI для PowerISO: конвертирует образы из одного формата в другой. Bash + zenity.",
  },
  eng: {
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.education": "Education",
    "nav.projects": "Projects",
    "about.location": "Moscow, Russia",
    "about.text": "I lead a development team and write Python. Linux is my everyday OS. " +
      "In my spare time I make games with Godot; right now it is my own MMORPG, <a href='https://zeroro.ru/'>ZeRO</a>.",
    "about.focus": "Day-to-day tools: Python, PostgreSQL/MySQL, Kafka, Docker, Nginx, Godot, GDScript, Lua",
    "skills.title": "Skills",
    "skills.tools": "Programming languages & tools",
    "education.title": "Education",
    "education.mti": "MTI",
    "education.mti.degree": "Applied informatics. Computers, computer systems and networks",
    "education.sber": "Sber University",
    "education.sber.degree": "Fundamentals of software architecture",
    "projects.title": "My pet projects",
    "projects.zero": "An MMORPG for Linux, Windows and macOS. Server: free-threaded Python 3.15 without the GIL (maps run in their own threads), asyncio and WebSocket, a binary " +
      "msgpack protocol, PostgreSQL. Client: Godot 4 (GDScript); game data and NPC dialogs are in Lua. A FastAPI " +
      "website with a Discourse forum and an Android companion app (Godot). Its own client patcher, builds and releases " +
      "through GitLab CI and Docker, server updates without stopping the game.",
    "projects.dnd": "Do Not Disturb scheduler for PureOS on the Librem 5 phone. Python + GTK4, packaged as a flatpak.",
    "projects.smarthome": "Smart home web app for Raspberry Pi that controls GPIO pins. Python + Flask + SQLAlchemy.",
    "projects.charcreator": "Character sprite generator. Godot, GDScript.",
    "projects.poweriso": "GUI for PowerISO that converts disk images between formats. Bash + zenity.",
  },
};

function changeLang(lang) {
  const dict = translations[lang] || translations.rus;
  document.documentElement.lang = lang === "eng" ? "en" : "ru";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const text = dict[el.dataset.i18n];
    if (text !== undefined) {
      el.innerHTML = text; // тексты из словаря выше, в них бывают ссылки
    }
  });
  try {
    localStorage.setItem("lang", lang);
  } catch (e) {
    // Без localStorage язык просто не запоминается.
  }
}

document.querySelector("#eng").addEventListener("click", () => changeLang("eng"));
document.querySelector("#rus").addEventListener("click", () => changeLang("rus"));

let savedLang = "rus";
try {
  savedLang = localStorage.getItem("lang") || "rus";
} catch (e) {
  // Без localStorage — русский по умолчанию.
}
changeLang(savedLang);
