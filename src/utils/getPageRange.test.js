import { describe, it, expect } from "vitest";
import { getPageRange } from "./getPageRange.js";

describe("getPageRange", () => {
    it("починається з 1", () => {
        expect(getPageRange(1, 42)).toEqual([1, 2, 3, 4, 5]);
    });

    it("чентер", () => {
        expect(getPageRange(10, 42)).toEqual([8, 9, 10, 11, 12]);
    });

    it("КІНЕЦЬ РІК ", () => {
        expect(getPageRange(42, 42)).toEqual([38, 39, 40, 41, 42]);
    });

    it("повертає якщо менше 5", () => {
        expect(getPageRange(2, 3)).toEqual([1, 2, 3]);
    });
});