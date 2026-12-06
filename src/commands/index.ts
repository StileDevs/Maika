import * as ping from "@/commands/ping";

/**
 * A list of all available command modules.
 */
export const commands = [ping];

/**
 * A list of slash command JSON data objects for registration.
 */
export const commandsData = commands.map((cmd) => cmd.data);
