import { Bot, BotController, FALLBACK_COMMAND, WELCOME_INTENT_NAME, WELCOME_INTENT_SLOTS, HELP_INTENT_NAME, HELP_INTENT_SLOTS } from 'umbot';
import { setText } from './utils';
import { AlisaAdapter, TelegramAdapter } from 'umbot/plugins';
import { FileAdapter } from 'umbot/plugins';

const bot = new Bot();
bot.setAppMode('strict_prod');

bot.use(new AlisaAdapter());
bot.use(new TelegramAdapter());

bot.use(new FileAdapter());

bot.setAppConfig({
    env: './.env',
    isLocalStorage: true,
});

bot.setPlatformParams({
    welcome_text: 'Привет, пилот! 🏎💨\nДобро пожаловать в комьюнити Fm1p1ss!\n\nСимрейсинг — это не просто кручение руля в одиночку. Это про поиск единомышленников, соперничество на трассе и помощь друг другу. Здесь мы собираемся, чтобы вместе покорять трассы в Assetto Corsa Competizione — от первых кругов до серьёзных баттлов.\n\nВыбери нужный раздел в меню ниже, чтобы начать 👇',
    help_text: 'Не нашли нужного варианта?\nнажимайте кнопку снизу',
    empty_text: '@AcetagtBot - bot канала Fmp1lss\n',
    intents: [],
});

// --- Переиспользуемые функции ---
/** Ответ: "Выбери, что тебе нужно 👇 🟢 Бесплатные сетапы — ..." */
function __setups_menu(ctrl: BotController): void {
    setText(ctrl, 'Выбери, что тебе нужно 👇\n\n🟢 Бесплатные сетапы — базовые настройки, чтобы сразу поехать стабильно.\n💎 Платные сетапы — пуш и сейв под конкретную машину (пак действующих трасс).');
    ctrl.buttons.addBtn('🟢 Бесплатные', '', { command: '[go:5]' }, { inline: true });
    ctrl.buttons.addBtn('💎 Платные (push / save)', '', { command: '[go:6]' }, { inline: true });
    ctrl.buttons.addBtn('🔙 Назад', '', { command: '[go:7]' }, { inline: true });
}

/** Ответ: "Держи базовый сетап для BMW M4 GT3 🏎️ Этот конфи..." */
function __setup_bmw(ctrl: BotController): void {
    setText(ctrl, 'Держи базовый сетап для BMW M4 GT3 🏎️\n\nЭтот конфиг дает хорошую стабильность на выходе из поворотов и понятную управляемость. Отличная отправная точка, чтобы привыкнуть к развесовке немки.\n\n📥 Как скачать файл:\nНажми на кнопку ниже. Если откроется страница с непонятным текстом (кодом) — не пугайся! Это нормально. \nПросто нажми правой кнопкой мыши (или зажми палец на телефоне) и выбери «Сохранить как...». Сохрани файл с расширением .json или .zip в папку сетапов ACC.');
    ctrl.buttons.addBtn('🔙 Назад к выбору', '', { command: '[go:5]' }, { inline: true });
    ctrl.buttons.addLink('📥 Скачать сетап BMW', 'https://raw.githubusercontent.com/4mp1lss/fm1p1ss-setups/refs/heads/main/HYMO_M4GT3_MON_SR_v1.10.1.json');
    ctrl.card.isOne = true;
    ctrl.card.addImage('', '', '');
}

/** Ответ: "Держи базовый сетап для Aston Martin V8 🏎️ Брита..." */
function __setup_aston(ctrl: BotController): void {
    setText(ctrl, 'Держи базовый сетап для Aston Martin V8 🏎️\n\nБританский характер требует аккуратной работы с педалью. Этот сетап делает машину более предсказуемой в медленных поворотах и стабильной на прямых.\n\n📥 Как скачать:\nНажми на кнопку ниже. Если браузер покажет страницу с кодом — это нормально! Просто сохрани файл вручную («Сохранить как...») и закинь его в игру.\n\nФайл ждет тебя по кнопке 👇');
    ctrl.buttons.addBtn('🔙 Назад к выбору', '', { command: '[go:5]' }, { inline: true });
    ctrl.buttons.addLink('📥 Скачать сетап ', 'https://raw.githubusercontent.com/4mp1lss/fm1p1ss-setups/refs/heads/main/HYMO_AMV8_MON_SR_v1.10.3.json');
}

/** Ответ: "Держи базовый сетап для Ford Mustang GT3 🏎️ Муст..." */
function __setup_mustang(ctrl: BotController): void {
    setText(ctrl, 'Держи базовый сетап для Ford Mustang GT3 🏎️\n\nМустанг — это мощь, но требует уважения. Этот базовый конфиг поможет усмирить его дикий нрав на выходе из апексов и даст больше контроля на торможении.\n\nФайл прикреплён ниже. Жги резину правильно! 🔥');
    ctrl.buttons.addBtn('🔙 Назад к выбору', '', { command: '[go:5]' }, { inline: true });
    ctrl.buttons.addLink('📥 Скачать сетап ', '');
}

/** Ответ: "🟢 Бесплатные сетапы Fm1p1ss С чего начинается си..." */
function __setups_free(ctrl: BotController): void {
    setText(ctrl, '🟢 Бесплатные сетапы Fm1p1ss\n\nС чего начинается симрейсинг? Конечно, с базовых настроек! Чтобы тебе не пришлось страдать с дефолтом, мы собрали рабочие сетапы, которые дают уверенность на трассе.\n\nПокатался на базе, понял машину? Тогда заглядывай в раздел с платными Push/Save сетапами, чтобы выжимать максимум.\n\nА пока — выбирай тачку 👇');
    ctrl.buttons.addBtn('🇩🇪 BMW M4 GT3', '', { command: '[go:8]' }, { inline: true });
    ctrl.buttons.addBtn('🇬🇧 Aston Martin V8', '', { command: '[go:9]' }, { inline: true });
    ctrl.buttons.addBtn('🇺🇸 Ford Mustang GT3', '', { command: '[go:10]' }, { inline: true });
    ctrl.buttons.addBtn('🔙 Назад', '', { command: '[go:7]' }, { inline: true });
}

/** Ответ: "💎 Платные сетапы от Fm1p1ss Это не базовые настр..." */
function __setups_paid(ctrl: BotController): void {
    setText(ctrl, '💎 Платные сетапы от Fm1p1ss\n\nЭто не базовые настройки, а выжатые сетапы под конкретную машину — с проверкой на актуальном паке трасс ACC.\n\nЧто выбираешь? 👇');
    ctrl.buttons.addBtn('🏎 Push-сетап — 399 ₽', '', { command: '[go:11]' }, { inline: true });
    ctrl.buttons.addBtn('🛡 Save-сетап — 299 ₽', '', { command: '[go:12]' }, { inline: true });
    ctrl.buttons.addBtn('🔙 Назад', '', { command: '[go:7]' }, { inline: true });
}

/** Ответ: "🏎 Push-сетап — 399 ₽ Агрессивная настройка под б..." */
function __paid_push(ctrl: BotController): void {
    setText(ctrl, '🏎 Push-сетап — 399 ₽\n\nАгрессивная настройка под быстрый круг: машина едет на пределе, но требует аккуратной работы рулём.\n\n⚠️ Важно: цена за сетап под ОДНУ конкретную машину (действует на всём актуальном паке трасс).\n\n⚙️ Как получить:\n1. Нажми «💳 Оплатить 399 ₽» ниже.\n2. Переведи 399 ₽ через DonationAlerts или на карту -.\n3. После оплаты ОБЯЗАТЕЛЬНО напиши мне в личку @[ТВОЙ_НИК] и прикрепи скриншот чека, а также укажи машину, под которую нужен сетап.\n\nЯ выдам файл вручную в течение дня. Спасибо за поддержку! 🚀');
    ctrl.buttons.addLink('💳 Оплатить 399 ₽(DONATIONALERTS)', 'https://www.donationalerts.com/r/4mp1lss3');
    ctrl.buttons.addBtn('🔙 Назад', '', { command: '[go:6]' }, { inline: true });
}

/** Ответ: "🛡 Save-сетап — 299 ₽ Стабильная настройка под дл..." */
function __paid_save(ctrl: BotController): void {
    setText(ctrl, '🛡 Save-сетап — 299 ₽\n\nСтабильная настройка под длинную гонку: машина предсказуема, резина живёт, ошибки прощает.\n\n⚠️ Важно: цена за сетап под ОДНУ конкретную машину (действует на всём актуальном паке трасс).\n\n⚙️ Как получить:\n1. Нажми «💳 Оплатить 299 ₽» ниже.\n2. Переведи 299 ₽ через DonationAlerts или на карту -.\n3. После оплаты ОБЯЗАТЕЛЬНО напиши мне в личку @[ТВОЙ_НИК] и прикрепи скриншот чека, а также укажи машину, под которую нужен сетап.\n\nЯ выдам файл вручную в течение дня. Спасибо за поддержку! 🚀');
    ctrl.buttons.addLink('💳 Оплатить 299 ₽ (DONATIONALERTS)', 'https://www.donationalerts.com/r/4mp1lss3');
    ctrl.buttons.addBtn('🔙 Назад', '', { command: '[go:6]' }, { inline: true });
}

/** Ответ: "📚 Раздел «Обучение» Здесь всё, что поможет ехать..." */
function __learning_menu(ctrl: BotController): void {
    setText(ctrl, '📚 Раздел «Обучение»\n\nЗдесь всё, что поможет ехать быстрее: разборы трасс и свежий сетап недели.\n\nЧто изучаем? 👇');
    ctrl.buttons.addBtn('🔥 Сетап недели', '', { command: '[go:13]' }, { inline: true });
    ctrl.buttons.addBtn('🗺️ Разборы трасс', '', { command: '[go:14]' }, { inline: true });
    ctrl.buttons.addBtn('🔙 Назад', '', { command: '[go:7]' }, { inline: true });
}

/** Ответ: "🔥 Сетап недели: Ford Mustang GT3 на Монце 🇮🇹 Н..." */
function __weekly_setup(ctrl: BotController): void {
    setText(ctrl, '🔥 Сетап недели: Ford Mustang GT3 на Монце 🇮🇹\n\nНа этой неделе тестируем Мустанга! На пуш-сетапе удалось выбить 1:47.3 (потребовалось 4 гонки, чтобы привыкнуть).\n\n🏎️ Ощущения от машины: очень интересная, кайфовая, но пока дико нестабильная. Задняя ось живёт своей жизнью. Как ехать стабильные низкие 47-е (и уж тем более 46-е) — пока загадка.\n\n💾 Забирай файл ниже. \n⚠️ Важно: если после нажатия откроется страница с кодом, просто сохрани её вручную через «Сохранить как...». \n\nПробуй, тестируй, подстраивай под себя! Если найдёшь секрет стабильности — обязательно');
    ctrl.buttons.addLink('💬 Обсудить в чате', 'https://t.me/Fm1plss');
    ctrl.buttons.addBtn('🔔 Напомнить о следующем', '', { command: '[go:15]' }, { inline: true });
    ctrl.buttons.addBtn('🔙 Назад', '', { command: '[go:2]' }, { inline: true });
    ctrl.buttons.addLink('📥Скачать', 'https://raw.githubusercontent.com/4mp1lss/fm1p1ss-setups/refs/heads/main/PUSH_Racing_Ford.json');
}

/** Ответ: "🗺️ Разборы трасс ACC Знание траектории решает вс..." */
function __track_guides(ctrl: BotController): void {
    setText(ctrl, '🗺️ Разборы трасс ACC\n\nЗнание траектории решает всё! Выбирай трассу и смотри разбор ключевых точек и поворотов. 🏎️💨\n\nЧто учим сегодня? 👇');
    ctrl.buttons.addBtn('🇮🇹 Монца', '', '', { inline: true });
    ctrl.buttons.addBtn('🇧🇪 Спа-Франкоршам', '', '', { inline: true });
    ctrl.buttons.addBtn('🇩🇪 Нюрбургринг', '', '', { inline: true });
    ctrl.buttons.addBtn('🔙 Назад', '', { command: '[go:7]' }, { inline: true });
}

/** Действие: установить переменную subscribed_to_weekly */
function __weekly_subscribe(ctrl: BotController): void {
    ctrl.userData.subscribed_to_weekly = 'true';
    setText(ctrl, 'Готово! 🔔\n\nТеперь я буду напоминать тебе лично, когда выйдет новый «Сетап недели». Ничего не пропустишь.\n\nКуда дальше? 👇');
    ctrl.buttons.addBtn('🔙 Назад', '', { command: '[go:13]' }, { inline: true });
    ctrl.buttons.addBtn('🏎 В главное меню', '', { command: '[go:16]' }, { inline: true });
}

/** Ответ: "❤️ Поддержи развитие Fm1p1ss Создание качественны..." */
function __support_menu(ctrl: BotController): void {
    setText(ctrl, '❤️ Поддержи развитие Fm1p1ss\n\nСоздание качественных сетапов, разборы трасс и развитие комьюнити требуют времени и сил. \n\nЕсли ты хочешь получить продвинутую настройку под свою машину — переходи в раздел платных сетапов. Если просто хочешь отблагодарить проект — сделай донат. \n\nЛюбая поддержка помогает делать контент ещё круче! 🚀');
    ctrl.buttons.addBtn('🏎 Купить сетап (Push / Save)', '', { command: '[go:6]' }, { inline: true });
    ctrl.buttons.addBtn('☕ Просто донат', '', { command: '[go:17]' }, { inline: true });
    ctrl.buttons.addBtn('🔙 Назад', '', { command: '[go:7]' }, { inline: true });
}

/** Ответ: "☕ Поддержать проект на Redbull 😉 Если ты не хоче..." */
function __support_donate(ctrl: BotController): void {
    setText(ctrl, '☕ Поддержать проект на Redbull 😉\n\nЕсли ты не хочешь покупать сетапы, но хочешь сказать спасибо за бесплатные файлы и разборы — можешь задонатить любую комфортную сумму. Это очень мотивирует!\n\nСпасибо тебе огромное! 🙏\nКарта - ');
    ctrl.buttons.addLink('☕ Донат (DonationAlerts)', 'https://www.donationalerts.com/r/4mp1lss3');
    ctrl.buttons.addBtn('🔙 Назад', '', { command: '[go:3]' }, { inline: true });
}

/** Ответ: "🏁 Fm1p1ss — это про любовь к скорости Меня зовут..." */
function __about(ctrl: BotController): void {
    setText(ctrl, '🏁 Fm1p1ss — это про любовь к скорости\n\nМеня зовут Влад, мне 21 год, и я развиваю это сообщество, чтобы мы могли вместе катать в ACC, обмениваться опытом и просто классно проводить время.\n\n🔗 Мой основной канал (стримы, нарезки, анонсы): @Fm1p1ss\n\nПодписывайся, чтобы не пропустить новые сетапы и движухи! 👇');
    ctrl.buttons.addLink('📢 Перейти в канал', 'https://t.me/Fm1plss');
    ctrl.buttons.addBtn('🔙 Назад', '', { command: '[go:7]' }, { inline: true });
}

// --- Кнопки с переходом на блок ---
/** Кнопка «🏁 Сетапы» → response «setups_menu» */
bot.addAction('[go:1]', (cmd: string, ctrl: BotController): void => {
    __setups_menu(ctrl);
});

/** Кнопка «📚 Обучение» → response «learning_menu» */
bot.addAction('[go:2]', (cmd: string, ctrl: BotController): void => {
    __learning_menu(ctrl);
});

/** Кнопка «💎 Поддержать проект» → response «support_menu» */
bot.addAction('[go:3]', (cmd: string, ctrl: BotController): void => {
    __support_menu(ctrl);
});

/** Кнопка «🏎 О комьюнити» → response «about» */
bot.addAction('[go:4]', (cmd: string, ctrl: BotController): void => {
    __about(ctrl);
});

/** Кнопка «🟢 Бесплатные» → response «setups_free» */
bot.addAction('[go:5]', (cmd: string, ctrl: BotController): void => {
    __setups_free(ctrl);
});

/** Кнопка «💎 Платные (push / save)» → response «setups_paid» */
bot.addAction('[go:6]', (cmd: string, ctrl: BotController): void => {
    __setups_paid(ctrl);
});

/** Кнопка «🔙 Назад» → command «welcome» */
bot.addAction('[go:7]', (cmd: string, ctrl: BotController): void => {
    ctrl.originalUserCommand = '🔙 Назад';
    ctrl.userCommand = ctrl.originalUserCommand.toLowerCase().trim();
    __cmd_welcome(ctrl.userCommand, ctrl);
});

/** Кнопка «🇩🇪 BMW M4 GT3» → response «setup_bmw» */
bot.addAction('[go:8]', (cmd: string, ctrl: BotController): void => {
    __setup_bmw(ctrl);
});

/** Кнопка «🇬🇧 Aston Martin V8» → response «setup_aston» */
bot.addAction('[go:9]', (cmd: string, ctrl: BotController): void => {
    __setup_aston(ctrl);
});

/** Кнопка «🇺🇸 Ford Mustang GT3» → response «setup_mustang» */
bot.addAction('[go:10]', (cmd: string, ctrl: BotController): void => {
    __setup_mustang(ctrl);
});

/** Кнопка «🏎 Push-сетап — 399 ₽» → response «paid_push» */
bot.addAction('[go:11]', (cmd: string, ctrl: BotController): void => {
    __paid_push(ctrl);
});

/** Кнопка «🛡 Save-сетап — 299 ₽» → response «paid_save» */
bot.addAction('[go:12]', (cmd: string, ctrl: BotController): void => {
    __paid_save(ctrl);
});

/** Кнопка «🔥 Сетап недели» → response «weekly_setup» */
bot.addAction('[go:13]', (cmd: string, ctrl: BotController): void => {
    __weekly_setup(ctrl);
});

/** Кнопка «🗺️ Разборы трасс» → response «track_guides» */
bot.addAction('[go:14]', (cmd: string, ctrl: BotController): void => {
    __track_guides(ctrl);
});

/** Кнопка «🔔 Напомнить о следующем» → action «weekly_subscribe» */
bot.addAction('[go:15]', (cmd: string, ctrl: BotController): void => {
    __weekly_subscribe(ctrl);
});

/** Кнопка «🏎 В главное меню» → command «welcome» */
bot.addAction('[go:16]', (cmd: string, ctrl: BotController): void => {
    ctrl.originalUserCommand = '🏎 В главное меню';
    ctrl.userCommand = ctrl.originalUserCommand.toLowerCase().trim();
    __cmd_welcome(ctrl.userCommand, ctrl);
});

/** Кнопка «☕ Просто донат» → response «support_donate» */
bot.addAction('[go:17]', (cmd: string, ctrl: BotController): void => {
    __support_donate(ctrl);
});

/** Кнопка «🔙 В главное меню» → command «welcome» */
bot.addAction('[go:18]', (cmd: string, ctrl: BotController): void => {
    ctrl.originalUserCommand = '🔙 В главное меню';
    ctrl.userCommand = ctrl.originalUserCommand.toLowerCase().trim();
    __cmd_welcome(ctrl.userCommand, ctrl);
});

/** Команда "welcome (Старт)": активируется на [] */
function __cmd_welcome(cmd: string, ctrl: BotController): void {
    setText(ctrl, 'Привет, пилот! 🏎💨\nДобро пожаловать в комьюнити Fm1p1ss!\n\nСимрейсинг — это не просто кручение руля в одиночку. Это про поиск единомышленников, соперничество на трассе и помощь друг другу. Здесь мы собираемся, чтобы вместе покорять трассы в Assetto Corsa Competizione — от первых кругов до серьёзных баттлов.\n\nВыбери нужный раздел в меню ниже, чтобы начать 👇');
    ctrl.buttons.addBtn('🏁 Сетапы', '', { command: '[go:1]' }, { inline: true });
    ctrl.buttons.addBtn('📚 Обучение', '', { command: '[go:2]' }, { inline: true });
    ctrl.buttons.addBtn('💎 Поддержать проект', '', { command: '[go:3]' }, { inline: true });
    ctrl.buttons.addBtn('🏎 О комьюнити', '', { command: '[go:4]' }, { inline: true });
}
bot.addCommand(WELCOME_INTENT_NAME, ['/start', ...WELCOME_INTENT_SLOTS], __cmd_welcome);

/** Команда "trigger_discord": активируется на [дискорд, дис, дс...] */
bot.addCommand('trigger_discord', ['дискорд', 'дис', 'дс', 'discord'], (cmd: string, ctrl: BotController): void => {
    ctrl.userData.userName = ctrl.originalUserCommand ?? cmd;
    setText(ctrl, 'Наш дискорд сервер 👇');
    ctrl.buttons.addBtn('🔙 Назад', '', { command: '[go:7]' }, { inline: true });
    ctrl.buttons.addLink('Вступить в дс', 'https://discord.gg/Qe8hwcDcf');
});

/** Команда "command": активируется на [связаться, владелец, хелп...] */
bot.addCommand('command', ['связаться', 'владелец', 'хелп', 'help', 'помощь'], (cmd: string, ctrl: BotController): void => {
    setText(ctrl, 'Не нашли нужного варианта?\nнажимайте кнопку снизу');
    ctrl.buttons.addLink('Связаться', 'https://t.me/Vladyssimo');
    ctrl.buttons.addBtn('🔙 Назад', '', { command: '[go:7]' }, { inline: true });
});

/** Команда "trigger_setup": активируется на [setup, сетап, сетапы] */
bot.addCommand('trigger_setup', ['setup', 'сетап', 'сетапы'], (cmd: string, ctrl: BotController): void => {
    setText(ctrl, 'Выбери, что тебе нужно 👇\n\n🟢 Бесплатные сетапы — базовые настройки, чтобы сразу поехать стабильно.\n💎 Платные сетапы — пуш и сейв под конкретную машину (пак действующих трасс).');
    ctrl.buttons.addBtn('🟢 Бесплатные сетапы ', '', { command: '[go:5]' }, { inline: true });
    ctrl.buttons.addBtn('💎 Платные сетапы', '', { command: '[go:6]' }, { inline: true });
});

/** Команда "command_1": активируется на [бот, где бот, нужен сетап...] */
bot.addCommand('command_1', ['бот', 'где бот', 'нужен сетап', 'где сетап', 'где сетапы', 'где купить', 'купить'], (cmd: string, ctrl: BotController): void => {
    ctrl.userData.userName = ctrl.originalUserCommand ?? cmd;
    setText(ctrl, '@AcetagtBot - bot канала Fmp1lss\n');
    ctrl.buttons.addBtn('🔙 В главное меню', '', { command: '[go:18]' }, { inline: true });
});

/** Справка из настроек бота: активируется на «помощь», «что ты умеешь» */
bot.addCommand(HELP_INTENT_NAME, [...HELP_INTENT_SLOTS], (cmd: string, ctrl: BotController): void => {
    setText(ctrl, 'Не нашли нужного варианта?\nнажимайте кнопку снизу');
});

bot.addCommand(FALLBACK_COMMAND, [], (cmd: string, ctrl: BotController): void => {
    // Начало диалога (новая сессия голосового ассистента, «Начать»): приветствие, а не «не понял»
    if (ctrl.messageId === 0) {
        return __cmd_welcome(cmd, ctrl);
    }
    setText(ctrl, '@AcetagtBot - bot канала Fmp1lss\n');
});

bot.start("localhost", 3000);
