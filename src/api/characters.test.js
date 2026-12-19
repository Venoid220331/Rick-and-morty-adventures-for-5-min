import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import rickandmortyworld from "./characters.js";

beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
});

afterEach(() => {
    vi.unstubAllGlobals();
});

describe("rickandmortyworld", () => {
    it("повертається при успіху", async () => {
        const data = { results: [{ id: 1, name: "Rick" }], info: { next: null, pages: 1 } };
        fetch.mockResolvedValue({ ok: true, status: 200, json: async () => data });

        const result = await rickandmortyworld();

        expect(result.results).toEqual([{ id: 1, name: "Rick" }]);
    });

    it("повертається пустим при 404", async () => {
        fetch.mockResolvedValue({ ok: false, status: 404 });

        const result = await rickandmortyworld("qqq");

        expect(result.results).toEqual([]);
    });

    it("ПУСК коли феч непройшов", async () => {
        fetch.mockRejectedValue(new Error("network"));

        await expect(rickandmortyworld()).rejects.toThrow();
    });

    it("кликати феч за очікуваною адресою", async () => {
        fetch.mockResolvedValue({ ok: true, status: 200, json: async () => ({}) });

        await rickandmortyworld("rick", "alive", 2);

        expect(fetch).toHaveBeenCalledWith(
            "https://rickandmortyapi.com/api/character?name=rick&status=alive&page=2"
        );
    });
});