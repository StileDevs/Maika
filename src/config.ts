/**
 * Global configuration settings for the bot.
 */
export const config = {
    /** Runtime environment. Controls log level and transport. */
    env: process.env.NODE_ENV || "development",

    discord: {
        token: process.env.DISCORD_TOKEN || "",
        clientId: process.env.DISCORD_CLIENT_ID || "",
    },
    redis: {
        host: process.env.REDIS_HOST || "localhost",
        port: process.env.REDIS_PORT ? parseInt(process.env.REDIS_PORT) : 6379,
        url: process.env.REDIS_URL || null,
    },
};
