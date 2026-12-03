import type { Radio } from "../schema/RadiosSchema";

const LEGACY_UNAVAILABLE_STORAGE_KEY = "soundrhythm:unavailable_radios";
let legacyCacheCleared = false;

const clearLegacyUnavailableCache = (): void => {
    if (legacyCacheCleared || typeof window === "undefined") return;
    legacyCacheCleared = true;
    try {
        window.localStorage.removeItem(LEGACY_UNAVAILABLE_STORAGE_KEY);
    } catch {
        // Ignore storage access errors
    }
};

export const isPlayableRadio = (radio: Radio): boolean => {
    if (!radio.stationuuid) return false;
    if (radio.lastcheckok === 0) return false;

    const url = radio.url_resolved?.trim() ?? "";
    if (!/^https?:\/\//i.test(url)) return false;

    // Native HTML5 <audio> cannot play HLS (.m3u8) streams in most desktop browsers without hls.js
    if (radio.hls === 1 || /\.m3u8(\?|$)/i.test(url)) return false;

    // Browsers block HTTP audio streams on HTTPS pages (Mixed Content)
    if (
        typeof window !== "undefined" &&
        window.location.protocol === "https:" &&
        url.startsWith("http://")
    ) {
        return false;
    }

    return true;
};

export const filterPlayableRadios = (radios: Radio[]): Radio[] => {
    clearLegacyUnavailableCache();
    const seenIds = new Set<string>();
    const seenUrls = new Set<string>();

    return radios.filter((radio) => {
        if (!isPlayableRadio(radio)) return false;
        const normalizedUrl = radio.url_resolved.trim();
        if (seenIds.has(radio.stationuuid) || seenUrls.has(normalizedUrl)) {
            return false;
        }
        seenIds.add(radio.stationuuid);
        seenUrls.add(normalizedUrl);
        return true;
    });
};
