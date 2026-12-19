export function getPageRange(current, total, size = 5) {
    if (total <= 0) return [];

    const visible = Math.min(size, total);
    let start = current - Math.floor(visible / 2);
    start = Math.max(1, Math.min(start, total - visible + 1));

    return Array.from({ length: visible }, (_, i) => start + i);
}