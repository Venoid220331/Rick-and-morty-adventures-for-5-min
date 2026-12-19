import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Pagination from "./Pagination";

describe("Pagination", () => {
    it("відображає номер поточної сторінки", () => {
        render(
            <Pagination
                page={2}
                totalPages={5}
                loading={false}
                onPageChange={vi.fn()}
            />
        );

        expect(screen.getByText("PAGE NUMBER: 2")).toBeInTheDocument();
    });

    it("викликає onPageChange при натисканні Back", () => {
        const onPageChange = vi.fn();

        render(
            <Pagination
                page={2}
                totalPages={5}
                loading={false}
                onPageChange={onPageChange}
            />
        );

        fireEvent.click(screen.getByText("Back"));

        expect(onPageChange).toHaveBeenCalledWith(1);
    });

    it("викликає onPageChange при натисканні Next", () => {
        const onPageChange = vi.fn();

        render(
            <Pagination
                page={2}
                totalPages={5}
                loading={false}
                onPageChange={onPageChange}
            />
        );

        fireEvent.click(screen.getByText("Next"));

        expect(onPageChange).toHaveBeenCalledWith(3);
    });

    it("блокує Back на першій сторінці", () => {
        render(
            <Pagination
                page={1}
                totalPages={5}
                loading={false}
                onPageChange={vi.fn()}
            />
        );

        expect(screen.getByText("Back")).toBeDisabled();
    });

    it("блокує Next на останній сторінці", () => {
        render(
            <Pagination
                page={5}
                totalPages={5}
                loading={false}
                onPageChange={vi.fn()}
            />
        );

        expect(screen.getByText("Next")).toBeDisabled();
    });

    it("блокує обидві кнопки під час завантаження", () => {
        render(
            <Pagination
                page={2}
                totalPages={5}
                loading={true}
                onPageChange={vi.fn()}
            />
        );

        expect(screen.getByText("Back")).toBeDisabled();
        expect(screen.getByText("Next")).toBeDisabled();
    });
});