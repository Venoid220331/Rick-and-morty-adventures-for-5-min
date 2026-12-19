export function buildQuery({ name = "", status = "", page = 1 } = {}) {
    const params = new URLSearchParams();
    if (name) params.set("name", name);
    if (status) params.set("status", status);
    params.set("page", page);
    return params.toString();
}