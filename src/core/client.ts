import { Client, GatewayIntentBits } from "discord.js";

// Global instance of the Discord client
export const client = new Client({
    intents: [
        // GatewayIntentBits.Guilds,
        // GatewayIntentBits.GuildMessages,
        // GatewayIntentBits.MessageContent,
    ],
});
