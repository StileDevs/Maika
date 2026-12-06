import { logger } from "@/core/logger";
import { client } from "@/core/client";
import { config } from "@/config";
import { ActivityType, Events } from "discord.js";
import { connectToDatabase } from "@/storage/database";
import { handleInteraction } from "@/handlers/interaction";
import { handleMessage } from "@/handlers/message";
import { web } from "./website/web";

client.once(Events.ClientReady, (client) => {
    logger.info(`Logged in as ${client.user?.tag}`);
});

// Interaction handler
client.on(Events.InteractionCreate, handleInteraction);

// Message handler for embed fix
client.on(Events.MessageCreate, handleMessage);

async function main() {
    try {
        await connectToDatabase();
        await web();
        await client
            .login(config.discord.token)
            .then(() => {
                logger.info("Client logged in successfully");
            })
            .catch((err) => {
                throw err;
            });

        client.user?.setPresence({
            status: "online",
            activities: [
                {
                    name: "Coming Soon | maid.jad.li",
                    type: ActivityType.Custom,
                },
            ],
        });
    } catch (err) {
        logger.error(err, "Failed to start main");
        throw err;
    }
}

// Handle errors
process.on("unhandledRejection", (error) => {
    logger.error(error, "Unhandled rejection");
});

process.on("uncaughtException", (error) => {
    logger.error(error, "Uncaught exception");
    process.exit(1);
});

main().catch((err) => logger.error(err, "Main function rejected"));
