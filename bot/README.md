# my-first-bot

Бот сгенерирован из flow.json командой `umbot create from-flow` ([umbot](https://github.com/max36895/umbot)). Логика бота — в `src/index.ts`.

## 1. Установка

Нужен [Node.js](https://nodejs.org) версии 22 или новее.

```bash
npm install
```

## 2. Токены

Токены платформ хранятся в файле `.env` (он не попадает в git). Впишите значения после «=»:

- `ALISA_TOKEN` — Алиса
- `TELEGRAM_TOKEN` — Telegram

## 3. Сборка и запуск

```bash
npm run build
npm start
```

Бот слушает `http://localhost:3000/` (адрес и порт задаются полями `hostname`/`port` во flow.json). Проверка работы: `http://localhost:3000/health`.

Платформы обращаются к боту только по публичному HTTPS-адресу. На сервере поставьте перед ботом reverse proxy с SSL (например, nginx), для проверки на своём компьютере подойдёт туннель: `ngrok http 3000` — он выдаст адрес вида `https://xxxx.ngrok-free.app`.

## 4. Подключение платформ

### Алиса

1. Создайте навык в [консоли Яндекс Диалогов](https://dialogs.yandex.ru/developer).
2. В настройках навыка («Backend» → «Webhook URL») укажите публичный адрес бота, например `https://ваш-домен/`.
3. Токен `ALISA_TOKEN` не обязателен: он нужен только для загрузки картинок и звуков.

### Telegram

1. Создайте бота у [@BotFather](https://t.me/botfather) и впишите токен в `TELEGRAM_TOKEN` в `.env`.
2. Зарегистрируйте вебхук (подставьте токен и адрес): `curl "https://api.telegram.org/bot<ТОКЕН>/setWebhook" -d "url=https://ваш-домен/"`.

Подробно о каждой платформе и о проверке подписи вебхука (обязательно для продакшена) — в [документации umbot](https://www.maxim-m.ru/docs/umbot/v-3.1/guides/platform-integration).

## Повторная генерация

После изменения сценария в редакторе выполните `umbot create from-flow <flow.json> --output <эта папка> --force`: файлы проекта перезапишутся, а заполненные значения в `.env` сохранятся.
