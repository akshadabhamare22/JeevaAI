import { useCallback, useEffect, useState } from "react";

// Reads the theme set by the global Header toggle.
export default function useKbTheme() {
    const read = useCallback(() => {
        if (typeof document === "undefined") return false;

        const html = document.documentElement;
        const body = document.body;

        let stored = null;

        try {
            stored =
                localStorage.getItem("theme") ||
                localStorage.getItem("JeevaAI_theme") ||
                localStorage.getItem("color-theme");
        } catch (error) {
            stored = null;
        }

        const htmlDark =
            html.classList.contains("dark") ||
            html.classList.contains("dark-mode");

        let bodyDark = false;

        if (body) {
            bodyDark =
                body.classList.contains("dark") ||
                body.classList.contains("dark-mode") ||
                body.getAttribute("data-theme") === "dark";
        }

        const htmlDataTheme =
            html.getAttribute("data-theme") === "dark";

        return (
            htmlDark ||
            bodyDark ||
            htmlDataTheme ||
            stored === "dark"
        );
    }, []);

    const [isDark, setIsDark] = useState(read);

    useEffect(() => {
        const sync = () => {
            setIsDark(read());
        };

        sync();

        const opts = {
            attributes: true,
            attributeFilter: ["class", "data-theme"],
        };

        const observerHtml = new MutationObserver(sync);
        const observerBody = new MutationObserver(sync);

        observerHtml.observe(document.documentElement, opts);

        if (document.body) {
            observerBody.observe(document.body, opts);
        }

        window.addEventListener("storage", sync);
        window.addEventListener("theme-changed", sync);

        return () => {
            observerHtml.disconnect();
            observerBody.disconnect();

            window.removeEventListener("storage", sync);
            window.removeEventListener("theme-changed", sync);
        };
    }, [read]);

    return isDark;
}