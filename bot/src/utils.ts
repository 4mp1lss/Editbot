import { BotController } from 'umbot';

/**
 * Установить текст ответа. Если текст уже задан — добавляет через \n.
 */
export function setText(ctrl: BotController, text: string): void {
    if (ctrl.text) {
        ctrl.text += `\n${text}`;
    } else {
        ctrl.text = text;
    }
}

/**
 * Сравнить значения условия как строки: шаг сохраняет ввод строкой ('42'),
 * а rand и числа из flow.json — числом (42); строгое === считало бы их разными.
 */
export function isEqual(a: unknown, b: unknown): boolean {
    return String(a ?? '') === String(b ?? '');
}

/**
 * Установить TTS. Если TTS уже задан — добавляет через пробел.
 */
export function setTTS(ctrl: BotController, text: string): void {
    if (ctrl.tts) {
        ctrl.tts += ` ${text}`;
    } else {
        ctrl.tts = text;
    }
}

/** Статусы, у которых ответ не может иметь тела (конструктор Response их отклонил бы). */
const NULL_BODY_STATUSES = [204, 205, 304];

/**
 * Выполнить HTTP-запрос с ограничением по времени, чтобы обработчик бота не зависал на внешнем API.
 * Таймаут покрывает и заголовки, и чтение тела: сервер, который сразу отдал заголовки
 * и медленно отдаёт тело, не задержит ответ бота дольше timeoutMs.
 */
export async function fetchWithTimeout(
    url: string,
    init: RequestInit = {},
    timeoutMs = 2000,
): Promise<Response> {
    const controller = new AbortController();
    // unref(): таймер не должен удерживать процесс при завершении,
    // если в этот момент больше нет активных запросов.
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs).unref();

    try {
        const response = await fetch(url, { ...init, signal: controller.signal });
        // Тело читаем здесь, пока таймер активен: после выхода из функции
        // чтение тела уже ничем не ограничено.
        const body = NULL_BODY_STATUSES.includes(response.status)
            ? null
            : await response.arrayBuffer();
        return new Response(body, {
            status: response.status,
            statusText: response.statusText,
            headers: response.headers,
        });
    } finally {
        clearTimeout(timeoutId);
    }
}
