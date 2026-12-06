import { CACHE_TTL, processedMessages } from "@/storage/cache";
import type { Message } from "discord.js";

export async function handleMessage(message: Message): Promise<void> {
    // Skip if no guild (DMs)
    if (!message.guild) return;

    // Skip bot messages
    if (message.author.bot) return;

    // Skip webhook messages
    if (message.webhookId) return;

    // Skip if already processed
    if (processedMessages.has(message.id)) return;
    processedMessages.add(message.id);
    setTimeout(() => processedMessages.delete(message.id), CACHE_TTL);
}
