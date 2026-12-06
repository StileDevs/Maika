import { REST, Routes } from "discord.js";
import { config } from "@/config";
import { logger } from "@/core/logger";

const rest = new REST().setToken(config.discord.token);

/**
 * Registers all application slash commands with the Discord API.
 */
async function deploy(): Promise<void> {
    try {
        // Dynamically import commands so the command data builder evaluates the updated LANG_MAP
        const { commandsData } = await import("./commands");

        logger.info(`🔄 Registering ${commandsData.length} slash commands...`);

        const data = await rest.put(
            Routes.applicationCommands(config.discord.clientId),
            {
                body: commandsData.map((cmd) => cmd.toJSON()),
            },
        );

        logger.info(
            `✅ Successfully registered ${(data as unknown[]).length} slash commands globally.`,
        );
        logger.info(
            `Commands: ${commandsData.map((cmd) => `/${cmd.name}`).join(", ")}`,
        );
    } catch (error) {
        logger.error(error, "❌ Error registering commands");
        process.exit(1);
    }
}

deploy();
