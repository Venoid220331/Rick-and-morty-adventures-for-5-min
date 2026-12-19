import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import rickandmortyworld from "../api/characters";
import CharacterList from "./CharacterList.jsx";

vi.mock("../api/characters", () => ({ default: vi.fn() }));


const makeAnswer = (names, pages = 3) => ({
    results: names.map((name, i) => ({
        id: i + 1,
        name,
        status: "Alive",
        species: "Human",
        image: `${name}.png`,
    })),
    info: { pages },
});

beforeEach(() => {
    rickandmortyworld.mockReset();
    rickandmortyworld.mockResolvedValue(makeAnswer(["Rick", "Morty"]));
});

describe("CharacterList", () => {
    it("перше загрузка потім карти", async () => {
        render(<CharacterList />);

        // Поки запит іде, видно індикатор завантаження
        expect(screen.getByRole("status")).toBeInTheDocument();

        // Після відповіді з'являються картки (імена в заголовках)
        const cards = await screen.findAllByRole("heading");
        expect(cards).toHaveLength(2);
        expect(screen.queryByRole("status")).not.toBeInTheDocument();
    });

    it("пошук хз ", async () => {
        const user = userEvent.setup();
        render(<CharacterList />);
        await screen.findAllByRole("heading");

        await user.type(screen.getByRole("textbox"), "rick");
        await user.click(screen.getByRole("button", { name: "Find" }));

        expect(rickandmortyworld).toHaveBeenLastCalledWith("rick", "", 1);
    });

    it("назад непрацює на першій сторівнці", async () => {
        render(<CharacterList />);
        await screen.findAllByRole("heading");

        expect(screen.getByRole("button", { name: "Back" })).toBeDisabled();
    });


    it("показує нічого для пустого", async () => {
        rickandmortyworld.mockResolvedValue({ results: [], info: { pages: 0 } });
        render(<CharacterList />);

        expect(await screen.findByText("Nothing found")).toBeInTheDocument();
    });

    it("помилка показує ТРИВОГА ААААА", async () => {
        const user = userEvent.setup();
        rickandmortyworld
            .mockReset()
            .mockRejectedValueOnce(new Error("network"))
            .mockResolvedValueOnce(makeAnswer(["Rick"]));
        render(<CharacterList />);

        expect(await screen.findByRole("alert")).toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: "Retry" }));

        expect(await screen.findByRole("heading", { name: "Rick" })).toBeInTheDocument();
        expect(rickandmortyworld).toHaveBeenCalledTimes(2);
    });
});