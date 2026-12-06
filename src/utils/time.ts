/**
 * Format uptime from milliseconds to human readable string
 * Example: 90061000 -> "1d 1h"
 */
export function formatUptime(ms: number): string {
    const seconds = Math.floor(ms / 1000);
    return formatUptimeSeconds(seconds);
}

/**
 * Format uptime from seconds to human readable string
 * Example: 90061 -> "1d 1h 1m 1s"
 */
export function formatUptimeSeconds(seconds: number): string {
    const days = Math.floor(seconds / (3600 * 24));
    const hours = Math.floor((seconds % (3600 * 24)) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    const parts: string[] = [];
    if (days > 0) parts.push(`${days}d`);
    if (hours > 0) parts.push(`${hours}h`);
    if (minutes > 0) parts.push(`${minutes}m`);
    if (secs > 0 || parts.length === 0) parts.push(`${secs}s`);

    return parts.join(" ");
}
