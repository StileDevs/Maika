// Map<commandName, Map<userId, lastUsedTimestamp>>
export const cooldowns = new Map<string, Map<string, number>>();

// Cache to avoid processing same message twice
export const processedMessages = new Set<string>();
export const CACHE_TTL = 60000; // 1 minute
