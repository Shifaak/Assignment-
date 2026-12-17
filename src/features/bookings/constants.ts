export const DISPLAY_TIMEZONE = "Asia/Kolkata";
export const DISPLAY_TIMEZONE_LABEL = "IST";
/** A creator can enter the lobby this many minutes before a call. */
export const JOIN_WINDOW_MINUTES = 10;
/** The "call coming up" notification appears this many minutes before a call. */
export const NOTIFY_BEFORE_MINUTES = JOIN_WINDOW_MINUTES;
export const SNOOZE_MINUTES = 5;
export const callLobbyHref = (callId: string) => `/call/${callId}`;
