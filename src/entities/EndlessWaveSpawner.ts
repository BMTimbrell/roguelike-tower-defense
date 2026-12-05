import type {
    KAPLAYCtx,
    Vec2
} from "kaplay";

import type {
    EndlessReward,
    MapChunk,
    PathTile,
    Tile,
    TotemGameObj,
    TowerGameObj,
    Wave
} from "../types";

import {
    BASE_DRAW_COST,
    ELEMENTS,
    ENDLESS_ENEMIES,
    FOG_Z,
    MAX_HAND_SIZE,
    ROUND_DRAW_NUM,
    SEEDS,
    TILE_SIZE,
    type EnemyId
} from "../constants";

import makeEnemy from "./Enemy";
import { revealChunk } from "../utils/generateFog";
import { generateWaypoints } from "../utils/generateProceduralMap";
import { store, gameStateAtom, mapAtom, rewardsAtom, rewardChoiceAtom, endlessMapStateAtom, unlockProgressionAtom, gameSpeedUIAtom } from "../store";
import makeTower from "./Tower";
import drawCards from "../utils/drawCards";
import { playUISound } from "../utils/soundHelpers";
import { createSeededRandom, type MapOrientation } from "../utils/seededRandom";
import makeHero from "./Hero";
import updateSkills from "../utils/updateSkills";
import addTowers, { setTowerDiscount } from "../utils/addTowers";
import { setBlockedTiles } from "../utils/makePlacementOnGrid";
import { saveRun } from "../platform/save";
import { checkUnlocks, saveMetaProgress } from "../utils/checkUnlocks";
import setGameSpeed from "../utils/setGameSpeed";

type EndlessWaveSpawnerOptions = {
    chunks: MapChunk[];
    tileGrid: Tile[][];
    waypoints: Vec2[];
    pathTiles: PathTile[];
    seed: number;
    orientation: MapOrientation;
    onChunkRevealed?: (chunk: MapChunk) => void;
    onWaveSave?: () => void;
    onWaveEnd?: (waveNumber: number) => void;
};

export default function makeEndlessWaveSpawner(
    k: KAPLAYCtx,
    opts: EndlessWaveSpawnerOptions
) {
    const {
        chunks,
        tileGrid,
        seed,
        pathTiles,
        orientation
    } = opts;

    let waypoints = opts.waypoints;

    let spawnQueue: {
        id: EnemyId;
        time: number;
    }[] = [];

    let timer = 0;
    let spawning = false;
    let waitingForNextWave = true;
    let scale = store.get(mapAtom).iconScale;
    let enemyDeadCheck = false;
    let gameOverCheck = true;

    function buildQueue(wave: Wave) {
        const queue: {
            id: EnemyId;
            time: number;
        }[] = [];

        let t = 0;

        for (const group of wave.spawns) {
            for (
                let i = 0;
                i < group.count;
                i++
            ) {
                queue.push({
                    id: group.id,
                    time: t
                });

                t += group.interval;
            }
        }

        return queue;
    }

    const spawner = k.add([
        "endlessWaveSpawner",
        {
            waveIndex: store.get(gameStateAtom).waveNumber - 1,

            startNextWave() {

                k.get("arrow").forEach(a => k.destroy(a));

                spawner.waveIndex++;

                const waveNumber =
                    spawner.waveIndex + 1;

                const wave = generateEndlessWave(
                    seed,
                    waveNumber
                );

                spawnQueue = buildQueue(wave);

                timer = 0;
                spawning = true;
                enemyDeadCheck = true;
                waitingForNextWave = false;

                let luckBonus = 0;

                if (waveNumber < 6) luckBonus = 0.25;
                else if (waveNumber < 12) luckBonus = 0.5;
                else if (waveNumber < 15) luckBonus = 1;
                else if (waveNumber < 20) luckBonus = 2;
                else if (waveNumber < 26) luckBonus = 4;
                else luckBonus = 6;

                if (waveNumber > 1) {
                    store.set(gameStateAtom, prev => ({
                        ...prev,
                        luck: prev.luck + luckBonus
                    }));
                }

                store.set(
                    gameStateAtom,
                    prev => ({
                        ...prev,
                        waveActive: true,
                        waveNumber
                    })
                );

                checkUnlocks(store.get(unlockProgressionAtom));

                (k.get("tower") as TowerGameObj[]).forEach(t => {
                    if (t.timeData) t.timeData.timeMultiplier = 1;
                    if (t.charge) t.charge.currentCharge = 0;
                });
            }
        }
    ]);

    spawner.onUpdate(async () => {
        scale = store.get(mapAtom).iconScale;
        if (store.get(gameStateAtom).gameOver) {
            if (gameOverCheck) {
                gameOverCheck = false;

                const gameOverText = k.add([
                    k.pos(k.toScreen(k.getCamPos())),
                    k.text("Game Over!", {
                        size: 16 * store.get(mapAtom).iconScale,
                        font: "free pixel"
                    }),
                    k.fixed(),
                    k.color(
                        ...([4, 5, 6].includes(store.get(gameStateAtom).level)
                            ? ([255, 0, 0] as [number, number, number])
                            : ([255, 255, 255] as [number, number, number]))
                    ),
                    {
                        update() {
                            setGameSpeed(k, 1);
                            store.set(gameSpeedUIAtom, prev => ({
                                ...prev,
                                visible: false,
                                activeIndex: 0
                            }));

                            gameOverText.timer -= k.dt();


                            if (gameOverText.timer >= 0) gameOverText.scale = gameOverText.scale.add(k.vec2(k.dt() * 3));

                            gameOverText.pos = k.toScreen(k.getCamPos());
                        },
                        timer: 1.5
                    },
                    k.anchor("center"),
                    k.scale(store.get(mapAtom).fontScale),
                    k.z(999999),
                ]);

                await saveRun(undefined);

                await saveMetaProgress();

                k.wait(0.5, () => {
                    const buttonPos = gameOverText.pos.add(0, 110);

                    const mainMenuButton = k.add([
                        k.rect(100, 25, { radius: 2 }),
                        k.pos(buttonPos),
                        k.anchor("center"),
                        k.area(),
                        k.fixed(),
                        k.scale(store.get(mapAtom).fontScale),
                        k.color(85, 85, 85),
                        {
                            update() {
                                mainMenuButton.pos = gameOverText.pos.add(0, 110);
                            }
                        },
                        k.z(1000000000)
                    ]);

                    const outline = k.add([
                        k.rect(100, 25, { radius: 2, fill: false }),
                        k.pos(buttonPos),
                        k.anchor("center"),
                        k.fixed(),
                        k.scale(store.get(mapAtom).fontScale),
                        k.opacity(0.5),
                        k.z(1000000001),
                        {
                            update() {
                                outline.pos = gameOverText.pos.add(0, 110);
                            }
                        },
                        k.outline(1, k.rgb(255, 255, 255))
                    ]);

                    const buttonText = k.add([
                        k.text("Main Menu", { size: 16, font: "free pixel" }),
                        k.pos(buttonPos.x, buttonPos.y),
                        k.scale(store.get(mapAtom).fontScale),
                        k.fixed(),
                        {
                            update() {
                                buttonText.pos = gameOverText.pos.add(0, 110);
                            }
                        },
                        k.anchor("center"),
                        k.z(1000000001)
                    ]);

                    mainMenuButton.onHover(() => {
                        k.setCursor("pointer");
                        mainMenuButton.color = k.rgb(144, 144, 144); // brighter green
                    });

                    mainMenuButton.onHoverEnd(() => {
                        k.setCursor("default");
                        mainMenuButton.color = k.rgb(85, 85, 85); // original color
                    });

                    mainMenuButton.onClick(() => {
                        k.go("mainMenu");
                    });
                });

            }
            return;
        }

        /*
         * WAVE FINISHED
         */
        if (!spawning) {
            const enemies = k.get("enemy");

            if (
                enemyDeadCheck &&
                enemies.length === 0 &&
                spawner.waveIndex >= 0
            ) {
                enemyDeadCheck = false;
                waitingForNextWave = true;

                store.set(
                    gameStateAtom,
                    prev => ({
                        ...prev,
                        waveActive: false
                    })
                );

                const incomeMod = k.get("hero")[0]?.incomeMod ?? 0;
                const freeCardDraw = k.get("hero")[0]?.freeCardDraw ?? false;

                const reward = Math.round(getEndlessReward(store.get(gameStateAtom).waveNumber) + incomeMod);
                const duration = 1;

                const offsets = [
                    [-1, 0],
                    [1, 0],
                    [0, -1],
                    [0, 1]
                ];

                offsets.forEach(([x, y]) => {
                    const outline = k.add([
                        k.pos(k.toScreen(k.vec2(k.getCamPos().x + x, k.getCamPos().y + y))),
                        k.text(`Reward: +${reward}`, {
                            font: "free pixel",
                            size: 32 * scale
                        }),
                        k.color("#000000"),
                        k.opacity(1),
                        k.fixed(),
                        k.z(999999),
                        "textOutline",
                        k.anchor("center"),
                        {
                            time: 0,
                            update() {
                                outline.time += k.dt() * store.get(gameStateAtom).timeScale;
                                const t = Math.min(rewardText.time / duration, 1);

                                const eased = 1 - Math.pow(t, 3);
                                outline.opacity = eased;

                                if (t >= duration) {
                                    k.destroy(outline);
                                }
                            }
                        }
                    ]);
                });

                const rewardText = k.add([
                    k.pos(k.toScreen(k.getCamPos())),
                    k.text(`Reward: +${reward}`, {
                        font: "free pixel",
                        size: 32 * scale
                    }),
                    k.opacity(1),
                    k.anchor("center"),
                    k.z(9999999),
                    k.fixed(),
                    {
                        time: 0,
                        update() {
                            rewardText.time += k.dt();
                            const t = Math.min(rewardText.time / duration, 1);

                            const eased = 1 - Math.pow(t, 3);
                            rewardText.opacity = eased;

                            if (t >= duration) {
                                k.destroy(rewardText);
                            }
                        }
                    }
                ]);

                const lostLifeThisWave = store.get(gameStateAtom).lostLifeThisWave;
                if (!lostLifeThisWave) {
                    const knight = (k.get("hero") as TowerGameObj[])
                        .find(tower => tower.is("knight"));

                    if (knight?.unbrokenResolve) {
                        knight.unbrokenResolveStacks ??= 0;
                        knight.unbrokenResolveStacks++;
                        if (knight.unbrokenResolveStacks <= 5) {
                            knight.unbrokenResolveDamage = Math.round(knight.stats.damage * knight.unbrokenResolveStacks * 0.15);

                            const icon = k.add([
                                k.sprite("buff damage"),
                                k.pos(knight.pos),
                                k.opacity(1),
                                {
                                    update() {
                                        icon.opacity -= k.dt() * 0.5;
                                        if (icon.opacity <= 0) k.destroy(icon);
                                    }
                                }
                            ]);
                        }

                    }
                }

                store.set(gameStateAtom, prev => ({
                    ...prev,
                    gold: prev.gold + reward,
                    deck: {
                        ...prev.deck,
                        drawCost: freeCardDraw ? 0 : BASE_DRAW_COST
                    },
                    lostLifeThisWave: false

                }));
                const deck = store.get(gameStateAtom).deck.cards;
                const cardsInHand = store.get(gameStateAtom).upgrades.length;
                const cardsToDraw = Math.min(ROUND_DRAW_NUM, MAX_HAND_SIZE - cardsInHand);
                if (cardsToDraw > 0) {
                    const cards = drawCards(k, deck, cardsToDraw);
                    store.set(gameStateAtom, prev => ({
                        ...prev,
                        upgrades: [
                            ...prev.upgrades,
                            ...cards
                        ]
                    }));
                }
                k.get("tower").forEach(tower => {
                    tower.buffs = null;
                });

                k.get("pathEntity").forEach(e => k.destroy(e));
                k.get("summon").forEach(s => s.enterState("die"));
                k.get("puddle").forEach(p => k.destroy(p));

                (k.get("tower") as TowerGameObj[]).forEach(e => {

                    if (e.farmData?.turnsRemaining) {
                        e.farmData.turnsRemaining--;

                        if (e.farmData.turnsRemaining <= 0) {
                            const plant = makeTower(k, {
                                towerId: SEEDS[e.farmData.plantedSeed ?? "nightshade"].growsInto,
                                pos: e.pos,
                                tileGrid: e.tileGrid,
                                pathTiles: e.pathTiles
                            });

                            store.set(gameStateAtom, prev => ({
                                ...prev,
                                nextTowerId: prev.nextTowerId + 1
                            }));

                            k.destroy(e);
                            plant.placed = true;
                            plant.opacity = 1;
                            plant.selected = false;
                            plant.hovered = false;

                            if (k.get("hero").some(hero => hero.hasRangeBoost)) {
                                const hero = k.get("hero")[0];

                                const towerCenter = plant.pos.add(k.vec2((plant.footprint.w * TILE_SIZE) / 2));
                                const heroCenter = hero.pos.add(k.vec2(TILE_SIZE / 2));

                                if (towerCenter.dist(heroCenter) <= TILE_SIZE * plant.footprint.w) {
                                    const amount = 1;
                                    plant.stats.range += amount;
                                }
                            }

                            if (k.get("hero").some(hero => hero.hasToxicAura)) {
                                const hero = k.get("hero")[0];

                                const towerCenter = plant.pos.add(k.vec2((plant.footprint.w * TILE_SIZE) / 2));
                                const heroCenter = hero.pos.add(k.vec2(TILE_SIZE / 2));

                                if (towerCenter.dist(heroCenter) <= TILE_SIZE * plant.footprint.w) {
                                    plant.element = "Poison";
                                    plant.hasToxicAura = true;
                                }
                            }

                            if (k.get("hero").some(hero => hero.hasBlock)) {
                                const hero = k.get("hero")[0];
                                const towerCenter = plant.pos.add(k.vec2((plant.footprint.w * TILE_SIZE) / 2));
                                const heroCenter = hero.pos.add(k.vec2(TILE_SIZE / 2));

                                if (towerCenter.dist(heroCenter) <= TILE_SIZE * plant.footprint.w) {
                                    plant.hasBlock = true;
                                }
                            }
                        } else {
                            e.gun.play(`grow${3 - e.farmData.turnsRemaining}`);
                        }
                    }
                });

                const waveNumber = store.get(gameStateAtom).waveNumber;
                const endlessReward = getEndlessRewardType(waveNumber);

                if (waveNumber === 16) {
                    window.platform?.
                        unlockAchievement("CARTOGRAPHER")
                        .then(success => {
                            if (!success) {
                                console.error("Failed to unlock Steam achievement");
                            }
                        });
                }

                if (waveNumber === 24) {
                    window.platform?.
                        unlockAchievement("SURVIVOR")
                        .then(success => {
                            if (!success) {
                                console.error("Failed to unlock Steam achievement");
                            }
                        });
                }

                if (waveNumber === 29) {
                    window.platform?.
                        unlockAchievement("ENDLESS_WARRIOR")
                        .then(success => {
                            if (!success) {
                                console.error("Failed to unlock Steam achievement");
                            }
                        });
                }

                opts.onWaveEnd?.(waveNumber);

                if (endlessReward.expand) {
                    const nextChunk = chunks.find(
                        chunk => !chunk.revealed
                    );

                    if (nextChunk) {
                        revealChunk(
                            k,
                            nextChunk,
                            tileGrid
                        );

                        // Entrance has moved, so rebuild
                        // the route.
                        waypoints = generateWaypoints(
                            k,
                            chunks,
                            orientation
                        );

                        opts.onChunkRevealed?.(nextChunk);

                    }
                }

                switch (endlessReward.type) {
                    case "hero":
                        const hero = store.get(gameStateAtom).hero;

                        if (hero) {
                            store.set(rewardsAtom, prev => ({
                                ...prev,
                                visible: true,
                                rewardIndex: 0,
                                addSkill: async (id) => {

                                    store.set(rewardsAtom, prev => ({
                                        ...prev,
                                        visible: false
                                    }));

                                    hero.skillIds.push(id)
                                    updateSkills(hero);

                                    const updatedHero = makeHero(
                                        k,
                                        {
                                            heroId: hero.heroId,
                                            pos: k.toWorld(k.mousePos()),
                                            tileGrid: hero.tileGrid,
                                            pathTiles: hero.pathTiles,
                                            level: hero.level + 1
                                        }
                                    );

                                    updatedHero.skillIds = hero.skillIds;

                                    store.set(gameStateAtom, prev => ({
                                        ...prev,
                                        hero: updatedHero,
                                        heroButton: {
                                            ...prev.heroButton,
                                            heroButton: {
                                                ...prev.heroButton,
                                                onClick: () => {
                                                    if (k.get("hero")[0]) k.destroy(k.get("hero")[0]);
                                                    else k.add(updatedHero);
                                                }
                                            },
                                        },
                                        heroCharge: {
                                            ...prev.heroCharge
                                        }
                                    }));

                                    const oldHero = k.get("hero")[0];
                                    if (oldHero && !oldHero.placed) k.destroy(oldHero);

                                    if (oldHero?.placed) {

                                        updatedHero.pos = oldHero.pos;
                                        updatedHero.placed = true;
                                        updatedHero.selected = false;
                                        updatedHero.hovered = false;
                                        updatedHero.opacity = 1;
                                        updatedHero.unbrokenResolveStacks = oldHero.unbrokenResolveStacks;
                                        updatedHero.unbrokenResolveDamage = oldHero.unbrokenResolveDamage;

                                        // preserve buffs and identity
                                        updatedHero.towerBuffs = [...hero.towerBuffs];
                                        updatedHero.instanceId = hero.instanceId;

                                        updatedHero.permanentRangeBonus = hero.permanentRangeBonus;
                                        updatedHero.permanentCritChanceBonus = hero.permanentCritChanceBonus;

                                        updatedHero.stats.range += hero.permanentRangeBonus;
                                        updatedHero.stats.critChance += hero.permanentCritChanceBonus;

                                        // transfer totem bindings
                                        for (const totem of k.get("totem") as TotemGameObj[]) {
                                            if (totem.captureTower === oldHero) {
                                                totem.captureTower = updatedHero;
                                            }
                                        }

                                        k.destroy(oldHero);
                                        k.add(updatedHero);
                                        const gridX = Math.floor(hero.pos.x / TILE_SIZE);
                                        const gridY = Math.floor(hero.pos.y / TILE_SIZE);
                                        setBlockedTiles({
                                            footprint: updatedHero.footprint,
                                            gridX,
                                            gridY,
                                            tileGrid: updatedHero.tileGrid,
                                            blocked: true
                                        });
                                        updatedHero.sprite.opacity = 1;

                                        if (updatedHero.changeNormalElement && !oldHero.changeNormalElement) {
                                            k.get("tower").forEach(tower => {
                                                if (tower.element === "Normal") {
                                                    const elements = Object.keys(ELEMENTS).filter(e => e !== "Normal");
                                                    const rand = k.randi(elements.length);
                                                    tower.element = elements[rand];
                                                }
                                            });
                                        }

                                        if (updatedHero.heroId === "archer" && updatedHero.hasRangeBoost) updatedHero.stats.range++;

                                        if (updatedHero.hasRangeBoost && !oldHero.hasRangeBoost) {
                                            k.get("tower").forEach(tower => {
                                                if (tower.name === "Farm Tower") return;
                                                if (tower === updatedHero) return;

                                                const towerCenter = tower.pos.add(k.vec2((tower.footprint.w * TILE_SIZE) / 2));
                                                const heroCenter = updatedHero.pos.add(k.vec2(TILE_SIZE / 2));

                                                if (towerCenter.dist(heroCenter) <= TILE_SIZE * tower.footprint.w) {
                                                    tower.stats.range++
                                                }
                                            });
                                        }

                                        if (updatedHero.hasToxicAura) {
                                            k.get("tower").forEach(tower => {
                                                if (tower === updatedHero) return;

                                                const towerCenter = tower.pos.add(k.vec2((tower.footprint.w * TILE_SIZE) / 2));
                                                const heroCenter = updatedHero.pos.add(k.vec2(TILE_SIZE / 2));

                                                if (towerCenter.dist(heroCenter) <= TILE_SIZE * tower.footprint.w) {
                                                    tower.element = "Poison";
                                                    tower.hasToxicAura = true;
                                                }
                                            });
                                        }

                                        if (updatedHero.hasBlock) {
                                            k.get("tower").forEach(tower => {
                                                const towerCenter = tower.pos.add(k.vec2((tower.footprint.w * TILE_SIZE) / 2));
                                                const heroCenter = updatedHero.pos.add(k.vec2(TILE_SIZE / 2));

                                                if (towerCenter.dist(heroCenter) <= TILE_SIZE * tower.footprint.w) {
                                                    tower.hasBlock = true;
                                                }
                                            });
                                        }
                                    }

                                    await saveEndlessCheckpoint(k, seed, opts.onWaveSave);
                                }
                            }));

                        }

                        break;
                    case "tower":
                        store.set(rewardsAtom, prev => ({
                            ...prev,
                            visible: true,
                            rewardIndex: 2,
                            addTower: async id => {

                                store.set(rewardsAtom, prev => ({
                                    ...prev,
                                    visible: false,
                                    rewardIndex: 0
                                }));

                                store.set(gameStateAtom, prev => ({
                                    ...prev,
                                    towerButtons: [
                                        ...addTowers(k, [...prev.towerButtons.map(tb => tb.id), id], tileGrid, pathTiles)
                                    ]
                                }));

                                const towerDiscount = k.get("hero")[0]?.discount ?? 1;
                                setTowerDiscount(towerDiscount);

                                if (store.get(gameStateAtom).towerButtons.length >= 11) {
                                    window.platform?.
                                        unlockAchievement("TOWER_COLLECTOR")
                                        .then(success => {
                                            if (!success) {
                                                console.error("Failed to unlock Steam achievement");
                                            }
                                        });
                                }

                                await saveEndlessCheckpoint(k, seed, opts.onWaveSave);
                            }

                        }));
                        break;
                    case "card":
                        if (store.get(gameStateAtom).waveNumber > 12 && store.get(gameStateAtom).deck.cards.length >= 6) {
                            store.set(rewardChoiceAtom, prev => ({
                                ...prev,
                                visible: true,
                                show: "upgrades"
                            }));
                        } else {
                            store.set(rewardsAtom, prev => ({
                                ...prev,
                                visible: true,
                                rewardIndex: 1,
                                endlessCards: async upgrade => {

                                    store.set(rewardsAtom, prev => ({
                                        ...prev,
                                        rewardIndex: 0,
                                        visible: false,
                                        endlessCards: null
                                    }));

                                    store.set(gameStateAtom, prev => ({
                                        ...prev,
                                        deck: {
                                            ...prev.deck,
                                            cards: [...prev.deck.cards, upgrade]
                                        }
                                    }));

                                    await saveEndlessCheckpoint(k, seed, opts.onWaveSave);

                                }
                            }));
                        }
                        break;
                    case null:
                        saveEndlessCheckpoint(k, seed, opts.onWaveSave);
                        break;
                }
            }


            return;
        }

        /*
         * SPAWN QUEUE
         */
        timer +=
            k.dt() *
            store.get(gameStateAtom).timeScale;

        while (
            spawnQueue.length &&
            spawnQueue[0].time <= timer
        ) {
            const spawn =
                spawnQueue.shift()!;

            makeEnemy(
                k,
                spawn.id,
                waypoints,
                0
            );
        }

        if (
            spawning &&
            spawnQueue.length === 0
        ) {
            spawning = false;
            enemyDeadCheck = true;
        }
    });

    let waveTextPos = k.vec2(20 * scale, 15 * scale);
    let buttonPos = k.vec2(waveTextPos).add(k.vec2(160 * scale, 10 * scale));

    k.onUpdate(() => {
        waveTextPos = k.vec2(20 * scale, 15 * scale);
        buttonPos = k.vec2(waveTextPos).add(k.vec2(160 * scale, 10 * scale));
    });

    const offsets = [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1]
    ];

    offsets.forEach(([x, y]) => {
        const outline = k.add([
            k.pos(waveTextPos.x + x * scale, waveTextPos.y + y * scale),
            k.text("", {
                size: 20 * scale,
                font: "free pixel"
            }),
            k.color("#000000"),
            k.opacity(store.get(gameStateAtom).hideUI ? 0 : 1),
            k.fixed(),
            k.z(FOG_Z + 1),
            {
                update() {
                    let textStr = "";

                    if (spawner.waveIndex < 0) {
                        textStr = 'Wave: 1';
                    } else if (spawning) {
                        textStr = `Wave: ${spawner.waveIndex + 1}`;
                    } else if (waitingForNextWave) {
                        textStr = `Wave: ${spawner.waveIndex + 2}`;
                    } else {
                        textStr = `Wave: ${spawner.waveIndex + 1}`;
                    }

                    outline.text = textStr;

                    outline.pos = waveTextPos.add(x * scale, y * scale);

                    outline.textSize = 20 * scale;
                    outline.opacity = store.get(gameStateAtom).hideUI || store.get(gameStateAtom).gameOver ? 0 : 1;
                }
            }
        ]);
    });
    let opacity = store.get(gameStateAtom).hideUI || store.get(gameStateAtom).gameOver ? 0 : 1;

    const waveText = k.add([
        k.pos(waveTextPos),
        k.color('#FFFFFF'),
        k.text("", {
            size: 20 * scale,
            font: "free pixel"
        }),
        k.opacity(opacity),
        k.fixed(),
        k.z(FOG_Z + 1),
        {
            update() {
                let textStr = "";

                if (spawner.waveIndex < 0) {
                    textStr = 'Wave: 1';
                } else if (spawning) {
                    textStr = `Wave: ${spawner.waveIndex + 1}`;
                } else if (waitingForNextWave) {
                    textStr = `Wave: ${spawner.waveIndex + 2}`;
                } else {
                    textStr = `Wave: ${spawner.waveIndex + 1}`;
                }

                waveText.text = textStr;

                waveText.pos = waveTextPos;

                waveText.textSize = 20 * scale;

                waveText.opacity = store.get(gameStateAtom).hideUI || store.get(gameStateAtom).gameOver ? 0 : 1;
            }
        }
    ]);

    const nextWaveButton = k.add([
        k.rect(100 * scale, 25 * scale, { radius: 2 * scale }),
        k.pos(buttonPos),
        k.anchor("center"),
        k.area(),
        k.fixed(),
        k.color(85, 85, 85),
        k.z(FOG_Z + 1),
        {
            update() {
                nextWaveButton.hidden = (!waitingForNextWave || store.get(gameStateAtom).gameOver);
                nextWaveButton.pos = buttonPos;
                nextWaveButton.width = 100 * scale;
                nextWaveButton.height = 25 * scale;
            }
        }
    ]);

    const outline = k.add([
        k.rect(100 * scale, 25 * scale, { radius: 2 * scale, fill: false }),
        k.pos(buttonPos),
        k.anchor("center"),
        k.fixed(),
        k.opacity(0.5),
        k.z(FOG_Z + 2),
        k.outline(1, k.rgb(255, 255, 255)),
        {
            update() {
                outline.hidden = (!waitingForNextWave || store.get(gameStateAtom).gameOver);
                outline.pos = buttonPos;
                outline.width = 100 * scale;
                outline.height = 25 * scale;
            }
        }
    ]);

    const buttonText = k.add([
        k.text("Start Wave", { size: 16 * scale, font: "free pixel" }),
        k.pos(buttonPos.x, buttonPos.y),
        k.fixed(),
        k.anchor("center"),
        k.z(FOG_Z + 2),
        {
            update() {
                buttonText.hidden = (!waitingForNextWave || store.get(gameStateAtom).gameOver);
                buttonText.pos = k.vec2(buttonPos.x, buttonPos.y);

                buttonText.textSize = 16 * scale;
            }
        }
    ]);

    nextWaveButton.onHover(() => {
        if (nextWaveButton.hidden) return;
        k.setCursor("pointer");
        playUISound(k, "ui hover");
        nextWaveButton.color = k.rgb(144, 144, 144); // brighter green
    });

    nextWaveButton.onHoverEnd(() => {
        k.setCursor("default");
        nextWaveButton.color = k.rgb(85, 85, 85); // original color
    });

    nextWaveButton.onClick(() => {
        if (nextWaveButton.hidden) return;
        playUISound(k, "start wave");

        if (waitingForNextWave) {
            waitingForNextWave = false;
            spawner.startNextWave();
        }
    });


    return spawner;
}

function generateEndlessWave(
    runSeed: number,
    waveNumber: number
): Wave {
    const rng = createSeededRandom(
        getWaveSeed(runSeed, waveNumber)
    );

    const waveBudgetFunc = (store.get(gameStateAtom).context?.getSceneName() ?? "endlessForest") === "endlessForest" ? getForestWaveBudget : getHellWaveBudget;

    const waveBudget = waveBudgetFunc(waveNumber);

    let remainingBudget = waveBudget;

    let remainingGiantBudget =
        waveBudget * getGiantBudgetRatio(waveNumber);

    const spawns: Wave["spawns"] = [];

    let previousEnemyId: EnemyId | null = null;

    while (remainingBudget > 0) {
        const availableEnemies =
            ENDLESS_ENEMIES.filter(enemy => {
                const minGroupCost =
                    enemy.cost * enemy.minGroupSize;

                return (
                    enemy.unlockWave <= waveNumber &&
                    minGroupCost <= remainingBudget &&
                    enemy.id !== previousEnemyId &&
                    (
                        !enemy.giant ||
                        minGroupCost <= remainingGiantBudget
                    )
                );
            });

        if (availableEnemies.length === 0) {
            break;
        }

        const enemy =
            availableEnemies[
            Math.floor(
                rng() *
                availableEnemies.length
            )
            ];

        const maxAffordable =
            Math.floor(
                remainingBudget / enemy.cost
            );

        const maxGiantAffordable =
            enemy.giant
                ? Math.floor(
                    remainingGiantBudget /
                    enemy.cost
                )
                : Infinity;

        const maxGroupSize = Math.min(
            enemy.maxGroupSize,
            maxAffordable,
            maxGiantAffordable
        );

        const count =
            enemy.minGroupSize +
            Math.floor(
                rng() *
                (
                    maxGroupSize -
                    enemy.minGroupSize +
                    1
                )
            );

        const groupCost =
            count * enemy.cost;

        spawns.push({
            id: enemy.id,
            count,
            interval: 0.75
        });

        remainingBudget -= groupCost;

        if (enemy.giant) {
            remainingGiantBudget -= groupCost;
        }

        previousEnemyId = enemy.id;
    }

    return {
        reward: 20,
        spawns
    };
}

function getWaveSeed(
    runSeed: number,
    waveNumber: number
) {
    return (
        runSeed +
        waveNumber * 0x9E3779B9
    ) >>> 0;
}

function getForestWaveBudget(wave: number) {
    let result = 0;

    for (let i = 0; i < wave; i++) {
        if (i < 6) result += 5;
        else if (i < 11) result += 10;
        else if (i < 14) result += 15;
        else if (i < 18) result += 20;
        else if (i < 21) result += 15;
        else result += 10;
    }

    return result;
}

function getHellWaveBudget(wave: number) {
    let result = 0;

    for (let i = 0; i < wave; i++) {
        if (i < 6) result += 5;
        else if (i < 11) result += 15;
        else if (i < 14) result += 20;
        else if (i < 18) result += 25;
        else if (i < 21) result += 20;
        else result += 15;
    }

    return result;
}

function getEndlessRewardType(
    waveNumber: number
): EndlessReward {
    const expand =
        (waveNumber - 1) % 5 === 0;

    // First wave is expand only
    if (waveNumber === 1) {
        return {
            type: null,
            expand: true
        };
    }

    const cycle = [
        "hero",
        "tower",
        "card"
    ] as const

    const type = cycle[(waveNumber - 2) % cycle.length];

    if (
        type === "tower" &&
        store.get(gameStateAtom).towerButtons.length >= 12
    ) return {
        type: null,
        expand: false
    };

    return {
        type,
        expand
    };
}

function getEndlessReward(wave: number) {
    let result = 0;

    for (let i = 0; i < Math.min(wave, 25); i++) {
        if (i < 6) result += 50;
        else if (i < 9) result += 60;
        else if (i < 12) result += 80;
        else if (i < 16) result += 100;
        else result += 150;
    }

    return result;
}

function getGiantBudgetRatio(waveNumber: number) {
    if (waveNumber < 5) return 0;
    if (waveNumber < 11) return 0.2;
    if (waveNumber < 21) return 0.25;
    if (waveNumber < 26) return 0.3;
    if (waveNumber < 31) return 0.35;
    if (waveNumber < 40) return 0.4;

    return 0.5;
}

export async function saveEndlessCheckpoint(k: KAPLAYCtx, seed: number, onWaveSave?: () => void) {
    // construct EndlessRunSave from current
    // game state + map entities

    const towers = (k.query({ include: "tower", exclude: "hero" }) as TowerGameObj[]).map(tower => ({
        instanceId: tower.instanceId,
        towerId: tower.towerId,
        tileX: tower.pos.x / TILE_SIZE,
        tileY: tower.pos.y / TILE_SIZE,
        upgrades: tower.upgrades,
        stats: tower.stats,
        priority: tower.priority,
        unlockedUpgradeSlots: tower.unlockedUpgradeSlots,
        battery: tower.battery ? tower.battery : undefined,
        killStacks: tower.killStacks ? tower.killStacks : undefined,
        farmData: tower.farmData ? tower.farmData : undefined,
        deathCharge: tower.deathCharge ? tower.deathCharge : undefined,
        towerBuffs: tower.towerBuffs.filter(buff => buff.timeLeft === undefined)
    }));

    let tileX = -1;
    let tileY = -1;

    if (k.get("hero")[0]?.placed) {
        tileX = Math.floor(k.get("hero")[0].pos.x / TILE_SIZE);
        tileY = Math.floor(k.get("hero")[0].pos.y / TILE_SIZE);
    }

    onWaveSave?.();

    await saveRun({
        mode: "endless",
        scene: store.get(gameStateAtom).scene,
        gold: store.get(gameStateAtom).gold,
        deck: store.get(gameStateAtom).deck.cards,
        hand: store.get(gameStateAtom).upgrades,
        health: store.get(gameStateAtom).health,
        maxHealth: store.get(gameStateAtom).maxHealth,
        hero: {
            id: store.get(gameStateAtom).hero?.heroId ?? "archer",
            level: store.get(gameStateAtom).hero?.level ?? 1,
            skills: store.get(gameStateAtom).hero?.skillIds ?? [],
            priority: store.get(gameStateAtom).hero?.priority ?? null,
            towerBuffs: store.get(gameStateAtom).hero?.towerBuffs ?? [],
            permanentCritBonus: store.get(gameStateAtom).hero?.permanentCritBonus ?? 0,
            permanentRangeBonus: store.get(gameStateAtom).hero?.permanentRangeBonus ?? 0,
            unbrokenResolveDamage: store.get(gameStateAtom).hero?.unbrokenResolveDamage ?? 0,
            unbrokenResolveStacks: store.get(gameStateAtom).hero?.unbrokenResolveStacks ?? 0,
            tileX,
            tileY
        },
        heroCharge: store.get(gameStateAtom).heroCharge,
        nextTowerId: store.get(gameStateAtom).nextTowerId,
        towerButtons: store.get(gameStateAtom).towerButtons.map(tb => tb.id),
        wave: store.get(gameStateAtom).waveNumber,
        endlessSeed: seed,
        mapChanges: {
            destroyedTrees: [...store.get(endlessMapStateAtom).destroyedTrees],
            obelisks: [...store.get(endlessMapStateAtom).obelisks],
            totems: [...store.get(endlessMapStateAtom).totems]
        },
        luck: store.get(gameStateAtom).luck,
        rerolls: store.get(gameStateAtom).rerolls ?? 0,
        chests: [...k.get("chest").map(chest => ({ x: chest.pos.x, y: chest.pos.y }))],
        towers
    });
}