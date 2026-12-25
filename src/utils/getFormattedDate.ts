export function getFormattedDate(date: number, locale: string = 'en-GB'): string{
    const formatted = new Intl.DateTimeFormat(locale, {
        weekday: "long",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    }).format(new Date(date * 1000));

    return formatted
};