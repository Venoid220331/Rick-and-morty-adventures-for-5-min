import { describe, it, expect } from "vitest";
import { formatStatus } from "./formatStatus.js";

describe("formatStatus", () => {
    it("живчи на Живчик", () => {
        expect(formatStatus("alive")).toBe("Alive");
    });

    it("труп на Труп", () => {
        expect(formatStatus("dead")).toBe("Dead");
    });

    it("хз на ХЗ", () => {
        expect(formatStatus("unknown")).toBe("Unknown");
    });


    
});