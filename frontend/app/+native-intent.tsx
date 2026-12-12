import { sanitizeNavigationPath } from "../utils/deepLink";

/**
 * Intercepts native deep-link Intents before Expo Router navigates.
 * Validates schemes, hosts, route allowlists, and IDs to block malformed or malicious URLs.
 */
export function redirectSystemPath({
    path,
    initial,
}: {
    path: string;
    initial: boolean;
}) {
    return sanitizeNavigationPath(path, initial);
}
