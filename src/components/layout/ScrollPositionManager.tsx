"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";

const POSITION_PREFIX = "abhishek-portfolio:scroll:";
const PENDING_KEY = "abhishek-portfolio:restore-route";
const RETURN_HASH_PREFIX = "#portfolio-return-";

function routeKey() {
    return `${window.location.pathname}${window.location.search}`;
}

function storageKey(route: string) {
    return `${POSITION_PREFIX}${route}`;
}

function returnPosition() {
    if (!window.location.hash.startsWith(RETURN_HASH_PREFIX)) return null;
    const token = window.location.hash.slice(RETURN_HASH_PREFIX.length);
    const storedValue = sessionStorage.getItem(`${POSITION_PREFIX}return:${token}`);
    const encodedValue = token.split("-").at(-1);
    const value = Number(storedValue ?? encodedValue);
    return Number.isFinite(value) && value >= 0 ? value : null;
}

export function ScrollPositionManager() {
    const pathname = usePathname();
    const lenis = useLenis();
    const restoring = useRef(false);
    const restoreRequestedAt = useRef(0);
    const frame = useRef<number | null>(null);
    const [restoreRequest, setRestoreRequest] = useState(0);

    useEffect(() => {
        const previousMode = window.history.scrollRestoration;
        window.history.scrollRestoration = "manual";

        const savePosition = () => {
            if (restoring.current || sessionStorage.getItem(PENDING_KEY)) return;
            sessionStorage.setItem(storageKey(routeKey()), String(window.scrollY));
        };

        const scheduleSave = () => {
            if (frame.current !== null) cancelAnimationFrame(frame.current);
            frame.current = requestAnimationFrame(savePosition);
        };

        const saveBeforeNavigation = (event: MouseEvent) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;

            const target = event.target as HTMLElement | null;
            const anchor = target?.closest<HTMLAnchorElement>("a[href]");
            if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;

            try {
                const destination = new URL(anchor.href, window.location.href);
                const currentRoute = routeKey();
                const destinationRoute = `${destination.pathname}${destination.search}`;

                if (destination.origin !== window.location.origin || destinationRoute === currentRoute) return;

                savePosition();

                // Store an ephemeral return marker in the history entry itself.
                // This survives static-page reloads and the browser's back-forward
                // cache, where React route events may never fire.
                const token = `${Date.now().toString(36)}-${Math.round(window.scrollY)}`;
                sessionStorage.setItem(`${POSITION_PREFIX}return:${token}`, String(window.scrollY));
                window.history.replaceState(
                    window.history.state,
                    "",
                    `${currentRoute}${RETURN_HASH_PREFIX}${token}`
                );
            } catch {
                // Ignore malformed external links.
            }
        };

        const prepareRestore = (requestImmediately = false) => {
            restoring.current = true;
            restoreRequestedAt.current = Date.now();
            sessionStorage.setItem(PENDING_KEY, routeKey());
            if (requestImmediately) {
                setRestoreRequest((request) => request + 1);
            }
        };

        const handlePopState = () => prepareRestore(window.location.hash.startsWith(RETURN_HASH_PREFIX));
        const handlePageShow = (event: PageTransitionEvent) => {
            if (event.persisted) prepareRestore(true);
        };

        window.addEventListener("scroll", scheduleSave, { passive: true });
        window.addEventListener("pagehide", savePosition);
        window.addEventListener("popstate", handlePopState);
        window.addEventListener("pageshow", handlePageShow);
        document.addEventListener("click", saveBeforeNavigation, true);

        const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
        if (navigation?.type === "back_forward" || window.location.hash.startsWith(RETURN_HASH_PREFIX)) {
            prepareRestore(true);
        }

        // Some browsers resume a static page from back-forward cache without
        // replaying the route lifecycle. This lightweight watcher catches that
        // resume path and stops doing work as soon as the return hash is cleared.
        const returnWatcher = window.setInterval(() => {
            const requestStalled = Date.now() - restoreRequestedAt.current > 3000;
            if (
                window.location.hash.startsWith(RETURN_HASH_PREFIX) &&
                (!restoring.current || requestStalled)
            ) {
                prepareRestore(true);
            }
        }, 250);

        return () => {
            if (frame.current !== null) cancelAnimationFrame(frame.current);
            window.clearInterval(returnWatcher);
            window.removeEventListener("scroll", scheduleSave);
            window.removeEventListener("pagehide", savePosition);
            window.removeEventListener("popstate", handlePopState);
            window.removeEventListener("pageshow", handlePageShow);
            document.removeEventListener("click", saveBeforeNavigation, true);
            window.history.scrollRestoration = previousMode;
        };
    }, []);

    useEffect(() => {
        const destination = routeKey();
        if (sessionStorage.getItem(PENDING_KEY) !== destination) return;

        const hashTarget = returnPosition();
        const target = hashTarget ?? Number(sessionStorage.getItem(storageKey(destination)) ?? 0);
        sessionStorage.removeItem(PENDING_KEY);

        if (!Number.isFinite(target) || target < 0) {
            restoring.current = false;
            return;
        }

        let attempts = 0;
        let reachedAt: number | null = null;

        const restore = () => {
            attempts += 1;
            lenis?.scrollTo(target, { immediate: true, force: true });
            window.scrollTo({ top: target, left: 0, behavior: "auto" });

            const closeEnough = Math.abs(window.scrollY - target) <= 3;
            const pageIsTallEnough = document.documentElement.scrollHeight >= target + window.innerHeight;
            if (closeEnough && pageIsTallEnough && reachedAt === null) {
                reachedAt = Date.now();
            }

            // Hold the restored position through the router's own post-navigation
            // scroll pass and through any deferred content mounting.
            if ((reachedAt !== null && Date.now() - reachedAt >= 1000) || attempts >= 420) {
                restoring.current = false;
                sessionStorage.setItem(storageKey(destination), String(window.scrollY));
                if (window.location.hash.startsWith(RETURN_HASH_PREFIX)) {
                    window.history.replaceState(window.history.state, "", destination);
                }
                return;
            }

            frame.current = requestAnimationFrame(restore);
        };

        frame.current = requestAnimationFrame(() => {
            frame.current = requestAnimationFrame(restore);
        });

        return () => {
            if (frame.current !== null) cancelAnimationFrame(frame.current);
        };
    }, [lenis, pathname, restoreRequest]);

    return null;
}
