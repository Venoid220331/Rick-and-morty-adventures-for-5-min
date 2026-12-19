const labels = {
    alive: "Alive",
    dead: "Dead",
    unknown: "Unknown",
};

export function formatStatus(status) {
    return labels[String(status).toLowerCase()];
}