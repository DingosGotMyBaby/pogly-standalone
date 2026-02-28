import { useState, useEffect } from "react";

/**
 * Detects whether the current device primarily uses touch input.
 *
 * Uses two signals:
 * 1. `navigator.maxTouchPoints > 0` — reliable on modern browsers
 * 2. `matchMedia('(pointer: coarse)')` — detects imprecise primary pointer (finger vs mouse)
 *
 * Returns `true` on phones/tablets and `false` on desktops.
 * Listens for media query changes so the value updates if a device switches input mode
 * (e.g. detaching a tablet keyboard).
 */
export const useIsTouchDevice = (): boolean => {
    const [isTouch, setIsTouch] = useState<boolean>(() => {
        if (typeof window === "undefined") return false;
        return navigator.maxTouchPoints > 0 || window.matchMedia("(pointer: coarse)").matches;
    });

    useEffect(() => {
        const mql = window.matchMedia("(pointer: coarse)");

        const handler = (e: MediaQueryListEvent) => {
            setIsTouch(e.matches || navigator.maxTouchPoints > 0);
        };

        mql.addEventListener("change", handler);
        return () => mql.removeEventListener("change", handler);
    }, []);

    return isTouch;
};
