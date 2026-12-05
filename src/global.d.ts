export {};

declare global {
    interface Window {
        platform?: {
            isDesktop: boolean;
            saveGame(data: string): Promise<void>;
            loadGame(): Promise<string | null>;
            loadBackup(): Promise<string | null>;
            quitGame: () => void;
            setFullscreen(isFullscreen: boolean): void;
            isFullscreen(): boolean;
            openExternal(url: string): void;
            unlockAchievement: (id: string) => Promise<boolean>;
            getStat: (id: string) => Promise<number | false>;
            setStat: (id: string, amount: number) => Promise<boolean>;
            getBossKill: (id: string) => Promise<number>;
            setBossKill: (id: string) => Promise<boolean>;
        };
    }
}