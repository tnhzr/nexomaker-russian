// Nexo Maker Russian Language Expansion
// Регистрирует русскую локализацию интерфейса Nexo Maker
//
// Docs: https://www.nexomaker.com/devs/api/theme-languages

const ru = require("./ru.js");

module.exports.init = async () => {
  const nm = api.nexomaker;

  try {
    nm.postLanguage(ru);
    api.console.log("[nexomaker-russian] Russian language registered (ru)");
  } catch (err) {
    api.console.error("[nexomaker-russian] Failed to register language:", err);
  }
};

module.exports.metadata = {
  name: "Русский язык",
  version: "1.0.0",
  description:
    "Полный перевод интерфейса Nexo Maker на русский язык. Complete Russian translation for Nexo Maker.",
  author: "tnhzr",
  id: "russian_language", // Must match the Expansion ID registered in the Developer Portal
  apiKey: "nmk_PL1oOYp6rQY8nLS6XvWkrEvupRuCzgSfBch31wobIKY",
};
