import type { Key, MouseButton } from "kaplay";
import { CURRENT_SAVE_VERSION, type HeroId, type LevelId, type SkillId, type TowerId } from "../constants";
import type { MapData, MetaSave, PathTile, RunSave, SaveData, SaveDataV1, SaveDataV2, SaveDataV3, SaveDataV4, Scene, SettingsSave, Tile, Upgrade } from "../types";
import { isDesktop } from "./platform";

export async function getSave(): Promise<SaveData | null> {
    let raw: string | null;

    if (isDesktop()) {
        raw = await window.platform?.loadGame() ?? null;
    } else {
        raw = localStorage.getItem("saveData");
    }

    // Try the primary save first.
    if (raw !== null) {
        try {
            return parseSave(raw);
        } catch (error) {
            console.error("Failed to load primary save:", error);
        }
    }

    // Primary save missing or corrupted: try the backup.
    let backupRaw: string | null;

    if (isDesktop()) {
        backupRaw = await window.platform?.loadBackup() ?? null;
    } else {
        backupRaw = localStorage.getItem("saveData-backup");
    }

    if (backupRaw !== null) {
        try {
            console.warn("Recovering save from backup");
            return parseSave(backupRaw);
        } catch (error) {
            console.error("Backup save is also invalid:", error);
        }
    }

    // Neither file exists: genuinely new player.
    if (raw === null && backupRaw === null) {
        return null;
    }

    // At least one file existed, but neither was recoverable.
    throw new Error("Unable to recover save data");
}

async function writeSave(data: SaveData) {
    const json = JSON.stringify(data);

    if (isDesktop()) {
        await window.platform?.saveGame(json);
    } else {
        localStorage.setItem("saveData", json);
    }
}

export async function saveRun(
    run: RunSave | undefined
) {
    const save: SaveData = await getSave() ?? createDefaultSave();

    save.run = run;

    await writeSave(save);
}

function createDefaultSave() {
    return {
        version: CURRENT_SAVE_VERSION,
        settings: {
            ...DEFAULT_SETTINGS,
            ...(isDesktop() ? { fullscreen: true } : {})
        },
        meta: {
            unlockedHeroes: ["archer"] satisfies HeroId[],
            seenTutorials: {},
            campaignLevelsCompleted: 0,
            spellsCast: 0,
            levelsWithoutLivesLost: 0,
            bossesKilled: 0,
            chestsOpened: 0,
            enemiesPoisoned: 0,
            completedCampaigns: []
        }
    };
}

export async function saveSettings(
    settings: SettingsSave
) {
    const save = await getSave() ?? createDefaultSave();

    save.settings = settings;

    await writeSave(save);
}

export async function saveMeta(
    meta: MetaSave
) {
    const save = await getSave() ?? createDefaultSave();

    save.meta = meta;

    await writeSave(save);
}

function migrateV0ToV1(old: LegacySaveData): SaveDataV1 {
    return {
        version: 1,
        settings: {
            buttons: old.buttons,
            volumes: old.volumes,
            camMoveAtEdge: old.camMoveAtEdge ?? true,
            showDamageNumbers: old.showDamageNumbers ?? true
        },
        ...(old.towerButtons ? {
            run: {
                scene: old.scene,
                sceneIndex: old.sceneIndex,
                level: old.level,
                wave: old.wave,
                health: old.health,
                maxHealth: old.maxHealth,
                towerCoins: old.towerCoins,
                deck: old.deck,
                hero: old.hero,
                heroCharge: old.heroCharge,
                shops: old.shops,
                difficulty: old.difficulty,
                nextTowerId: old.nextTowerId,
                mapData: old.mapData,
                tileGrid: old.tileGrid,
                pathTiles: old.pathTiles,
                towerButtons: old.towerButtons ?? [],
            }
        } : {}),
        meta: {
            unlockedHeroes: ["archer", "wizard"]
        }
    };
}

function migrate(save: any): SaveData {
    // V0 → V1
    if (
        typeof save === "object" &&
        save !== null &&
        !("version" in save)
    ) {
        save = migrateV0ToV1(save as LegacySaveData);
    }

    // V1 → V2 → V3 → ...
    while (save.version < CURRENT_SAVE_VERSION) {
        switch (save.version) {
            case 1:
                save = migrateV1ToV2(save);
                break;

            case 2:
                save = migrateV2ToV3(save);
                break;

            case 3:
                save = migrateV3ToV4(save);
                break;

            default:
                throw new Error(
                    `Unknown save version ${save.version}`
                );
        }
    }

    return save;
}

function migrateV1ToV2(save: SaveDataV1): SaveDataV2 {
    return {
        ...save,
        version: 2,
        settings: {
            ...save.settings
        },
        meta: {
            ...save.meta,
            seenTutorials: {}
        }
    };
}

function migrateV2ToV3(save: SaveDataV2): SaveDataV3 {
    return {
        ...save,
        version: 3,
        meta: {
            ...save.meta,
            spellsCast: 0,
            levelsWithoutLivesLost: 0,
            bossesKilled: 0,
            chestsOpened: 0,
            enemiesPoisoned: 0,
            campaignLevelsCompleted: 0,
            completedCampaigns: [{ world: 1, difficulty: "normal" }]
        }
    };
}

function migrateV3ToV4(
    save: SaveDataV3
): SaveDataV4 {
    const { run, ...rest } = save;

    return {
        ...rest,
        version: 4,
        run: run
            ? {
                ...run,
                mode: "campaign",
                seed: Math.floor(Math.random() * 2 ** 32)
            }
            : undefined
    };
}

type LegacySaveData = {
    volumes: {
        masterVolume: number,
        sfxVolume: number,
        musicVolume: number,
        uiVolume: number
    },
    camMoveAtEdge: boolean;
    showDamageNumbers: boolean;
    buttons: Record<string, { mouse?: MouseButton, keyboard?: Key }>;
    deck: Upgrade[];
    scene: Scene;
    towerCoins: number;
    hero: {
        id: HeroId;
        level: number;
        skills: SkillId[];
    };
    sceneIndex: number;
    level: number;
    health: number;
    maxHealth: number;
    shops: ("shop" | "altar")[];
    heroCharge: {
        damageDealt: number;
        charge: number;
        damageRequired: number;
    };
    difficulty: "normal" | "hard" | "expert";
    nextTowerId: number;
    towerButtons: TowerId[];
    mapData: MapData;
    tileGrid: Tile[][];
    wave: LevelId;
    pathTiles: PathTile[];
};

function isSaveData(data: unknown): data is SaveData {
    return (
        typeof data === "object" &&
        data !== null &&
        "version" in data &&
        "settings" in data &&
        "meta" in data
    );
}

export const DEFAULT_SETTINGS = {
    buttons: {
        cancel: {
            mouse: "right" as MouseButton
        },
        scroll: {
            mouse: "middle" as MouseButton
        },
        camLeft: {
            keyboard: "a" as Key
        },
        camRight: {
            keyboard: "d" as Key
        },
        camUp: {
            keyboard: "w" as Key
        },
        camDown: {
            keyboard: "s" as Key
        },
        pause: {
            keyboard: "escape" as Key
        },
        speed1x: {
            keyboard: "z" as Key
        },
        speed2x: {
            keyboard: "x" as Key
        },
        speed3x: {
            keyboard: "c" as Key
        },
        card1: {
            keyboard: "1" as Key
        },
        card2: {
            keyboard: "2" as Key
        },
        card3: {
            keyboard: "3" as Key
        },
        card4: {
            keyboard: "4" as Key
        },
        card5: {
            keyboard: "5" as Key
        },
        card6: {
            keyboard: "6" as Key
        },
        card7: {
            keyboard: "7" as Key
        },
        card8: {
            keyboard: "8" as Key
        },
        card9: {
            keyboard: "9" as Key
        },
        card10: {
            keyboard: "10" as Key
        }
    },
    camMoveAtEdge: true,
    showDamageNumbers: true,
    volumes: {
        masterVolume: 1,
        sfxVolume: 1,
        musicVolume: 1,
        uiVolume: 1,
        muted: false
    }
};

function parseSave(raw: string): SaveData {
    const parsed: unknown = JSON.parse(raw);
    const save = migrate(parsed);

    if (!isSaveData(save)) {
        throw new Error("Invalid save data");
    }

    return save;
}