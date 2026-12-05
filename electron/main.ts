import { app, BrowserWindow, ipcMain } from "electron";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs/promises";
import steamworks from "steamworks.js";

const client = steamworks.init(4851710);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function createWindow() {
    const raw = await loadSettings();
    let settings = null;
    if (raw) settings = JSON.parse(raw).settings;

    const win = new BrowserWindow({
        width: 1280,
        height: 720,
        webPreferences: {
            preload: path.join(__dirname, "preload.mjs"),
            contextIsolation: true,
            sandbox: false
        },
        icon: path.join(process.resourcesPath, "icon.ico")
    });

    win.setMenu(null);

    // fullscreen true by default
    const shouldFullscreen = !settings ? true : settings.fullscreen;

    if (shouldFullscreen) {
        win.setFullScreen(true);
    }

    win.loadFile(path.join(__dirname, "../dist/index.html"));
}

const savePath = path.join(
    app.getPath("userData"),
    "save.json"
);

const tempPath = path.join(
    app.getPath("userData"),
    "save-temp.json"
);

const backupPath = path.join(
    app.getPath("userData"),
    "save-backup.json"
);

async function loadSettings() {
    try {
        return await fs.readFile(savePath, "utf8");
    } catch {
        return null;
    }
}

ipcMain.handle("save-game", async (_, data: string) => {
    // Preserve the previous local save.
    try {
        const previous = await fs.readFile(savePath, "utf8");
        JSON.parse(previous); // Don't back up obviously invalid JSON.

        await fs.writeFile(backupPath, previous, "utf8");
    } catch {
        // No usable previous local save.
    }

    try {
        if (client.cloud.fileExists("save.json")) {
            const previousCloud = client.cloud.readFile("save.json").toString();

            JSON.parse(previousCloud);

            const success = client.cloud.writeFile(
                "save-backup.json",
                previousCloud
            );

            if (!success) {
                console.error("Failed to back up Steam Cloud save");
            }
        }
    } catch (error) {
        console.error("Could not back up previous Steam Cloud save:", error);
    }

    // Write the new local save.
    await fs.writeFile(tempPath, data, "utf8");
    await fs.rename(tempPath, savePath);

    // Write to Steam Cloud.
    const success = client.cloud.writeFile("save.json", data);

    if (!success) {
        console.error("Failed to write save to Steam Cloud");
    }

    return success;
});

ipcMain.handle("load-game", async () => {
    try {
        if (client.cloud.fileExists("save.json")) {
            const buf = client.cloud.readFile("save.json");
            return buf.toString();
        }
    } catch (error) {
        console.error("Failed to load Steam Cloud save:", error);
    }

    try {
        return await fs.readFile(savePath, "utf8");
    } catch {
        return null;
    }
});

ipcMain.handle("load-backup", async () => {
    try {
        if (client.cloud.fileExists("save-backup.json")) {
            const buf = client.cloud.readFile("save-backup.json");
            return buf.toString();
        }
    } catch (error) {
        console.error("Failed to load cloud backup:", error);
    }

    try {
        return await fs.readFile(backupPath, "utf8");
    } catch {
        return null;
    }
});

const ACHIEVEMENTS = new Set([
    "FIRST_VICTORY",
    "BOSS_KILLER",
    "BAH_HUMBUG",
    "GO_TO_HELL",
    "PERFECT_CAMPAIGN",
    "CARTOGRAPHER",
    "SURVIVOR",
    "ENDLESS_WARRIOR",
    "INSANITY_INCARNATE",
    "HOARDER",
    "GROWING_ROSTER",
    "AGAINST_ALL_ODDS",
    "THE_WHOLE_CREW",
    "TOWER_COLLECTOR",
    "WINTER_HARDY",
    "COLD_BLOODED",
    "TRIAL_BY_FIRE",
    "BEYOND_INSANITY"
]);

ipcMain.handle("steam:unlock-achievement", (_event, id: string) => {
    if (!ACHIEVEMENTS.has(id)) {
        return false;
    }

    if (client.achievement.isActivated(id)) {
        return true;
    }

    const success = client.achievement.activate(id);

    if (success) {
        client.stats.store();
    }

    return success;
});

const BOSS_STATS = [
    { id: "evilSanta", stat: "BOSS_EVIL_SANTA_DEFEATED" },
    { id: "satan", stat: "BOSS_SATAN_DEFEATED" },
    { id: "slimeKing", stat: "BOSS_SLIME_KING_DEFEATED" },
    { id: "beeQueen", stat: "BOSS_BEE_QUEEN_DEFEATED" },
    { id: "plagueMummy", stat: "BOSS_PLAGUE_MUMMY_DEFEATED" },
    { id: "rockTitan", stat: "BOSS_ROCK_TITAN_DEFEATED" }
];

ipcMain.handle("steam:get-boss-kill", (_event, id: string) => {
    const statId = BOSS_STATS.find(boss => boss.id === id);
    const stat = client.stats.getInt(statId?.stat ?? "");
    if (!stat) return 0;
    return stat;
});

ipcMain.handle("steam:set-boss-kill", (_event, id: string) => {
    const statId = BOSS_STATS.find(boss => boss.id === id)?.stat;
    if (!statId) return false;

    const success = client.stats.setInt(statId, 1);
    if (success) {
        client.stats.store();
    }
    return success;
});

ipcMain.handle("steam:get-stat", (_event, id: string) => {
    const stat = client.stats.getInt(id);

    if (!stat) return 0;
    return stat;
});

ipcMain.handle("steam:set-stat", (_event, id: string, amount: number) => {
    const success = client.stats.setInt(id, amount);

    if (success) {
        client.stats.store();
    }
    return success;
});

ipcMain.on("quit-game", () => {
    app.quit();
});

ipcMain.on("set-fullscreen", (_event, value: boolean) => {
    const win = BrowserWindow.getAllWindows()[0];
    if (!win) return;

    win.setFullScreen(value);
});

ipcMain.handle("is-fullscreen", () => {
    const win = BrowserWindow.getAllWindows()[0];
    return win ? win.isFullScreen() : false;
});

app.whenReady().then(() => {
    createWindow();
});

steamworks.electronEnableSteamOverlay();