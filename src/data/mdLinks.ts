// Tiny helpers for copy that carries [text](/url/) links.
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const linkHtml = (s: string) => escape(s).replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '<a href="$2">$1</a>');

export const linkText = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
