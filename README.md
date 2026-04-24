# Nexo Maker — Russian (Русский язык)

Полный перевод интерфейса [Nexo Maker](https://www.nexomaker.com/) на русский
язык, оформленный как официальное expansion.

> Complete Russian translation for Nexo Maker, packaged as an official
> expansion using the [`postLanguage`](https://www.nexomaker.com/devs/api/theme-languages)
> API.

---

## Что внутри

- `main.js` — точка входа expansion-а, регистрирует язык через
  `api.nexomaker.postLanguage(...)`.
- `ru.js` — полный набор переведённых строк (все 1031 ключ из
  [Nexo-Maker/en-mappings](https://github.com/Nexo-Maker/en-mappings)).

Язык регистрируется с кодом `ru` и отображается в селекторе языка как
**«Русский»**. Отсутствующие строки автоматически откатываются к английскому.

## Установка (обычный пользователь)

1. Откройте папку расширений Nexo Maker:
   `Documents/NexoMaker/Expansions/`
2. Скопируйте сюда файл `russian_language.nxe` (из релиза) **или** клонируйте
   этот репозиторий в подпапку, например:

   ```plaintext
   Documents/NexoMaker/Expansions/russian_language/
   ├── main.js
   └── ru.js
   ```

3. Запустите или перезапустите Nexo Maker.
4. Откройте настройки приложения → **Язык** и выберите **Русский**.

## Установка (разработка из исходников)

```bash
git clone https://github.com/tnhzr/nexomaker-russian.git \
  "$HOME/Documents/NexoMaker/Expansions/russian_language"
```

После этого перезапустите Nexo Maker — expansion подхватится автоматически.

## Сборка `.nxe`

1. Запустите Nexo Maker и откройте DevTools (`Ctrl + Shift + I`).
2. В консоли выполните:

   ```js
   nexomaker.compileNxe();
   ```

3. В `Documents/NexoMaker/Expansions/` появится `russian_language.nxe` —
   готовый к распространению зашифрованный пакет.

Подробнее: [docs → Compilation](https://www.nexomaker.com/devs/api/compiling-expansion).

## Метаданные

| Поле | Значение |
|---|---|
| `id` | `russian_language` |
| `version` | `1.0.0` |
| `name` | Русский язык |
| `author` | tnhzr |
| Developer Portal | <https://www.nexomaker.com/devs/dashboard/expansions> |

## Как переводить дальше

Все ключи и английские значения берутся из
<https://github.com/Nexo-Maker/en-mappings/blob/main/en.js>.
Чтобы обновить перевод при выходе новой версии Nexo Maker:

1. Сравните текущий `en.js` с новым в `en-mappings`.
2. Добавьте/обновите соответствующие ключи в `ru.js`, сохраняя структуру.
3. Повысьте `version` в `main.js` и выпустите релиз.

Валидация структуры (сравнивает ключи `ru.js` с `en.js`):

```bash
# Клонируйте репозиторий с английскими маппингами рядом:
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

## Лицензия

[MIT](./LICENSE)
