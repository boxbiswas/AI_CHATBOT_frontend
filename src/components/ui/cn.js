// Join conditional Tailwind class names cleanly
export const cn = (...classes) => classes.filter(Boolean).join(' ');
