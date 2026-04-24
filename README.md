<div align="center">

<img src="./icon.png" alt="Russian Language for Nexo Maker" width="220" />

# Russian Language for Nexo Maker

**Complete Russian localization of the Nexo Maker UI, packaged as an
official expansion.**

[![Version](https://img.shields.io/badge/version-1.0.0-blueviolet?style=flat-square)](https://github.com/tnhzr/nexomaker-russian/releases)
[![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](./LICENSE)
[![Nexo Maker](https://img.shields.io/badge/Nexo_Maker-expansion-8A2BE2?style=flat-square)](https://www.nexomaker.com/devs)
[![Translated keys](https://img.shields.io/badge/keys-1031/1031-success?style=flat-square)](https://github.com/Nexo-Maker/en-mappings)

</div>

---

## ✨ Overview

`russian_language` is an expansion for [Nexo Maker](https://www.nexomaker.com/)
that registers a new UI language `ru` — **Русский** — by calling
[`api.nexomaker.postLanguage(...)`](https://www.nexomaker.com/devs/api/theme-languages).

It ships a full translation table that matches every key in
[`Nexo-Maker/en-mappings/en.js`](https://github.com/Nexo-Maker/en-mappings/blob/main/en.js)
one-to-one (1 031 keys, **zero** missing or extra). Any new strings added to
upstream will safely fall back to English until a new release is published.

<details>
<summary>Translated sections</summary>

`sidebar`, `project_window`, `app_settings`, `loading`, `intro`,
`install_dialog`, `toolbar`, `footer`, `project_create`, `project_import`,
`project`, `production_export`, `modals`, `environment`, `editor`, `creator`,
`item_editor`, `default`, `changelog`, `project_settings`, `upgrade`, `modules`,
`github`, `tutorial`.

</details>

## 📦 Repository layout

```text
nexomaker-russian/
├── main.js       # Entry point — registers the language via postLanguage()
├── ru.js         # Translation table (module.exports)
├── icon.png      # Expansion icon
├── README.md     # This file
├── CHANGELOG.md  # Release notes
└── LICENSE       # MIT
```

## 🔧 Installation for users

### Option A — Production bundle (`.nxe`)

1. Download `russian_language.nxe` from the
   [latest release](https://github.com/tnhzr/nexomaker-russian/releases/latest).
2. Drop it into your expansions folder:

   | OS | Path |
   | --- | --- |
   | Windows | `%USERPROFILE%\Documents\NexoMaker\Expansions\` |
   | macOS | `~/Documents/NexoMaker/Expansions/` |
   | Linux | `~/Documents/NexoMaker/Expansions/` |

3. Restart Nexo Maker, open **Settings → Language**, pick **Русский**.

### Option B — Source folder (development / always-latest)

```bash
git clone https://github.com/tnhzr/nexomaker-russian.git \
  "$HOME/Documents/NexoMaker/Expansions/russian_language"
```

Restart Nexo Maker — the expansion hot-loads from the source folder. When both
a folder and a `.nxe` with the same name exist, Nexo Maker prefers the
`.nxe` (see [Loading Order & Fallbacks](https://www.nexomaker.com/devs/api/compiling-expansion)).

## 🏗️ Building a `.nxe`

```text
1. Open Nexo Maker with the source folder installed (Option B above).
2. Press Ctrl + Shift + I to open DevTools.
3. Select the Console tab and run:
     nexomaker.compileNxe()
4. russian_language.nxe appears next to the source folder.
```

Full reference: <https://www.nexomaker.com/devs/api/compiling-expansion>.

## 🧪 Validating translation completeness

The translation table is validated against upstream English keys on every
commit. To run the same check locally:

```bash
git clone https://github.com/Nexo-Maker/en-mappings.git ../en-mappings
node -e "
  const ru = require('./ru.js');
  const en = require('../en-mappings/en.js').default;
  const walk = (o, p = '') => Object.entries(o).flatMap(([k, v]) =>
    v && typeof v === 'object' && !Array.isArray(v)
      ? walk(v, p ? p + '.' + k : k)
      : [p ? p + '.' + k : k]);
  const enK = new Set(walk(en));
  const ruK = new Set(walk(ru));
  console.log('EN:', enK.size, 'RU:', ruK.size);
  console.log('Missing in RU:', [...enK].filter(k => !ruK.has(k)));
  console.log('Extra in RU:',   [...ruK].filter(k => !enK.has(k)));
"
```

Expected: `EN: 1031, RU: 1031, Missing in RU: [], Extra in RU: []`.

## 🤝 Contributing

Found a string that sounds off in Russian? Please open an issue or a pull
request — in particular:

- Feedback from native speakers on tone (formal «Вы» vs informal «ты» in the
  Echo tutorial).
- Better phrasing for technical Minecraft terms (mining level, hardness,
  knockback, etc.).
- Clarifications on plugin/server terminology (`stringblock`, `shulker`,
  `barrier`).

When editing:

1. Keep the hierarchical structure identical to `en.js`. Do not rename,
   reorder, or drop keys.
2. Preserve placeholder tokens — `{version}`, `{count}`, `{name}`, `{id}`,
   `{filename}`, etc. — they are interpolated at runtime.
3. Keep the markers in tutorial strings (the tilde-wrapped phrases like
   `~Echo~`) — the UI renders them as highlighted fragments.
4. Bump the version in [`main.js`](./main.js) and [`CHANGELOG.md`](./CHANGELOG.md)
   for every release.

## 📝 Metadata

| Field | Value |
| --- | --- |
| `id` | `russian_language` |
| `version` | `1.0.0` |
| `name` | Russian Language |
| `author` | tnhzr |
| Minimum Nexo Maker | compatible with the en-mappings HEAD at release time |
| Developer Portal | <https://www.nexomaker.com/devs/dashboard/expansions> |

---

<div dir="auto">

## 🇷🇺 Русская версия

`russian_language` — это официальный expansion для
[Nexo Maker](https://www.nexomaker.com/), который полностью переводит
интерфейс приложения на русский язык. Язык регистрируется через
[`api.nexomaker.postLanguage(...)`](https://www.nexomaker.com/devs/api/theme-languages)
и появляется в настройках приложения как **Русский**.

Переведены все 1031 ключ из эталонного файла
[`Nexo-Maker/en-mappings/en.js`](https://github.com/Nexo-Maker/en-mappings/blob/main/en.js) —
разделы `sidebar`, `project_window`, `app_settings`, `loading`, `intro`,
`install_dialog`, `toolbar`, `footer`, `project_create`, `project_import`,
`project`, `production_export`, `modals`, `environment`, `editor`, `creator`,
`item_editor`, `default`, `changelog`, `project_settings`, `upgrade`,
`modules`, `github`, `tutorial`. Строки, которые появятся в будущих версиях
Nexo Maker и ещё не переведены, автоматически откатываются к английским.

### Установка (готовый `.nxe`)

1. Скачайте `russian_language.nxe` из
   [последнего релиза](https://github.com/tnhzr/nexomaker-russian/releases/latest).
2. Положите файл в папку расширений:
   - **Windows:** `%USERPROFILE%\Documents\NexoMaker\Expansions\`
   - **macOS / Linux:** `~/Documents/NexoMaker/Expansions/`
3. Перезапустите Nexo Maker → Настройки → Язык → выберите **Русский**.

### Установка (из исходников)

```bash
git clone https://github.com/tnhzr/nexomaker-russian.git \
  "$HOME/Documents/NexoMaker/Expansions/russian_language"
```

### Сборка `.nxe` своими руками

1. Запустите Nexo Maker (должна быть установлена папка-источник из предыдущего шага).
2. Откройте DevTools (`Ctrl + Shift + I`), вкладка **Console**.
3. Выполните:

   ```javascript
   nexomaker.compileNxe()
   ```

4. В папке расширений появится `russian_language.nxe`.

Подробнее: <https://www.nexomaker.com/devs/api/compiling-expansion>.

### Как помочь с переводом

Нашли неудачную формулировку? Откройте issue или pull request. Особенно
приветствуется:

- Выбор между «вы» и «ты» (в туториале Echo сейчас используется «ты»).
- Лучшие варианты перевода технических терминов Minecraft.
- Уточнения по плагинам (`stringblock`, `shulker`, `barrier`).

Правила редактирования:

1. Сохраняйте иерархию и имена ключей один-в-один с `en.js`.
2. Не удаляйте плейсхолдеры — `{version}`, `{count}`, `{name}` и т. д.
3. Тильды-маркеры в туториале (например, `~Echo~`) — часть разметки, их
   нужно оставлять.
4. При каждом релизе поднимайте версию в [`main.js`](./main.js) и отмечайте
   изменения в [`CHANGELOG.md`](./CHANGELOG.md).

</div>

---

## License

[MIT](./LICENSE) © tnhzr
