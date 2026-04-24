// Russian localization for Nexo Maker
// Source of truth for English keys:
// https://github.com/Nexo-Maker/en-mappings/blob/main/en.js
//
// Translation covers every key currently present in en.js.
// Missing keys automatically fall back to English.

module.exports = {
  local: "ru",
  label: "Русский",

  sidebar: {
    // Creator buttons
    create_item: "Создать предмет",
    create_item_desc: "Создавайте предметы с уникальными текстурами и свойствами",
    create_weapon: "Создать оружие",
    create_weapon_desc: "Куйте мощное оружие с уникальным уроном и эффектами",
    create_block: "Создать блок",
    create_block_desc: "Проектируйте блоки с текстурами и поведением",
    create_furniture: "Создать мебель",
    create_furniture_desc: "Создавайте декоративную и интерактивную мебель",
    create_entity: "Создать сущность",
    create_entity_desc: "Создавайте мобов и существ с анимациями",
    create_event: "Создать событие",
    create_event_desc: "Настраивайте события и триггеры для вашего контента",
    create_food: "Создать еду",
    create_food_desc: "Готовьте продукты с собственными эффектами насыщения",
    create_tool: "Создать инструмент",
    create_tool_desc: "Создавайте инструменты с уникальными способностями добычи",
    create_glyph: "Создать глиф",
    create_glyph_desc: "Проектируйте собственные Unicode-глифы и эмодзи",
    create_armor: "Создать броню",
    create_armor_desc: "Создавайте комплекты брони с уникальными текстурами",
    create_gui: "Создать GUI",
    create_gui_desc: "Проектируйте собственные инвентари и меню",

    // Main sidebar buttons
    add_content: "Добавить контент",
    add_content_tooltip: "Добавить контент в проект",
    projects: "Проекты",
    projects_tooltip: "Управление содержимым проекта",
    environment: "Окружение",
    environment_tooltip: "Тестируйте изменения на локальном сервере",
    expansions: "Расширения",
    expansions_tooltip: "Просматривайте и управляйте расширениями",
    settings: "Настройки",
    settings_tooltip: "Настройки проекта",
    leave_project: "Покинуть проект",
    leave_project_tooltip: "Выйти из текущего проекта",
    git: "Github",
    git_tooltip: "Управление Git-репозиторием",

    // Item buttons
    add_module: "Добавить модуль",

    // Add menu empty state
    no_creators_available: "Для этого плагина нет доступных создателей",
    no_creators_subtitle:
      "Если вы разработчик, убедитесь, что настроили совместимость вашего плагина",
  },

  project_window: {
    new_project: "Новый проект",
    import_project: "Импортировать проект",
    user_profile: "Профиль пользователя",
    logout: "Выйти",
    upgrade: "Улучшить",
    update_available: "Доступно обновление до версии {version}",
    update: "Обновить",
    loading_projects: "Загрузка проектов...",
    matching_projects: "Совпадающие проекты",
    projects: "Проекты",
    search_placeholder: "Поиск...",
    project_format: "Формат проекта",
    project_name: "Название проекта",
    last_modification: "Последнее изменение",
    version: "Версия",
    no_projects_loaded: "Нет загруженных проектов",
    author: "Автор",
    plugins: "Плагины",
    label_empty: "Пусто",
    drop_plugins: "Перетащите сюда плагины",
    plugins_list: "Список плагинов",
    project_file: "Файл проекта",
    drop_project_file: "Перетащите сюда файл проекта",
    details: "Детали",
    plugins_optional: "Плагины (необязательно)",
    review: "Проверка",
    eula_accept: "Я прочитал(а) и принимаю",
    none: "Нет",
    language: "Язык",
    cloud_sync: "Облачная синхронизация",
    coming_soon: "Скоро",
    edited: "Изменено",
    no_matching_projects: "Нет подходящих проектов",
    no_projects_found: "Проекты не найдены",
    try_adjusting_search: "Попробуйте изменить поисковый запрос",
    get_started_first_project: "Начните с создания первого проекта",
    sign_in: "Войти",
    premium_plan: "Премиум-план",
    premium_features_unlocked: "Все премиум-функции разблокированы.",
    no_notifications: "У вас нет уведомлений",
    news: "Новости",
    nothing_to_show: "Здесь пока ничего нет",
    delete_project: "Удалить проект",
    delete_projects: "Удалить {count} проектов",
    whats_new_in: "Что нового в {version}",
    new: "Новое",
    swipe_to_dismiss: "Проведите, чтобы закрыть",
    dismiss: "Закрыть",
    changelog_subtitle: "Вот над чем мы работали",
  },

  app_settings: {
    display: "Дисплей",
    system: "Система",
    updates: "Обновления",
    advanced: "Дополнительно",
    three_d_view: "3D-вид",
    extras: "Дополнения",
    language: "Язык",
    language_desc: "Изменяет язык интерфейса приложения.",
    zoom: "Масштаб",
    zoom_desc:
      "Изменяет масштаб интерфейса. Выберите значение из списка или нажмите «Сбросить» для возврата к 100%.",
    session_saving: "Сохранение сессии",
    session_saving_desc:
      "Восстанавливает последний проект и открытые вкладки при запуске приложения.",
    enable_sounds: "Включить звуки",
    enable_sounds_desc: "Воспроизводить звуковые эффекты и уведомления",
    enable_notifications: "Включить уведомления",
    enable_notifications_desc:
      "Показывать уведомления рабочего стола для важных событий",
    debug_mode: "Режим отладки",
    debug_mode_desc:
      "Включает подробное журналирование в консоли для отладки",
    blockbench_path: "Путь к Blockbench",
    blockbench_path_desc:
      "Путь к исполняемому файлу Blockbench. Оставьте пустым для автоопределения.",
    blockbench_path_placeholder: "Автоопределение (оставьте пустым)",
    blockbench_download_text: "Нет Blockbench?",
    blockbench_download_link: "Скачать здесь",
    enable_auto_updates: "Автоматические обновления",
    enable_auto_updates_desc:
      "Разрешить приложению обновляться и перезапускаться автоматически.",
    beta_updates: "Бета-обновления",
    beta_updates_desc:
      "Получать ранний доступ к новым функциям до официального релиза.",
    check_for_updates: "Проверить обновления",
    check_for_updates_desc:
      "Вручную проверить наличие новой версии приложения.",
    clear_cache: "Очистить кэш",
    clear_cache_desc:
      "Удалить кэшированные данные, чтобы освободить место и устранить проблемы.",
    reset_settings: "Сбросить настройки",
    reset_settings_desc:
      "Восстановить все настройки до значений по умолчанию.",
    beta_features: "Бета-функции",
    beta_features_desc:
      "Включает экспериментальные функции, находящиеся в разработке.",
    blueprint_pinned_camera: "Закреплённая камера в режиме чертежа",
    blueprint_pinned_camera_desc:
      "Когда включено, камера возвращается в центр в режиме чертежа.",
    item_preview_animation: "Анимация превью в редакторе предмета",
    item_preview_animation_desc:
      "Когда включено, 3D-модель автоматически вращается при рендеринге в редакторе предмета.",
    start_tutorial: "Начать обучение",
    start_tutorial_desc: "Перезапустить обучение Echo с самого начала.",
  },

  loading: {
    loading_project: "Загрузка проекта {name}",
    loading_project_data: "Загрузка данных проекта",
    loading_assets: "Загрузка ресурсов",
    loading_environment_data: "Загрузка данных окружения",
    checking_for_errors: "Проверка ошибок",
    loading_project_formats: "Загрузка форматов проектов...",
  },

  intro: {
    tip_custom_items:
      "Создавайте свои предметы с расширенными свойствами и поведением",
    tip_furniture:
      "Проектируйте уникальную мебель для вашего мира Minecraft",
    tip_export:
      "Экспортируйте свои творения в различные форматы плагинов",
    tip_expansions:
      "Используйте расширения, чтобы открыть дополнительные возможности",
    tip_git: "Работайте в команде с помощью интеграции Git",
    tip_3d_preview: "Просматривайте 3D-модели в реальном времени",
    tip_organize:
      "Организуйте предметы с помощью собственных категорий и тегов",
    tip_import:
      "Импортируйте существующие проекты и продолжайте работу",
    tip_premium:
      "Премиум-пользователи получают доступ к эксклюзивным функциям",
    tip_templates:
      "Экономьте время с умными шаблонами и пресетами",
    tip_christmas: "С праздниками от команды Nexo Maker!",
    connection_error:
      "Похоже, у вас проблемы с соединением. Проверьте подключение к Интернету...",
  },

  install_dialog: {
    title: "Требуется установка",
    reason_portable_no_protocol:
      "Nexo Maker работает в переносном режиме без поддержки OAuth. Установите приложение, чтобы включить вход через Google и Discord.",
    reason_missing_protocol:
      "Аутентификация OAuth не настроена. Установите приложение, чтобы включить вход через Google и Discord.",
    reason_portable_with_protocol:
      "Обработчики протоколов обнаружены, но приложение запущено из переносного расположения. Переустановите для корректной работы.",
    reason_default:
      "Установите Nexo Maker, чтобы получить все функции, включая аутентификацию OAuth.",
    installation_location: "Место установки",
    features_enabled: "Включаемые возможности",
    feature_google: "Аутентификация Google OAuth",
    feature_discord: "Аутентификация Discord OAuth",
    feature_system: "Интеграция с системой",
    feature_protocol: "Поддержка обработчиков протоколов",
    install_now: "Установить сейчас",
    continue_without: "Продолжить без установки",
    restart_note: "После установки приложение будет перезапущено.",
    installing: "Установка Nexo Maker...",
    try_again: "Попробовать снова",
    cancel: "Отмена",
  },

  toolbar: {
    update_available: "Доступно обновление — нажмите, чтобы скачать",
    editing: "Редактирование",
    previewing: "Просмотр",
  },

  footer: {
    // Status messages
    not_running: "Не запущен",
    stopping: "Останавливается",
    starting: "Запускается",
    running: "Работает",
    stopped: "Остановлен",
    unknown: "Неизвестно",
    // Tooltips
    no_project: "Нет проекта",
    current_project: "Текущий проект",
    minecraft_version: "Версия Minecraft",
    server_status: "Статус сервера окружения",
    export_project: "Экспорт проекта",
    open_script_editor: "Открыть редактор скриптов",
    // Button labels
    export: "Экспорт",
    script: "Скрипт",
  },

  project_create: {
    // Step titles
    step1_title: "Шаг 1: Выбор формата проекта",
    step1_subtitle: "Выберите, на каком формате плагина основывать проект",
    step1_description:
      "Это определяет доступные функции и инструменты. Не волнуйтесь — проект всё равно можно экспортировать в любой формат плагина.",
    step2_title: "Шаг 2: Детали проекта",
    step2_subtitle: "Укажите основную информацию о проекте",
    step3_title: "Шаг 3: Настройки окружения",
    step3_subtitle: "Настройте плагины и параметры окружения",
    step4_title: "Шаг 4: Проверка и подтверждение",
    step4_subtitle: "Проверьте конфигурацию проекта",
    // Review section
    project_configuration: "Конфигурация проекта",
    format: "Формат",
    plugin: "плагин",
    plugins: "плагины",
    // Format card
    create_a: "Создать",
    project: "проект",
    // Validation
    project_already_exists: "Проект уже существует",
    // TOS checkbox
    tos_accept: "Я прочитал(а) и принимаю",
    terms_of_service: "Условия использования",
    privacy_policy: "Политику конфиденциальности",
    and: "и",
  },

  project_import: {
    name_required: "Необходимо указать название проекта",
    file_required: "Необходимо выбрать файл проекта",
  },

  project: {
    // Home.jsx
    open_in_finder: "Открыть в Finder",
    open_in_explorer: "Открыть в Проводнике",
    open_in_file_manager: "Открыть в файловом менеджере",
    create_folder: "Создать папку",
    create_namespace: "Создать пространство имён",
    folder_properties: "Свойства папки",
    rename_folder: "Переименовать папку",
    delete_folder: "Удалить папку",
    rename_namespace: "Переименовать пространство имён",
    delete_namespace: "Удалить пространство имён",

    // Yaml.jsx
    namespace_empty: "Эй! Ваше пространство имён пока пустое!",
    create_new_elements: "Создавайте новые элементы по кнопке +",
    open_containing_folder: "Открыть содержащую папку",
    rename_change_id: "Переименовать / изменить ID",
    duplicate_item: "Дублировать предмет",
    delete_item: "Удалить предмет",
    create_element: "Создать элемент",
  },

  production_export: {
    title: "Экспорт продакшн-пака",
    subtitle: "Выберите экспортёры для каждой категории контента",
    no_content:
      "В этом проекте не найдено контента, доступного для экспорта.",
    required: "Обязательно",
    select_exporter: "Выберите экспортёр...",
    no_exporters: "Для этой категории нет доступных экспортёров",
    will_export: "Будет экспортировано:",
    plugins: "плагины",
    cancel: "Отмена",
    export: "Экспортировать продакшн-пак",
    exporting: "Экспорт...",
    exporters: "Экспортёры",
    category_content: "Плагин контента",
    category_content_desc:
      "Экспорт предметов, блоков, глифов и мебели",
    category_entityModels: "Модели сущностей",
    category_entityModels_desc: "Экспорт 3D-моделей сущностей",
    category_entityBehavior: "Поведение сущностей",
    category_entityBehavior_desc:
      "Экспорт ИИ и конфигурации поведения сущностей",
    category_scripting: "Скриптинг",
    category_scripting_desc: "Экспорт NMScript в плагины скриптинга",
  },

  modals: {
    // CreateFile.jsx
    rename_title: "Переименовать «{name}»",
    create_title: "Создать {type}",
    folder: "Папку",
    namespace: "Пространство имён",
    folder_name: "Название папки",
    namespace_name: "Название пространства имён",
    enter_folder_name: "Введите название папки",
    enter_namespace_name: "Введите название пространства имён",
    characters: "символов",
    letters_spaces_only: "Только буквы (A-Z, a-z) и пробелы",
    name_letters_only:
      "Имя может содержать только буквы (A-Z, a-z) и пробелы. Пробелы будут заменены на дефисы.",
    folder_already_exists: "Папка с таким именем уже существует.",
    namespace_already_exists:
      "Пространство имён с таким именем уже существует.",
    cancel: "Отмена",
    create: "Создать",
    rename: "Переименовать",

    // RenameItemModal.jsx
    rename_item: "Переименовать предмет",
    display_name: "Отображаемое имя",
    enter_display_name: "Введите отображаемое имя",
    name_shown_ingame: "Это имя, которое игроки увидят в игре",
    also_change_id:
      "Также изменить ID предмета (папку и имена ресурсов)",
    new_id: "Новый ID",
    enter_new_id: "Введите новый ID предмета",
    id_lowercase_only:
      "Только строчные буквы, цифры, подчёркивания, дефисы и точки",
    warning: "Внимание",
    change_id_warning:
      "Изменение ID переименует папку предмета, обновит ID в YAML-файле и переименует все связанные ресурсы.",
    save_changes: "Сохранить изменения",
    saving: "Сохранение...",
    id_cannot_empty: "ID не может быть пустым",
    id_must_different: "Новый ID должен отличаться от текущего",
    id_invalid_chars:
      "ID может содержать только строчные буквы, цифры, подчёркивания, дефисы и точки",
    id_min_length: "ID должен содержать не менее 2 символов",
    id_max_length: "ID должен содержать менее 50 символов",
    no_changes: "Изменений нет",
    failed_rename_item: "Не удалось переименовать предмет",

    // DuplicateItemModal.jsx
    duplicate_item: "Дублировать предмет",
    duplicating: "Дублирование...",
    duplicate_same_id: "ID копии не может совпадать с оригинальным",
    id_already_exists: "Предмет с ID «{id}» уже существует",
    duplicate_info:
      "Будет создана копия со всеми ресурсами и модулями из «{id}».",
    info: "Информация",
  },

  environment: {
    type_a_command: "Введите команду",
    type_a_command_placeholder: "Введите команду...",
    server_ip: "IP сервера",
    status: "Статус",
    player_count: "Игроков",
    players: "Игроки",
    start: "Запустить",
    stop: "Остановить",
    sync: "Синхронизировать",
    starting: "Запуск",
    stopping: "Остановка",
    running: "Работает",
    scroll_to_bottom: "Прокрутить вниз",
    overview: "Обзор",
    coming_soon: "Скоро",
    server_status: "Статус сервера",
    location: "Расположение",
    open_server_folder: "Открыть папку сервера",
    memory: "Память",
    cpu: "ЦП",
    plugins: "Плагины",
    manage_plugins: "Управление плагинами",
    no_plugins_installed: "Плагины не установлены",
    copied: "Скопировано!",
    local: "Локальный",
    hosted: "Хостинг",
    custom: "Свой",
    stopped: "Остановлен",
    unknown: "Неизвестно",
  },

  editor: {
    edit_element: "Редактировать элемент",
    stop_editing_element: "Прекратить редактирование",
    open_in_blockbench: "Открыть в Blockbench",
    refresh_model: "Обновить модель",
    add_module: "Добавить модуль",
    search_modules: "Поиск модулей",
    modules: "Модули",
    starred: "Избранное",
    editing: "Редактирование",
  },

  creator: {
    drop_your_assets: "Перетащите сюда ресурсы",
    select_template: "Создать по чертежу",
    create_in_blockbench: "Создать в Blockbench",
    create_on_blockbench: "Создать в Blockbench",
    item_display_name: "Отображаемое имя предмета",
    item_id: "ID предмета",
    type_a_name: "Введите имя",
    type_an_id: "Введите ID",
    select_a_yaml_file: "Выберите YAML-файл",
    blueprint_editor_title: "Редактор чертежей",
    use_blueprint: "Использовать чертёж",
    premium_feature: "Премиум-функция",
    search_pieces: "Поиск деталей...",
    complete: "Готово",
    required_pieces_missing:
      "Отсутствует {count} обязательн{plural}",
    cancel: "Отмена",
    required: "Обязательно",
    select: "Выбрать",
    select_texture: "Выбрать текстуру",
    back: "Назад",
    option: "Опция",
    texture: "Текстура",
    texture_editor: "Редактор текстур",
    skins: "Скины",
    adjustments: "Корректировки",
    brightness: "Яркость",
    contrast: "Контраст",
    saturation: "Насыщенность",
    hue: "Оттенок",
    noise: "Шум",
    reset_all: "Сбросить всё",
    apply_changes: "Применить изменения",
    no_texture_available: "Текстура недоступна",
    select_a_category: "Выберите категорию",
    choose_item_type: "Выберите тип создаваемого предмета",
    search_categories: "Поиск категорий...",
    favorites: "Избранное",
    show_all_categories: "Показать все категории",
    show_favorites_only: "Показать только избранное",
    remove_from_favorites: "Убрать из избранного",
    add_to_favorites: "Добавить в избранное",
    blueprint: "Чертёж",
    no_favorites_yet: "Пока нет избранного",
    click_star_to_favorite:
      "Нажмите на звезду у категории, чтобы добавить её в избранное",
    find_more_in_expansions: "Больше в расширениях",
    blueprints_coming_soon:
      "Мы активно готовим стандартный контент для чертежей, скоро будет!",
    create_your_own: "Создайте свои категории и детали",
    select_components: "Выберите компоненты для вашего {name}",
    toggle_bulk_mode: "Режим массового добавления",
    bulk_add_mode: "Режим массового добавления",
    edit_model_texture:
      "Вы можете редактировать модель и текстуру в редакторе",
    search_templates: "Поиск шаблонов...",
    find_more_expansions: "Больше в расширениях",
    select_base_model_optional:
      "Выберите базовую модель (необязательно)",
    select_textures: "Выберите текстуры",
    search_namespaces_folders:
      "Поиск пространств имён или папок...",
    selected: "Выбрано",
    create_new_folder_namespace:
      "Создать папку и пространство имён",
    no_namespaces_found:
      "Пространства имён, совпадающие с «{search}», не найдены",
    clear_search: "Очистить поиск",
    folder_name: "Название папки",
    folder_placeholder: "например, items, weapons, blocks",
    namespace: "Пространство имён",
    namespace_placeholder: "например, my_namespace",
    name_hint:
      "Только буквы (A-Z, a-z), подчёркивания и пробелы. Максимум 14 символов.",
    create: "Создать",
    item_id_already_exists:
      "Предмет с ID «{id}» уже существует в этом пространстве имён.",

    // Entity Model Type Selection
    entity_model_type_subtitle: "Выберите, как создать сущность",
    minecraft_model: "Модель Minecraft",
    minecraft_model_desc:
      "Использовать стандартные модели сущностей Minecraft",
    minecraft_model_feature_1: "Без пользовательской модели",
    minecraft_model_feature_2: "Выбор из существующих сущностей",
    minecraft_model_feature_3: "Цели ИИ и характеристики",
    custom_model: "Пользовательская модель",
    custom_model_desc: "Загрузить свою модель Blockbench",
    custom_model_feature_1: "Пользовательская модель",
    custom_model_feature_2: "Уникальные анимации и текстуры",
    custom_model_feature_3: "Цели ИИ и характеристики",

    // Block Properties Stage
    block_properties: "Свойства блока",
    block_properties_desc:
      "Настройте поведение блока при добыче",
    hardness_hint: "Камень = 1.5, Обсидиан = 50, Земля = 0.5",
    mining_level_hint:
      "Минимальный уровень инструмента для добычи блока",
    select_mining_level: "Выберите уровень добычи",
    block_tip:
      "Звуковые эффекты добавятся автоматически в зависимости от типа блока",

    // Step Labels
    step_identity: "Детали",
    step_assets: "Ресурсы",
    step_properties: "Свойства",
    step_yaml: "Подтверждение",
    step_entity: "Сущность",
    step_model: "Модель",
    step_settings: "Настройки",
    preview: "Превью",
    to_close: "чтобы закрыть",
  },

  item_editor: {
    loading_item_data: "Загрузка данных предмета...",
    item_not_found: "Предмет не найден.",
    item_not_found_desc:
      "Возможно, он был удалён или ещё не загружен.",
    search_modules: "Поиск модулей...",
    no_modules_added: "Модули не добавлены",
    click_drag_to_add:
      "Нажмите или перетащите сюда, чтобы добавить модули предмета",
    add_module: "Добавить модуль",
    view_module_info: "Информация о модуле",
    select: "Выбрать",
    deselect: "Снять выделение",
    create_group: "Создать группу ({count} модулей)",
    delete: "Удалить",
    no_model: "Нет модели",
    beta_feature: "Бета-функция",
    three_d_view: "3D-вид",
    refresh: "Обновить",
    assets: "Ресурсы",
    open_assets_folder: "Открыть папку ресурсов",
    click_to_preview: "Нажмите, чтобы просмотреть {filename}",
    lore: "Описание",
    enter_lore:
      "Введите описание — каждая строка будет отдельной строкой",
    loading_items: "Загрузка предметов...",
    effects: "Эффекты",
    search_effects: "Поиск эффектов...",
    add_effect: "Добавить эффект",
    level: "Уровень",
    duration: "Длительность",
    duration_seconds: "Длительность (секунды)",
    is_ambient: "Атмосферный",
    show_particles: "Показывать частицы",
    show_icon: "Показывать значок",
    no_effects: "Эффекты не добавлены",
    crafting: "Крафт",
    crafting_recipe: "Рецепт крафта",
    // Module info modal labels
    module_info_name: "Имя",
    module_info_display_name: "Отображаемое имя",
    module_info_type: "Тип",
    module_info_description: "Описание",
    module_info_compatible_plugins: "Совместимые плагины",
    module_info_compatibility: "Совместимость",
    module_info_default_value: "Значение по умолчанию",
    no_description_available: "Описание отсутствует",
    close: "Закрыть",
    // Module group actions
    rename_group: "Переименовать группу",
    disassemble_group: "Разобрать группу",
    delete_group_content: "Удалить группу и содержимое",
    delete_group_content_title: "Удалить группу и содержимое",
    delete_group_content_message:
      "Удалить «{name}» и все модули внутри? Это действие нельзя отменить.",
    // Sound picker
    select_sound: "Выберите звук",
    sounds: "звуков",
    sound: "звук",
    clear: "Очистить",
    search_sounds: "Поиск звуков... (например, «block stone break»)",
    no_sounds_found: "Звуки, совпадающие с «{search}», не найдены",
    // Effects picker
    configure_effects: "Настройка эффектов",
    effects_selected: "эффектов выбрано",
    effect_selected: "эффект выбран",
    clear_all: "Очистить всё",
    no_effects_found: "Эффекты не найдены",
    added: "Добавлено",
    selected_effects: "Выбранные эффекты",
    no_effects_selected: "Эффекты не выбраны",
    click_effect_to_add:
      "Нажмите на эффект слева, чтобы добавить его",
    amplifier: "Усилитель (0 = уровень I)",
    probability: "Вероятность (0.0 – 1.0)",
    ambient: "Атмосферный (меньше частиц)",
    cancel: "Отмена",
    save_effects: "Сохранить эффекты",
    // Hitbox popup
    shulker_hitboxes: "Хитбоксы шалкеров",
    barrier_hitboxes: "Хитбоксы барьеров",
    shulker_format: "Формат: x,y,z ширина высота ориентация",
    barrier_format: "Формат: [x,y,z]",
    shulker: "Шалкер",
    barrier: "Барьер",
    offset: "Смещение",
    active: "Активно",
    inactive: "Неактивно",
    offset_xyz: "Смещение (X, Y, Z)",
    size: "Размер",
    width: "Ширина",
    height: "Высота",
    orientation: "Ориентация",
    add: "Добавить",
    // Crafting popup
    items: "Предметы",
    click_item_to_pick:
      "Нажмите на предмет, чтобы взять его, затем нажмите на слот, чтобы разместить.",
    double_click_to_edit:
      "Дважды щёлкните по ячейке, чтобы включить редактирование, затем выберите предметы здесь.",
    search_items: "Поиск предметов...",
    clear_recipe: "Очистить рецепт",
    clear_recipe_tooltip: "Убрать все предметы из рецепта",
    // Lore block
    click_to_view_lore: "Нажмите, чтобы увидеть полное описание",
    no_lore: "Нет описания",
    // Material list
    add_material: "Добавить материал",
    // Crafting input
    click_to_setup_recipe: "Нажмите, чтобы настроить рецепт",
    // Crafting popup
    crafting_table_recipe: "Рецепты",
    editing_crafting_recipe: "Вы редактируете рецепт крафта.",
    viewing_crafting_recipe:
      "Просмотр рецепта крафта. Дважды щёлкните по ячейке, чтобы включить редактирование.",
    double_click_to_edit_cell:
      "Дважды щёлкните для редактирования",
    empty_slot_double_click:
      "Пустой слот (дважды щёлкните для редактирования)",
    right_click_to_remove: "ПКМ — удалить",
    click_to_select_item: "Нажмите, чтобы выбрать предмет",
    // Recipe types
    add_recipe: "Добавить рецепт",
    no_recipes: "Рецепты не настроены",
    add_recipe_hint: "Нажмите, чтобы добавить рецепт для предмета",
    recipes: "Рецепты",
    recipe_type_shaped: "Упорядоченный",
    recipe_type_shapeless: "Неупорядоченный",
    recipe_type_furnace: "Печь",
    recipe_type_blasting: "Плавильная печь",
    recipe_type_smoking: "Коптильня",
    recipe_type_stonecutting: "Камнерез",
    recipe_type_brewing: "Варочный стенд",
    recipe_type_smithing: "Кузнечный стол",
    recipe_shaped_desc:
      "Требует, чтобы ингредиенты были размещены в определённой форме",
    recipe_shapeless_desc:
      "Позволяет размещать ингредиенты в любых слотах",
    recipe_furnace_desc: "Рецепт для печи",
    recipe_blasting_desc: "Рецепт для плавильной печи",
    recipe_smoking_desc: "Рецепт для коптильни",
    recipe_stonecutting_desc: "Рецепт для камнереза",
    recipe_brewing_desc: "Рецепт для варочного стенда",
    recipe_smithing_desc:
      "Рецепт для кузнечного стола (дополнение Nexo)",
    cooking_time: "Время готовки (тики)",
    experience: "Опыт",
    input_item: "Исходный предмет",
    ingredient: "Ингредиент",
    remove_recipe: "Удалить рецепт",
    recipe_configured: "Рецепт настроен",
  },

  default: {
    next: "Далее",
    back: "Назад",
    finish: "Завершить",
  },

  changelog: {
    new_features: "Новые возможности",
    improvements: "Улучшения",
    bug_fixes: "Исправления",
    feature_blueprint_system:
      "Система чертежей (создавайте предметы из деталей!)",
    feature_gui_creator:
      "Создатель GUI (GUI перетаскиванием?)",
    feature_bulk_edit:
      "Режим массового редактирования (быстрое редактирование множества предметов)",
    feature_environment_servers:
      "Экземпляры серверов окружения (управление версиями сервера Minecraft)",
    feature_denizen_download:
      "Автоматическая загрузка Denizen (Denizen используется для GUI и скриптинга!)",
    feature_echo_integration: "Интеграция Echo (Echo вернулся!)",
    improvement_editor_experience:
      "Улучшенный опыт работы в редакторе",
    improvement_style_refinements:
      "Улучшения стиля по всему приложению",
    improvement_overlay_close:
      "Оверлейные окна теперь закрываются при навигации",
    improvement_legacy_removed:
      "Устаревший режим редактирования удалён",
    improvement_mcmeta_animations:
      "Mcmeta-анимации теперь воспроизводятся также в 2D-превью в пространствах имён",
    fix_premium_projects:
      "У премиум-пользователей больше нет ограничения на количество проектов",
    fix_json_texture_paths:
      "Пути текстур в JSON теперь используют правильные ID предметов",
    fix_glyphs_export: "Глифы корректно экспортируются для Nexo",
    fix_bbmodel_uv: "Исправлено UV-маппинг BBModel → JSON",
    fix_multi_texture:
      "Мультитекстурные BBModel загружаются корректно",
    fix_premium_recognition:
      "Распознавание премиума при создании проекта",
    fix_author_field:
      "Поле автора автозаполняется при создании проекта",
    fix_plugins_transfer:
      "Плагины корректно переносятся при смене версии",
    fix_footer_version:
      "Версия в футере обновляется мгновенно",
  },

  project_settings: {
    // Popup actions
    unsaved_changes: "У вас есть несохранённые изменения",
    saving_changes: "Сохранение изменений...",
    save: "Сохранить",
    saving: "Сохранение...",
    discard: "Отменить",

    // Categories
    category_project: "НАСТРОЙКИ ПРОЕКТА",
    category_environment: "ОКРУЖЕНИЕ",
    category_expansions: "РАСШИРЕНИЯ",
    category_actions: "ДЕЙСТВИЯ",

    // General section
    general: "Общие",
    general_desc:
      "Настройте основную информацию и параметры проекта. Эти настройки определяют идентичность проекта и целевую версию Minecraft.",
    project_id: "ID проекта",
    project_id_desc:
      "Уникальный идентификатор проекта. Не может содержать пробелы или специальные символы.",
    project_id_hint:
      "ID проекта может содержать только строчные буквы, цифры и дефисы",
    project_format: "Формат проекта",
    project_format_desc:
      "Основной формат проекта (например, nexo, itemsadder).",
    project_name: "Название проекта",
    project_name_desc: "Отображаемое имя проекта.",
    project_name_placeholder: "Мой крутой проект",
    author: "Автор",
    author_desc: "Создатель или мейнтейнер проекта.",
    author_placeholder: "Ваше имя",

    // Export Settings
    export_settings: "Настройки экспорта",
    entity_model_exporter: "Экспортёр моделей сущностей",
    entity_model_exporter_desc:
      "Плагин для экспорта 3D-моделей сущностей (BBModel). Выберите ModelEngine или BetterModel.",
    entity_behavior_exporter: "Экспортёр поведения сущностей",
    entity_behavior_exporter_desc:
      "Плагин для экспорта ИИ и конфигурации поведения сущностей.",
    scripting_exporter: "Экспортёр скриптинга",
    scripting_exporter_desc:
      "Плагин для экспорта NMScript в серверные скрипты.",
    select_exporter: "Выберите экспортёр...",
    no_content_for_category:
      "Нет контента, требующего этот тип экспортёра",
    no_exporters_available: "Нет доступных экспортёров",

    // About section
    about: "О проекте",
    about_desc:
      "Информация о проекте только для чтения: дата создания, расположение файла и текущая конфигурация.",
    project_path: "Путь проекта",
    project_path_desc: "Расположение проекта в файловой системе.",
    date_created: "Дата создания",
    date_created_desc: "Когда проект был впервые создан.",
    minecraft_version: "Версия Minecraft",
    minecraft_version_desc: "Целевая версия Minecraft для проекта.",

    // Plugins section
    plugins: "Плагины",
    plugins_desc:
      "Управляйте серверными плагинами, загружая .jar-файлы. Эти плагины расширят функциональность вашего сервера.",
    plugin_manager: "Менеджер плагинов",
    plugin_manager_desc:
      "Загружайте и управляйте .jar-файлами плагинов для сервера.",

    // Advanced section
    advanced: "Дополнительно",
    advanced_desc:
      "Расширенные настройки сервера для опытных пользователей. Эти настройки влияют на производительность и возможности отладки.",
    memory_allocation: "Выделение памяти",
    memory_allocation_desc:
      "Лимит памяти Java в мегабайтах (МБ). Большие значения позволяют использовать больше плагинов и игроков.",
    memory_allocation_hint:
      "Рекомендуется: 2048 МБ для 1–4 плагинов, 4096+ МБ для более крупных сборок",
    jvm_header: "ВИРТУАЛЬНАЯ МАШИНА JAVA",
    custom_jvm_args: "Пользовательские аргументы JVM",
    custom_jvm_args_desc:
      "Дополнительные аргументы JVM для опытных пользователей. Оставьте пустым для значений по умолчанию.",
    custom_jvm_args_placeholder: "-XX:+UseG1GC -XX:MaxGCPauseMillis=50",
    custom_jvm_args_hint:
      "Пример: -XX:+UseG1GC -XX:MaxGCPauseMillis=50 для оптимизированного сбора мусора",

    // Server Properties section
    server_properties: "Настройки сервера",
    server_properties_desc:
      "Настройте поведение и параметры вашего Minecraft-сервера. Используйте поиск, чтобы быстро найти нужные свойства.",
    search_server_properties: "Поиск настроек сервера...",
    // Instances section
    instances: "Экземпляры",
    instances_title: "Экземпляры сервера",
    instances_desc:
      "Просматривайте и управляйте всеми экземплярами сервера для проекта. Каждый экземпляр — это своя версия Minecraft.",
    server_instances: "Экземпляры сервера",
    server_instances_desc:
      "Переключайтесь между экземплярами или удаляйте неиспользуемые, чтобы освободить место.",

    // Expansions section
    expansions: "Расширения",
    expansions_title: "Установленные расширения",
    expansions_desc:
      "Просматривайте и управляйте установленными расширениями. Расширения добавляют новые типы контента и функции в Nexo Maker.",
    installed_expansions: "Установленные расширения",
    installed_expansions_desc:
      "Просматривайте установленные расширения, проверяйте обновления или удаляйте ненужные.",
    search_installed_expansions: "Поиск установленных расширений...",
    loading_expansions: "Загрузка расширений...",
    all: "Все",
    store: "Магазин",
    local: "Локальные",
    errors: "Ошибки",
    expansion_singular: "расширение",
    expansions_plural: "расширения",
    grid_view: "Сетка",
    list_view: "Список",
    no_expansions_found: "Расширения не найдены",
    try_adjusting_filters:
      "Попробуйте изменить поиск или фильтры",
    clear_search: "Очистить поиск",
    no_expansions_installed: "Расширения ещё не установлены",
    browse_store:
      "Откройте магазин расширений, чтобы найти и установить расширения",
    explore_expansions: "Открыть расширения",
    uninstall_expansion: "Удалить расширение",
    uninstall_expansion_confirm:
      "Удалить это расширение? Это действие нельзя отменить.",
    uninstall: "Удалить",
    failed_uninstall_expansion: "Не удалось удалить расширение",
    unknown_source: "Неизвестный источник",
    unknown_version: "Неизвестно",
    unknown_error: "Неизвестная ошибка",
    local_developer: "Локальный разработчик",
    expansion_error: "Ошибка",
    local_development: "Локальная разработка",
    by: "от",
    update: "Обновить",
    remove: "Удалить",
    source_error: "Источник (ошибка)",
    source_code: "Исходный код",

    // Export section
    export: "Экспорт",
    export_desc:
      "Экспортируйте проект в различных форматах, чтобы поделиться им или использовать на других платформах.",
    project_package: "NMPackage-проект",
    project_package_desc:
      "Экспортируйте проект как переносимый .nxp-файл, которым можно поделиться или импортировать в другую установку Nexo Maker.",
    production_pack: "Продакшн-пак",
    production_pack_desc:
      "Экспортируйте готовый для сервера пак с настраиваемыми экспортёрами для каждого типа контента.",
    nexo_format_desc:
      "Экспорт проекта в формат плагина Nexo для Paper/Spigot-серверов.",
    itemsadder_format_desc:
      "Экспорт проекта в формат плагина ItemsAdder для Paper/Spigot-серверов.",
    export_format_generic: "Экспорт проекта в формат {format}.",
    generating_package: "Создание пакета {format}...",
    please_wait_export: "Пожалуйста, подождите, пока готовится экспорт.",
    built_in: "Встроенный",
    source: "Источник",
    generating: "Создание...",
    export_format: "Экспорт {format}",
    install_expansions_export:
      "Установите расширения с форматами экспорта, чтобы увидеть больше вариантов.",
    note: "Заметка",
    only_can_export_shown: "Показаны только форматы с",
    are_shown_here: "здесь",

    // Backup section
    backup: "Резервные копии",
    backup_desc:
      "Создавайте временные резервные копии проекта, которые можно восстановить. Регулярные бэкапы помогут защитить работу от случайных изменений или повреждений.",
    create_backup: "Создать резервную копию",
    create_backup_desc:
      "Создайте резервную копию проекта с меткой времени, которую можно восстановить позже.",

    // Delete Project section
    delete_project: "Удалить проект",
    delete_project_desc:
      "Навсегда удалить проект из системы. Это действие нельзя отменить — при необходимости сначала создайте резервную копию.",
    delete_project_action: "Удалить проект",
    delete_project_action_desc:
      "Навсегда удалить этот проект. Это действие нельзя отменить.",
    delete_project_title: "Удалить проект",

    // Plugin Manager
    add_plugin: "Добавить плагин",
    remove_plugin: "Удалить плагин",
    remove_plugin_title: "Удалить плагин",
    drag_drop_jar: "Перетащите сюда .jar-файлы",
    click_browse: "или нажмите, чтобы выбрать",
    no_plugins: "Плагины не установлены",
    upload_jar_extend:
      "Загрузите .jar-файлы, чтобы расширить функциональность сервера",
    plugin_name: "Название плагина",
    file_name: "Имя файла",
    file_size: "Размер файла",
    search_plugins: "Поиск плагинов...",

    // Instances Manager
    create_instance: "Создать экземпляр",
    delete_instance: "Удалить",
    rename_instance: "Переименовать",
    switch_version: "Переключить",
    cancel: "Отмена",
    ok: "ОК",
    confirm: "Подтвердить",
    switch_instance_title: "Переключить версию сервера",
    switch_instance_message:
      "Переключение версии сервера перезапустит тестовый сервер. Продолжить?",
    cannot_delete: "Невозможно удалить",
    cannot_delete_active:
      "Нельзя удалить активный экземпляр. Сначала переключитесь на другую версию.",
    delete_server_instance: "Удалить экземпляр сервера",
    delete_instance_confirm:
      "Удалить «{name}»? Все данные сервера, плагины и миры будут безвозвратно удалены.",
    instance_deleted: "Экземпляр удалён",
    deleted_instance: "Экземпляр «{name}» удалён",
    error: "Ошибка",
    failed_delete_instance: "Не удалось удалить экземпляр",
    failed_rename_instance: "Не удалось переименовать экземпляр",
  },

  upgrade: {
    purchase_tab: "Покупка",
    activate_tab: "Активация",
    unlock_premium: "Откройте Nexo Maker Premium",
    elevate_experience:
      "Получите все премиум-функции и возможности",
    core_features: "Основные возможности",
    extras: "Дополнения",
    unlimited_projects: "Неограниченные проекты",
    unlimited_plugins:
      "Неограниченные плагины для тестового сервера",
    expansions_store: "Доступ к магазину расширений",
    load_expansions:
      "Загрузка внутренних и внешних расширений",
    edit_server_settings:
      "Редактирование настроек сервера в приложении",
    content_templates: "Шаблоны контента",
    priority_support: "Приоритетная поддержка",
    beta_features: "Доступ к бета-функциям",
    latest_updates: "Получайте последние обновления первыми",
    app_themes: "Темы приложения",
    premium_badge: "Значок премиум-пользователя",
    starring_modules: "Избранные модули",
    premium_personal: "Nexo Maker Premium Personal",
    lifetime_access: "Пожизненный доступ ко всем премиум-функциям",
    price: "€15",
    one_time_payment: "единоразовый платёж",
    purchase_now: "Купить сейчас",
    activate_premium: "Активировать Nexo Maker Premium",
    already_purchased:
      "Уже купили? Введите ключ активации ниже",
    activation_code: "Код активации",
    paste: "Вставить",
    where_activation_code: "Где взять код активации?",
    need_help: "Нужна помощь?",
    verify_activate: "Проверить и активировать",
    back: "Назад",
  },

  modules: {
    attackKnockback: {
      display: "Отбрасывание при атаке",
      description:
        "Определяет, насколько сильно цель отбрасывается при ударе этим предметом.",
    },
    attackSpeed: {
      display: "Скорость атаки",
      description:
        "Определяет базовое количество здоровья, снимаемое за удар при использовании предмета.",
    },
    baseMaterial: {
      display: "Базовый материал",
      description: "Определяет материал, на котором основан предмет.",
    },
    "block-drops": {
      display: "Выпадение из блока",
      description:
        "Настройте, какие предметы выпадают при разрушении блока",
    },
    "block-explosion-resistance": {
      display: "Устойчивость к взрывам",
      description:
        "Определяет, насколько блок устойчив к взрывам",
    },
    "block-gravity": {
      display: "Подвержен гравитации",
      description:
        "Заставляет блок падать без опоры (как песок/гравий)",
    },
    "block-hardness": {
      display: "Прочность блока",
      description:
        "Задаёт прочность блока (как долго он разрушается)",
    },
    "block-light-emission": {
      display: "Излучение света",
      description:
        "Задаёт уровень света, излучаемый блоком (0–15)",
    },
    "block-mining-level": {
      display: "Уровень добычи",
      description:
        "Минимальный уровень инструмента для добычи этого блока",
    },
    "block-mining-tool": {
      display: "Инструмент добычи",
      description: "Какой инструмент нужен для добычи блока",
    },
    "block-placement-rules": {
      display: "Правила размещения",
      description:
        "Настройте, где и как можно размещать этот блок",
    },
    "block-storage": {
      display: "Хранилище",
      description:
        "Настройте блок как контейнер с настраиваемым инвентарём",
    },
    blockBreakSpeed: {
      display: "Скорость разрушения блоков",
      description: "Определяет, насколько быстро ломаются блоки.",
    },
    blockInteractionRange: {
      display: "Дальность взаимодействия с блоками",
      description:
        "Определяет, на каком расстоянии можно взаимодействовать с блоками.",
    },
    consumable: {
      display: "Потребляемый",
      description:
        "Позволяет использовать предмет как зелье (потреблять).",
    },
    "consume-anim": {
      display: "Анимация потребления",
      description:
        "Анимация, воспроизводимая при потреблении предмета.",
    },
    consume_effects: {
      display: "Эффекты при потреблении",
      description:
        "Эффекты при потреблении этого предмета (зелья, телепорт, звуки).",
    },
    consume_particles: {
      display: "Частицы при потреблении",
      description:
        "Показывать ли частицы при потреблении предмета.",
    },
    consume_seconds: {
      display: "Длительность потребления",
      description:
        "Время в секундах на потребление предмета.",
    },
    consume_sound: {
      display: "Звук потребления",
      description: "Звук, воспроизводимый при потреблении предмета.",
    },
    recipe: {
      display: "Рецепты",
      description: "Задаёт рецепты крафта для создания предмета",
    },
    customModelData: {
      display: "Custom Model Data",
      description:
        "Задать Custom Model Data для ресурс-паков.",
    },
    damage: {
      display: "Урон",
      description:
        "Определяет, сколько урона наносит предмет при атаке.",
    },
    disableEnchanting: {
      display: "Отключить зачарование",
      description:
        "Отключает возможность зачаровывать предмет.",
    },
    displayTransform: {
      display: "Display Transform",
      description:
        "Определяет, какой вид модели используется для отображения мебели",
    },
    durability: {
      display: "Прочность",
      description:
        "Максимальное количество использований до поломки.",
    },
    enchantable: {
      display: "Зачаруемый",
      description:
        "Задайте максимальную стоимость зачарования в столе зачарований",
    },
    enchantmentGlintOverride: {
      display: "Переопределение блеска зачарования",
      description:
        "Задаёт переопределение состояния блеска зачарования.",
    },
    equippable: {
      display: "Экипируемый",
      description: "Позволяет надевать предмет в слоты брони.",
    },
    "exclude-from-inventory": {
      display: "Исключить из инвентаря",
      description:
        "Отключает отображение предмета в GUI плагина Nexo",
    },
    "food_can-always-eat": {
      display: "Можно есть всегда",
      description:
        "Можно ли игроку есть эту еду даже когда сыт.",
    },
    "furniture-block_light": {
      display: "Свет от блока",
      description: "Уровень света блока для мебели",
    },
    "furniture-block_sounds-break_sound": {
      display: "Звук разрушения",
      description: "Звук при разрушении мебели",
    },
    "furniture-block_sounds-fall_sound": {
      display: "Звук падения",
      description: "Звук при падении на мебель",
    },
    "furniture-block_sounds-hit_sound": {
      display: "Звук удара",
      description: "Звук при ударе по мебели",
    },
    "furniture-block_sounds-place_sound": {
      display: "Звук установки",
      description: "Звук при установке мебели",
    },
    "furniture-block_sounds-step_sound": {
      display: "Звук шага",
      description: "Звук при шаге по мебели",
    },
    "furniture-display-transform": {
      display: "Display Transform",
      description: "Установить display transform для мебели",
    },
    "furniture-positioning": {
      display: "Позиционирование",
      description:
        "Тип сущности мебели (вертикальная = armor_stand, поверхностная = item_frame)",
    },
    "furniture-sit_height": {
      display: "Высота сидения",
      description:
        "Высота, на которой игрок сидит на этой мебели",
    },
    "furniture-drop-silktouch": {
      display: "Выпадает только с шёлковым касанием",
      description:
        "Мебель выпадает только при использовании шёлкового касания",
    },
    "furniture-hitbox-barrier": {
      display: "Хитбокс-барьер",
      description:
        "Настройте хитбокс-барьер мебели как размер по координатам",
    },
    "furniture-hitbox-interactions": {
      display: "Взаимодействия хитбокса",
      description: "Настройте взаимодействия хитбокса мебели",
    },
    "furniture-hitbox-shulkers": {
      display: "Хитбокс-шалкеры",
      description: "Настройте хитбокс мебели для шалкеров",
    },
    "furniture-limited_placing-floor": {
      display: "Разрешить установку на пол",
      description: "Разрешить установку на пол",
    },
    "furniture-limited_placing-roof": {
      display: "Разрешить установку на потолок",
      description: "Разрешить установку мебели на потолок",
    },
    "furniture-limited_placing-type": {
      display: "Тип ограниченной установки",
      description: "Тип ограниченной установки для мебели",
    },
    "furniture-limited_placing-wall": {
      display: "Разрешить установку на стену",
      description: "Разрешить установку на стену",
    },
    "furniture-loot": {
      display: "Лут мебели",
      description: "Настройте выпадение предметов из мебели",
    },
    "furniture-restricted_rotation": {
      display: "Ограниченное вращение",
      description: "Ограничить вращение мебели",
    },
    "furniture-rotatable": {
      display: "Вращаемая",
      description: "Сделать мебель вращаемой",
    },
    "furniture-sky_light": {
      display: "Небесный свет",
      description: "Уровень небесного света для мебели",
    },
    "furniture-tracking-rotation": {
      display: "Отслеживание вращения",
      description: "Включить отслеживание вращения мебели",
    },
    gravity: {
      display: "Гравитация",
      description:
        "Определяет, влияет ли гравитация на предмет после выбрасывания.",
    },
    hideTooltip: {
      display: "Скрыть подсказку",
      description:
        "Полностью скрывает подсказку при наведении на предмет",
    },
    jumpStrength: {
      display: "Сила прыжка",
      description: "Определяет прибавку к силе прыжка.",
    },
    knockbackResistance: {
      display: "Сопротивление отбрасыванию",
      description: "Определяет сопротивление отбрасыванию.",
    },
    luck: {
      display: "Удача",
      description: "Определяет уровень удачи.",
    },
    "max-health": {
      display: "Максимальное здоровье",
      description: "Определяет максимальное здоровье.",
    },
    maxAbsorption: {
      display: "Максимальное поглощение",
      description: "Определяет максимальное поглощение урона.",
    },
    maxStackSize: {
      display: "Максимальный размер стопки",
      description:
        "Определяет максимальное количество предметов в одной стопке.",
    },
    "minimal-type": {
      display: "Минимальный тип",
      description:
        "Минимальный тип инструмента, необходимый для получения дропа с блока",
    },
    miningEfficiency: {
      display: "Эффективность добычи",
      description: "Определяет прибавку к скорости добычи.",
    },
    movementEfficiency: {
      display: "Эффективность передвижения",
      description: "Определяет прибавку к скорости передвижения.",
    },
    nutrition: {
      display: "Питательность",
      description: "Задаёт питательность еды.",
    },
    repairable: {
      display: "Материалы для починки",
      description:
        "Какие предметы можно использовать в наковальне для починки",
    },
    saturation: {
      display: "Насыщение",
      description: "Задаёт уровень насыщения для еды.",
    },
    "stringblock-block_sounds-break_sound": {
      display: "Звук разрушения",
      description: "Звук при разрушении блока",
    },
    "stringblock-block_sounds-place_sound": {
      display: "Звук установки",
      description: "Звук при установке блока",
    },
    "stringblock-block_sounds-step_sound": {
      display: "Звук шага",
      description: "Звук при ходьбе по блоку",
    },
    toolMaterial: {
      display: "Тип инструмента",
      description:
        "Выберите тип инструмента и уровень материала.",
    },
    unbreakable: {
      display: "Несломаемый",
      description:
        "Предотвращает потерю прочности, сохраняя предмет целым.",
    },
    useCooldown: {
      display: "Кулдаун использования",
      description:
        "Применяет кулдаун ко всем совпадающим предметам при использовании",
    },
  },

  github: {
    // Header & User Menu
    github_profile: "Профиль GitHub",
    sign_out: "Выйти",

    // Repository & Branch Selectors
    switch_repository: "Сменить репозиторий",
    search_repositories: "Поиск репозиториев...",
    create_new_repository: "+ Создать новый репозиторий",
    switch_branch: "Сменить ветку",
    search_branches: "Поиск веток...",
    no_branches_found: "Ветки не найдены",
    create_new_branch: "+ Создать новую ветку",
    create_branch_title: "Создать новую ветку",
    from: "От",
    branch_name_placeholder: "имя-ветки",
    cancel: "Отмена",
    create: "Создать",

    // Actions
    push: "Push",
    pull: "Pull",

    // Sidebar Navigation
    changes: "Изменения",
    commits: "Коммиты",
    backups: "Резервные копии",
    team: "Команда",

    // Changes View
    pending_changes: "Ожидающие изменения",
    change_waiting_singular: "изменение ожидает отправки",
    changes_waiting_plural: "изменений ожидают отправки",
    created: "Создано",
    removed: "Удалено",
    modified: "Изменено",
    added: "Добавлено",
    deleted: "Удалено",
    no_pending_changes: "Нет ожидающих изменений",
    make_changes_to_see:
      "Внесите изменения в проект, чтобы увидеть их здесь",
    item: "элемент",

    // Commits View
    recent_commits: "Последние коммиты",
    commit: "коммит",
    commits_plural: "коммитов",
    no_commits_yet: "Коммитов пока нет",
    push_first_changes:
      "Отправьте первые изменения, чтобы увидеть историю коммитов",
    files: "файлов",

    // Backups View
    backups_title: "Резервные копии",
    git_stashes_snapshots: "Git-стэши и снимки",
    create_backup: "Создать резервную копию",
    backup: "Резервная копия",
    no_backups_yet: "Резервных копий пока нет",
    create_backup_to_save:
      "Создайте резервную копию, чтобы сохранить текущее состояние",
    delete_backup: "Удалить резервную копию",
    delete_backup_confirm:
      "Удалить эту резервную копию?\n\nЭто действие нельзя отменить.",
    error_restoring_backup:
      "Ошибка восстановления резервной копии",
    error: "Ошибка",
    ok: "ОК",

    // Team View
    team_members: "Участники команды",
    member: "участник",
    members: "участников",
    invite: "Пригласить",
    owner: "Владелец",
    commits_label: "коммитов",
    verified: "Подтверждено",
    no_team_members: "Участников команды пока нет",
    invite_collaborators:
      "Приглашайте коллег для совместной работы",

    // Setup Home
    connect_to_github: "Подключиться к GitHub",
    sync_project_desc:
      "Синхронизируйте проект с репозиторием GitHub для совместной работы и резервного копирования",
    create_new_repo: "Создать новый репозиторий",
    connect_repository: "Подключить репозиторий",

    // Create Repository
    create_repository: "Создать репозиторий",
    repository_name: "Название репозитория",
    creating: "Создание...",

    // Connect Repository
    connect_repo_title: "Подключить репозиторий",
    private: "Приватный",
    public: "Публичный",
    updated: "Обновлено",
    connecting: "Подключение...",

    // Invite Team Member
    invite_team_member: "Пригласить участника",
    github_username: "GitHub-ник",
    username_placeholder: "username",
    inviting: "Приглашение...",
    send_invitation: "Отправить приглашение",

    // Login
    sign_in_to_github: "Войти в GitHub",
    connect_account_desc:
      "Подключите аккаунт GitHub для синхронизации и управления проектами",
    sign_in_with_github: "Войти через GitHub",

    // Notifications
    github_invitation: "Приглашение GitHub",
    accept: "Принять",
    decline: "Отклонить",
  },

  tutorial: {
    // UI elements
    skip_tutorial: "Пропустить обучение",
    previous: "Назад",
    skip_title: "Пропустить обучение?",
    skip_message:
      "Вы уверены, что хотите пропустить обучение? Его всегда можно перезапустить из меню настроек.",
    skip_confirm: "Пропустить",
    skip_cancel: "Продолжить обучение",
    target_not_found:
      "Хм, я не могу найти то, что ищу здесь... Перейдите куда-нибудь, чтобы я мог продолжить обучение! 🔍",

    // Step 0 - Hello
    step_0_text:
      "Привет! Меня зовут ~Echo~, я живу внутри вашего ~Nexo Maker~! 👋",
    step_0_button_0: "Продолжить",

    // Step 1 - Intro
    step_1_text:
      "Я помогу тебе освоить основы. Давай начнём с создания первого проекта!",
    step_1_button_0: "Звучит отлично!",

    // Step 2 - New project button
    step_2_text:
      "Нажми эту кнопку, чтобы создать ~новый проект~!",

    // Step 3 - Select format
    step_3_text:
      "Выбери ~формат проекта~, нажав на один из вариантов!",

    // Step 4 - Format explanation
    step_4_text:
      "Формат определяет доступные опции редактирования. Его можно изменить позже, и контент всё равно можно экспортировать в другие форматы!",
    step_4_button_0: "Продолжить",

    // Step 5 - Continue button
    step_5_text: "Идём дальше!",

    // Step 6 - Project info
    step_6_text:
      "Настрой проект, указав информацию на этом экране.",

    // Step 7 - Plugins screen
    step_7_text:
      "Отлично! Теперь мы на экране ~плагинов~. Его ~можно пропустить~, если сейчас не нужно добавлять плагины. Но они понадобятся, чтобы ~тестировать контент~ позже.",
    step_7_button_0: "Продолжить",

    // Step 8 - Add plugins
    step_8_text:
      "Добавь плагины, ~перетащив их~ на этот экран, либо ~нажми Далее~, чтобы продолжить без них.",

    // Step 9 - Terms
    step_9_text:
      "Прочитай ~условия использования~, если ещё не читал, прими их и ~нажми Завершить~, чтобы создать проект!",

    // Step 10 - Magic add button
    step_10_text:
      "Это ~Волшебная кнопка добавления~! Нажми её, чтобы добавить в проект новые компоненты. Предметы, блоки, сущности — всё добавляется отсюда.",

    // Step 11 - Create item
    step_11_text: "Давай начнём с создания ~предмета~!",

    // Step 12 - Item name
    step_12_text: "Дай предмету имя и ID и нажми Далее",

    // Step 13 - Assets screen
    step_13_text:
      "Вот где начинается настоящее. Здесь можно сбросить любые ~текстуры~, ~модели~ или ~bbmodels~. Можно использовать ~Чертежи~ — это конструктор предметов по шаблону. Выбери хотя бы текстуру и нажми Далее.",

    // Step 14 - Create namespace
    step_14_text:
      "Ой, похоже, в твоём проекте ещё нет папки и пространства имён. Проектам Nexo Maker нужны пространства имён для организации ресурсов. Нажми эту кнопку, чтобы создать и папку, и пространство имён",

    // Step 15 - Select namespace
    step_15_text:
      "Отлично! Пространство имён готово! Теперь выбери его, нажав на него",

    // Step 16 - Create item finish
    step_16_text:
      "Отлично! Нажми Завершить, чтобы создать ~первый предмет~",

    // Step 17 - Item editor intro
    step_17_text:
      "Добро пожаловать в ~Редактор предмета~! Здесь ты настраиваешь предметы. Давай покажу, как добавить модули!",
    step_17_button_0: "Покажи!",

    // Step 18 - Add module button
    step_18_text:
      "Нажми кнопку ~Добавить модуль~, чтобы увидеть все доступные модули для предмета!",

    // Step 19 - Select module
    step_19_text:
      "Теперь выбери любой ~модуль~, который хочешь добавить. Модули определяют поведение и свойства предмета!",

    // Step 20 - Close module menu
    step_20_text:
      "Отлично! Теперь ~кликни где-нибудь вне~ меню модулей, чтобы закрыть его и увидеть предмет.",

    // Step 21 - 3D preview
    step_21_text:
      "Это ~3D-превью~! Ты можешь ~вращать~ предмет перетаскиванием. Попробуй!",
    step_21_button_0: "Круто!",

    // Step 22 - Modules panel
    step_22_text:
      "Это ~Панель модулей~! Их можно ~перетаскивать~, чтобы менять порядок, ~нажимать~ для редактирования значений и удалять кнопкой ~X~.",
    step_22_button_0: "Понял!",

    // Step 23 - Assets section
    step_23_text:
      "~Раздел ресурсов~ показывает текстуры и модели предмета!",
    step_23_button_0: "Отлично!",

    // Step 24 - Environment intro
    step_24_text:
      "Теперь покажу по-настоящему крутую штуку — ~Окружение~! Здесь можно тестировать свои творения на настоящем сервере Minecraft!",
    step_24_button_0: "Давай посмотрим!",

    // Step 25 - Environment button
    step_25_text:
      "Нажми кнопку ~Окружение~ в боковой панели — ту, что с индикатором статуса!",

    // Step 26 - Opening environment
    step_26_text: "Открываем Окружение...",

    // Step 27 - Console intro
    step_27_text:
      "Добро пожаловать в ~Окружение~! Это ~Консоль~ — здесь отображается вывод сервера, и ты можешь вводить команды, как на обычном сервере Minecraft!",
    step_27_button_0: "Круто!",

    // Step 28 - Start button
    step_28_text:
      "Это кнопка ~Запустить~! Нажми её, чтобы запустить тестовый сервер!",

    // Step 29 - Server IP
    step_29_text:
      "Нажми на ~IP сервера~, чтобы скопировать его! По нему можно подключиться в Minecraft, когда сервер запустится.",

    // Step 30 - IP copied
    step_30_text:
      "Отлично! IP скопирован. Теперь вставь его в меню мультиплеера Minecraft, чтобы подключиться к серверу!",
    step_30_button_0: "Супер!",

    // Step 31 - Sync button
    step_31_text:
      "А это кнопка ~Синхронизировать~! Когда ты меняешь предметы в Nexo Maker, нажми её, чтобы обновить их на сервере ~без перезапуска~. Изменения появятся в игре мгновенно!",
    step_31_button_0: "Это потрясающе!",

    // Step 32 - Finish
    step_32_text:
      "И это основы! Теперь ты умеешь ~создавать предметы~, ~редактировать их~ и ~тестировать~ на живом сервере Minecraft. Удачи в творчестве! 🎮✨",
    step_32_button_0: "Спасибо, Echo!",
  },
};
