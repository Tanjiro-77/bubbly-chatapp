import { Request, Response } from "express";

const GIPHY_API_BASE = "https://api.giphy.com/v1/gifs";

interface CacheEntry {
    data: any;
    expiry: number;
}

const cache = new Map<string, CacheEntry>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes
const MAX_CACHE_ENTRIES = 500;

const getFromCache = (key: string) => {
    const entry = cache.get(key);
    if (entry && entry.expiry > Date.now()) {
        return entry.data;
    }
    if (entry) cache.delete(key);
    return null;
};

const setInCache = (key: string, data: any) => {
    if (cache.size >= MAX_CACHE_ENTRIES) {
        const firstKey = cache.keys().next().value;
        if (firstKey) cache.delete(firstKey);
    }
    cache.set(key, {
        data,
        expiry: Date.now() + CACHE_TTL,
    });
};

/**
 * Get trending GIFs from GIPHY
 * GET /api/giphy/trending
 */
export const getTrendingGifs = async (req: Request, res: Response): Promise<void> => {
    try {
        const apiKey = process.env.GIPHY_API_KEY;
        const rating = process.env.GIPHY_RATING || "pg-13";

        if (!apiKey) {
            console.warn("GIPHY_API_KEY is not defined in environment variables");
            res.status(503).json({
                success: false,
                msg: "GIPHY service is currently unavailable. Please try again later."
            });
            return;
        }

        const limit = Math.min(parseInt(req.query.limit as string) || 20, 50);
        const offset = Math.max(parseInt(req.query.offset as string) || 0);

        const cacheKey = `trending_${limit}_${offset}`;
        const cachedData = getFromCache(cacheKey);
        if (cachedData) {
            res.json({ success: true, ...cachedData });
            return;
        }

        const url = new URL(`${GIPHY_API_BASE}/trending`);
        url.searchParams.append("api_key", apiKey);
        url.searchParams.append("limit", limit.toString());
        url.searchParams.append("offset", offset.toString());
        url.searchParams.append("rating", rating);
        url.searchParams.append("bundle", "messaging_non_clips");

        const response = await fetch(url.toString());

        if (!response.ok) {
            if (response.status === 401 || response.status === 403) {
                console.error("GIPHY API Key is invalid or rate limited");
                res.status(503).json({ success: false, msg: "GIPHY service configuration error" });
                return;
            }
            throw new Error(`GIPHY API responded with status ${response.status}`);
        }

        const data = await response.json();
        setInCache(cacheKey, data);
        res.json({ success: true, ...data });
    } catch (error) {
        console.error("getTrendingGifs error:", error instanceof Error ? error.message.replace(/api_key=[^&\s]+/gi, "api_key=[REDACTED]") : "Request failed");
        res.status(500).json({ success: false, msg: "Failed to fetch trending GIFs" });
    }
};

/**
 * Search GIFs from GIPHY
 * GET /api/giphy/search?q=query
 */
export const searchGifs = async (req: Request, res: Response): Promise<void> => {
    try {
        const apiKey = process.env.GIPHY_API_KEY;
        const rating = process.env.GIPHY_RATING || "pg-13";

        if (!apiKey) {
            console.warn("GIPHY_API_KEY is not defined in environment variables");
            res.status(503).json({
                success: false,
                msg: "GIPHY service is currently unavailable. Please try again later."
            });
            return;
        }

        const query = req.query.q as string;
        if (!query || !query.trim()) {
            res.status(400).json({ success: false, msg: "Search query is required" });
            return;
        }

        const limit = Math.min(parseInt(req.query.limit as string) || 20, 50);
        const offset = Math.max(parseInt(req.query.offset as string) || 0);
        const countryCode = req.query.country_code as string;

        const cacheKey = `search_${query.trim().toLowerCase()}_${limit}_${offset}_${countryCode || ""}`;
        const cachedData = getFromCache(cacheKey);
        if (cachedData) {
            res.json({ success: true, ...cachedData });
            return;
        }

        const url = new URL(`${GIPHY_API_BASE}/search`);
        url.searchParams.append("api_key", apiKey);
        url.searchParams.append("q", query.trim());
        url.searchParams.append("limit", limit.toString());
        url.searchParams.append("offset", offset.toString());
        url.searchParams.append("rating", rating);
        url.searchParams.append("bundle", "messaging_non_clips");
        if (countryCode) {
            url.searchParams.append("country_code", countryCode);
        }

        const response = await fetch(url.toString());

        if (!response.ok) {
            if (response.status === 401 || response.status === 403) {
                console.error("GIPHY API Key is invalid or rate limited");
                res.status(503).json({ success: false, msg: "GIPHY service configuration error" });
                return;
            }
            throw new Error(`GIPHY API responded with status ${response.status}`);
        }

        const data = await response.json();
        setInCache(cacheKey, data);
        res.json({ success: true, ...data });
    } catch (error) {
        console.error("searchGifs error:", error instanceof Error ? error.message.replace(/api_key=[^&\s]+/gi, "api_key=[REDACTED]").replace(/q=[^&\s]+/gi, "q=[REDACTED]") : "Request failed");
        res.status(500).json({ success: false, msg: "Failed to search GIFs" });
    }
};
