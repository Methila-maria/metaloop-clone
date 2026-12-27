/** Shared validation patterns and copyright year reused across forms and footers */
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_PATTERN = /^[+\d\s().-]{6,25}$/;
export const CURRENT_YEAR = new Date().getFullYear();
