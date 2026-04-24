# Changelog

All notable changes to this expansion are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] — 2026-04-24

### Added

- Initial release of the Russian language expansion for Nexo Maker.
- Full translation table (`ru.js`) covering **all 1 031** keys from
  [`Nexo-Maker/en-mappings/en.js`](https://github.com/Nexo-Maker/en-mappings/blob/main/en.js),
  structured one-to-one with the English source so any unreleased upstream
  strings fall back to English gracefully.
- Sections: `sidebar`, `project_window`, `app_settings`, `loading`, `intro`,
  `install_dialog`, `toolbar`, `footer`, `project_create`, `project_import`,
  `project`, `production_export`, `modals`, `environment`, `editor`,
  `creator`, `item_editor`, `default`, `changelog`, `project_settings`,
  `upgrade`, `modules`, `github`, `tutorial`.
- `main.js` entry point that calls `api.nexomaker.postLanguage(...)` with
  `local: "ru"` and `label: "Русский"`.
- Project icon (`icon.png`), MIT `LICENSE`, contributor-friendly bilingual
  `README.md`.

[1.0.0]: https://github.com/tnhzr/nexomaker-russian/releases/tag/v1.0.0
