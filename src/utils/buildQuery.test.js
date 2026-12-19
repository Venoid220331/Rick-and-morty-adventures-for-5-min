import { describe, it, expect } from "vitest";
import { buildQuery } from "./buildQuery.js";

describe("buildQuery", () => {
    it("всі елеименти", () => {
        expect(buildQuery({ name: "rick", status: "alive", page: 2 })).toBe(
            "name=rick&status=alive&page=2"
        );
    });

    it("пропускає порожніj ", () => {
        expect(buildQuery({ name: "", status: "", page: 3 })).toBe("page=3");
    });

    it("лише status,", () => {
        expect(buildQuery({ status: "dead" })).toBe("status=dead&page=1");
    });

    it("використовує page=1", () => {
        expect(buildQuery()).toBe("page=1");
    });

    it("кодує спецсимволи", () => {
        expect(buildQuery({ name: "a&b=c" })).toBe("name=a%26b%3Dc&page=1");
    });
});