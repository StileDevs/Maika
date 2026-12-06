import type { Client } from "discord.js";

export class SchedulerBot {
    private client: Client | null = null;
    private initialized = false;

    constructor() { }

    public async init(client: Client) {
        this.client = client;
        this.initialized = true;
    }
}
