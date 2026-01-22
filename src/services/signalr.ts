import { HubConnection, HubConnectionBuilder, LogLevel } from '@microsoft/signalr';

// Base URL handling mirroring client.ts logic
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://localhost:7051';
const HUB_URL = `${BASE_URL}/hubs/progress`;

class SignalRService {
    private connection: HubConnection | null = null;
    private listeners: ((data: any) => void)[] = [];
    private connectionPromise: Promise<void> | null = null;

    async start() {
        if (this.connection && this.connection.state === "Connected") return;
        if (this.connectionPromise) return this.connectionPromise;

        this.connection = new HubConnectionBuilder()
            .withUrl(HUB_URL)
            .withAutomaticReconnect()
            .configureLogging(LogLevel.Warning)
            .build();

        this.connection.on("progress", (data) => {
            console.log("SignalR Progress:", data);
            this.listeners.forEach(l => l(data));
        });

        this.connectionPromise = this.connection.start()
            .then(() => {
                console.log("SignalR Connected to", HUB_URL);
            })
            .catch(err => {
                console.error("SignalR Connection Error:", err);
                this.connectionPromise = null; // Allow retry
                throw err;
            });

        return this.connectionPromise;
    }

    onProgress(callback: (data: any) => void) {
        this.listeners.push(callback);
        return () => {
            this.listeners = this.listeners.filter(l => l !== callback);
        };
    }

    stop() {
        if (this.connection) {
            this.connection.stop();
            this.connection = null;
            this.connectionPromise = null;
        }
    }
}

export const signalRService = new SignalRService();
