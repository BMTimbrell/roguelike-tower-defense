import { contextBridge, ipcRenderer, shell } from "electron";

contextBridge.exposeInMainWorld("platform", {
    isDesktop: true,

    saveGame: (data: string) =>
        ipcRenderer.invoke("save-game", data),

    loadGame: () =>
        ipcRenderer.invoke("load-game"),

    loadBackup: () =>
        ipcRenderer.invoke("load-backup"),

    quitGame: () => ipcRenderer.send("quit-game"),

    setFullscreen: (value: boolean) =>
        ipcRenderer.send("set-fullscreen", value),

    isFullscreen: () => ipcRenderer.invoke("is-fullscreen"),

    openExternal: (url: string) => shell.openExternal(url),

    unlockAchievement: (id: string) =>
        ipcRenderer.invoke("steam:unlock-achievement", id),

    getStat: (id: string) =>
        ipcRenderer.invoke("steam:get-stat", id),

    setStat: (id: string, amount: number) =>
        ipcRenderer.invoke("steam:set-stat", id, amount),

    getBossKill: (id: string) =>
        ipcRenderer.invoke("steam:get-boss-kill", id),

    setBossKill: (id: string) =>
        ipcRenderer.invoke("steam:set-boss-kill", id)
});