import { type KAPLAYCtx, type Vec2, type GameObj } from 'kaplay';
import { store, gameStateAtom, cachedSaveAtom } from '../store';
import type { EnemyId, ProjectileId } from '../constants';
import { ENEMIES, HARD_HEALTH_MULT, HARD_SHIELD_MULT, STUN_DURATION, TILE_SIZE, TOWER_RANGE_TOLERANCE } from '../constants';
import healthBar from '../kaplayComponents/healthBar';
import statusEffect from '../kaplayComponents/statusEffect';
import { type TotemGameObj, type EnemyConfig, type EnemyGameObj, type presentSpawns, type SwarmVisual, type TowerGameObj } from '../types';
import makeEnemyProjectile from './EnemyProjectile';
import { aoeBurst } from '../utils/makeUnitCombat';
import { waitScaled } from '../utils/timerFunctions';
import { lifespan } from '../kaplayComponents/lifespan';
import { playSfx } from '../utils/soundHelpers';
import { tryShowTutorial } from '../utils/tutorialHelpers';
import makeChest from './makeChest';
import { rotateVector } from '../utils/targetingHelpers';
import { addTotemEffect, removeTotemEffect } from './Totem';
import { bossKillProgress } from '../utils/checkUnlocks';

export default function makeEnemy(
    k: KAPLAYCtx,
    enemyId: EnemyId,
    waypoints: Vec2[],
    pathIndex: number = 0,
    pos?: Vec2,
    stopIndexes?: number[],
    healthPercentage?: number
) {
    const difficulty = store.get(gameStateAtom).difficulty;
    const waveNumber = store.get(gameStateAtom).waveNumber;

    const expertBossHealthMult = "isBoss" in ENEMIES[enemyId] && ENEMIES[enemyId].isBoss && difficulty === "expert" ? 1.2 : 1;
    const expertEnemyMult = difficulty === "expert" ? (1 + waveNumber * 0.01 - 0.01) : 1;
    const expertEnemySpeedMult = difficulty === "expert" ? (1 + (waveNumber === 9 ? 0.05 : 0)) : 1;
    const health = Math.round(getHPAndArmour(ENEMIES[enemyId].hp, waveNumber) * (difficulty !== "normal" ? HARD_HEALTH_MULT : 1) * expertBossHealthMult * expertEnemyMult);

    const baseSpeed = getEnemySpeed(ENEMIES[enemyId].speed, waveNumber) * expertEnemySpeedMult;

    const armour = (ENEMIES[enemyId] as Record<"armour", number>).armour
        ? Math.round(getHPAndArmour((ENEMIES[enemyId] as Record<"armour", number>).armour, waveNumber) * (difficulty === "hard" ? 1.2 : 1) * expertEnemyMult)
        : 0;

    const enemy: EnemyGameObj = k.add([
        k.pos(pos ?? waypoints[pathIndex]),
        k.sprite(ENEMIES[enemyId].sprite, { anim: "move" }),
        k.anchor("center"),
        k.area({
            shape: new k.Rect(k.vec2(0), 16, 16)
        }),
        k.scale(1),
        k.rotate(),
        k.opacity(1),
        k.health(health, health),
        {
            path: waypoints,
            pathIndex,
            segmentStart: waypoints[0],
            segmentProgress: 0,
            baseSpeed: baseSpeed,
            enemyId,
            speed: baseSpeed,
            damage: ENEMIES[enemyId].damage,
            isDying: false,
            armour: armour,
            maxArmour: armour,
            ...("healer" in ENEMIES[enemyId] ? { healer: ENEMIES[enemyId].healer as { amount: number; range: number; }, healTickRate: 2 } : {}),
            ...("spawnOnDeath" in ENEMIES[enemyId] ? { spawnOnDeath: ENEMIES[enemyId].spawnOnDeath as { id: "slime"; amount: number; offset?: number; } } : {}),
            ...("spawnArmourOnDeath" in ENEMIES[enemyId] ? { spawnArmourOnDeath: ENEMIES[enemyId].spawnArmourOnDeath as { amount: number; range: number; } } : {}),
            ...("attacker" in ENEMIES[enemyId] ? {
                attacker: ENEMIES[enemyId].attacker as {
                    projectile: ProjectileId;
                    attackRange: number;
                    attackCooldown: number;
                    canAttack: boolean;
                    shootOffset?: Vec2;
                    rotateOnShoot?: boolean;
                }
            } : {}),
            ...("speedBooster" in ENEMIES[enemyId] ? { speedBooster: ENEMIES[enemyId].speedBooster as { amount: number; range: number; } } : {}),
            ...("isBoss" in ENEMIES[enemyId] && ENEMIES[enemyId].isBoss ? {
                boss: {
                    currentStopIndex: 0,
                    stopIndexes: stopIndexes ?? [],
                    reachedStopIndex: false,
                    presentDropIndex: 0,
                    ...("bossMechanic" in ENEMIES[enemyId] ? { bossMechanic: ENEMIES[enemyId].bossMechanic as "shield" | "escape" } : {})
                }
            } : {}),
            hasBeenPoisoned: false,
            debuffDurationMultiplier: 1,
            invincibleCooldown: "invincibleCooldown" in ENEMIES[enemyId] ? ENEMIES[enemyId].invincibleCooldown as number : 0,
            invincibleTimer: "invincibleCooldown" in ENEMIES[enemyId] ? ENEMIES[enemyId].invincibleCooldown as number : 0,
            invincible: false,
            invincibleDuration: "invincibleDuration" in ENEMIES[enemyId] ? ENEMIES[enemyId].invincibleDuration as number : 2,
            stunResistance: false,
            shellBroken: false,
            killer: null,
            healthRegen: 0,
            armourRegen: 0,
            statusImmunity: false,
            stunResistanceDuration: 3,
            goldDropped: ENEMIES[enemyId].goldDropped,
            stunResistanceTimer: 0,
            chestValue: ENEMIES[enemyId].chestValue,
            darkHarvestDamage: 0,
            ...("checkpointTimer" in ENEMIES[enemyId] ? {
                checkpointTimer: ENEMIES[enemyId].checkpointTimer as number,
                checkpointDuration: ENEMIES[enemyId].checkpointTimer as number
            } : {}),
            ...("shieldHp" in ENEMIES[enemyId] ? {
                shieldHp: (ENEMIES[enemyId].shieldHp as number) * (difficulty === "hard" ? HARD_SHIELD_MULT : difficulty === "expert" ? 1.3 : 1),
                maxShieldHp: (ENEMIES[enemyId].shieldHp as number) * (difficulty === "hard" ? HARD_SHIELD_MULT : difficulty === "expert" ? 1.3 : 1)
            } :
                {}),
            spawnIce: "spawnIce" in ENEMIES[enemyId],
            spawnPoisonMist: false,
            ...("hasLargeSoul" in ENEMIES[enemyId] ? { hasLargeSoul: ENEMIES[enemyId].hasLargeSoul as boolean } : {}),
            ...("hasGiantSoul" in ENEMIES[enemyId] ? { hasLargeSoul: ENEMIES[enemyId].hasGiantSoul as boolean } : {}),
            ...("shieldSprite" in ENEMIES[enemyId] ? { shieldSprite: ENEMIES[enemyId].shieldSprite as string } : {}),
            ...("shootSound" in ENEMIES[enemyId] ? { shootSound: ENEMIES[enemyId].shootSound as string } : {}),
            ...("swarmVisual" in ENEMIES[enemyId] ? { swarmVisual: ENEMIES[enemyId].swarmVisual as SwarmVisual } : {}),
            speedMultipliers: {
                chill: 1,
                boost: 1,
                wind: 1,
                ice: 1,
                totem: 1
            },
            totemEffects: new Set<TotemGameObj>(),
            ...("batDuration" in ENEMIES[enemyId] ? { batDuration: ENEMIES[enemyId].batDuration as number } : {}),
            ...("batCooldown" in ENEMIES[enemyId] ? { batCooldown: ENEMIES[enemyId].batCooldown as number } : {}),
            ...("suckBloodCooldown" in ENEMIES[enemyId] ? { suckBloodCooldown: ENEMIES[enemyId].suckBloodCooldown as number } : {}),
            ...("suckAmount" in ENEMIES[enemyId] ? { suckAmount: ENEMIES[enemyId].suckAmount as number } : {}),
            ...(enemyId === "grimReaper" || enemyId === "giantGrimReaper" ? {
                soulCount: 0,
                reaperEmpowerUpdate: null,
                reaperEmpowerElapsed: 0
            } : {}),
            ...("castCooldown" in ENEMIES[enemyId] ? { castCooldown: ENEMIES[enemyId].castCooldown as number } : {}),
            ...("castRange" in ENEMIES[enemyId] ? { castRange: ENEMIES[enemyId].castRange as number } : {}),
            ...("castDuration" in ENEMIES[enemyId] ? { castDuration: ENEMIES[enemyId].castDuration as number } : {}),
            blockSources: new Set<EnemyGameObj>()
        },
        k.state("move", ["move", "stunned", "attack", "idle", "escape", "hidden", "shield", "shellBreak", "cast", "roar"]),
        statusEffect(),
        k.z(1),
        "enemy",
        "targetable",
        enemyId === "grimReaper" || enemyId === "giantGrimReaper" ? "grimreaper" : "",
        "isBoss" in ENEMIES[enemyId] && ENEMIES[enemyId].isBoss ? "boss" : "",
        `${enemyId}-enemy`
    ]);

    if (healthPercentage) {
        enemy.setHP(Math.round(healthPercentage * (enemy.maxHP() ?? 1)));
    }

    enemy.animSpeed = store.get(gameStateAtom).timeScale;

    if (enemy.armour > 1) {
        // armour tutorial
        const save = store.get(cachedSaveAtom);
        if (save) {
            tryShowTutorial("armour", save);
        }
    }

    if (enemy.boss) enemy.use(healthBar(k, 1, { isBoss: true }));

    enemy.onHurt(amount => {
        if (amount === undefined) {
            return;
        }

        if ((enemyId === "masochist" || enemyId === "giantMasochist") && painTimer <= 0 && painInterval && !enemy.isDying) {
            painTimer += painInterval * k.dt() * store.get(gameStateAtom).timeScale;
            let newSprite: string | undefined;

            switch (enemy.sprite) {
                case "masochist":
                    newSprite = "masochist happy";
                    break;
                case "masochist happy":
                    newSprite = "masochist delighted";
                    break;
                case "giant masochist":
                    newSprite = "giant masochist happy";
                    break;
                case "giant masochist happy":
                    newSprite = "giant masochist delighted";
                    break;
                default: newSprite = "masochist";
            }

            if (enemy.sprite === "masochist" || enemy.sprite === "giant masochist") {
                enemy.unuse("healthBar");
                enemy.use(k.sprite(newSprite, { anim: "move" }));
                enemy.baseSpeed *= 1.5;
                updateSpeed.call(enemy);
                enemy.use(healthBar(k, 2));
            } else if (enemy.sprite === "masochist happy" || enemy.sprite === "giant masochist happy") {
                enemy.unuse("healthBar");
                enemy.use(k.sprite(newSprite, { anim: "move" }));
                enemy.baseSpeed *= 1.5;
                updateSpeed.call(enemy);
                enemy.use(healthBar(k, 2));
            }
        }

        const prevDamageDealt = store.get(gameStateAtom).heroCharge.damageDealt;
        const damageDealt = prevDamageDealt + (enemy.hp() > 0 ? amount : amount + enemy.hp());

        store.set(gameStateAtom, prev => ({
            ...prev,
            heroCharge: {
                ...prev.heroCharge,
                damageDealt,
                charge: Math.min((damageDealt) / prev.heroCharge.damageRequired / (difficulty === "hard" ? HARD_HEALTH_MULT : 1), 1)
            }
        }));

        // hero charge tutorial
        if (store.get(gameStateAtom).heroCharge.charge >= 1) {
            const save = store.get(cachedSaveAtom);
            if (save) {
                tryShowTutorial("heroCharge", save);
            }
        }

        if (enemy.isDying) return;

        if (!enemy.has("healthBar")) {
            enemy.use(healthBar(k, 2));
        }
    });

    enemy.onCollide("cursor", () => {
        if (!enemy.has("healthBar")) {
            enemy.use(healthBar(k, 0.3));
        }
    });

    let roarTarget: TowerGameObj | null;

    enemy.onStateEnter("roar", ({ killer }) => {
        roarTarget = killer as TowerGameObj;
        enemy.play("roar");
        playSfx(k, "satan roar");

        enemy.checkpointDuration = Math.max(4, enemy.checkpointTimer ?? 2);
        enemy.checkpointTimer = enemy.checkpointDuration;
    });

    enemy.onAnimEnd(anim => {
        if (anim === "die") {
            if (enemy.sprite === "rock titan") {
                enemy.unuse("healthBar");
                enemy.use(k.sprite("headless rock titan"));
                enemy.isDying = false;
                if (enemy.state === "move") {
                    enemy.play("move");
                } else {
                    enemy.play("idle");
                }
                enemy.use(healthBar(k, 1, { isBoss: true }));
                return;
            } else if (enemy.sprite === "headless rock titan") {
                enemy.unuse("healthBar")
                enemy.use(k.sprite("torsoless rock titan"));
                enemy.isDying = false;
                if (enemy.state === "move") {
                    enemy.play("move");
                } else {
                    enemy.play("idle");
                }
                enemy.use(healthBar(k, 1, { isBoss: true }));
                return;
            }

            const luckGain = 0.0025 * enemy.goldDropped;
            store.set(gameStateAtom, prev => ({
                ...prev,
                luck: prev.luck + luckGain
            }));

            const treasureIncrease = k.get("hero")[0]?.treasureIncrease;

            // chance to spawn chest
            if (Math.random() * 100 < store.get(gameStateAtom).luck * enemy.chestValue) {
                makeChest(k, enemy.pos);
                store.get(gameStateAtom).luck -= (treasureIncrease ? 0.7 : 1);
            }
            if (!(ENEMIES[enemyId] as { noDestroyOnDieAnimation?: boolean; }).noDestroyOnDieAnimation) k.destroy(enemy);
        } else if (anim === "escape") {
            enemy.enterState("hidden");
        } else if (anim === "attack" || anim === "createShield") {
            if (!enemy.boss) {
                enemy.play("move");
            } else enemy.play("idle");
        } else if (anim === "shellBreak" && "breakShell" in ENEMIES[enemyId]) {
            enemy.baseSpeed *= (ENEMIES[enemyId].breakShell as { speedMultiplier: number; }).speedMultiplier;
            updateSpeed.call(enemy);
            enemy.enterState("move");
        } else if (anim === "roar") {
            makeEnemyProjectile(k, {
                id: 'sun',
                pos: enemy.pos,
                target: roarTarget || (k.get("tower") as TowerGameObj[])[0],
                hitChance: enemy.has("blind") ? 0.3 : 1
            });
            attackTimer = 2;

            if (enemy?.boss?.reachedStopIndex) {
                enemy.enterState("attack");
            }
            else enemy.enterState("move");
        }
    });

    enemy.onStateEnter("idle", () => {
        if (enemy.shellBroken) {
            enemy.play("idleShellBroken");
        } else enemy.play("idle");

        if (!store.get(gameStateAtom).waveActive) {
            if ("checkpointTimer" in ENEMIES[enemyId]) {
                enemy.checkpointDuration = ENEMIES[enemyId].checkpointTimer as number;
                enemy.checkpointTimer = enemy.checkpointDuration
            }
            if ("shieldHp" in ENEMIES[enemyId]) {
                enemy.maxShieldHp = (ENEMIES[enemyId].shieldHp as number) * (difficulty === "hard" ? HARD_SHIELD_MULT : difficulty === "expert" ? 1.3 : 1);
            }

            attackTimer = 0;
        }
    });

    enemy.onStateUpdate("idle", () => {
        if (!store.get(gameStateAtom).waveActive) {
            enemy.statuses.forEach(s => {
                if (enemy.has(s)) enemy.unuse(s);
            });
        }
    });

    let healthRegenTimer = 0;
    const healthRegenTick = 1;
    let armourRegenTimer = 0;
    const armourRegenTick = 1;

    let painTimer = 0;
    let painInterval = enemyId === "masochist" || enemyId === "giantMasochist" ? 0.5 : undefined;

    enemy.onUpdate(() => {
        if (enemy.isDying) return;
        updateTotemMembership(k, enemy);

        if (enemy.soulCount && enemy.soulCount >= 5) {
            if (enemyId === "grimReaper") {
                k.destroy(enemy);
                makeEnemy(k, "giantGrimReaper", enemy.path, enemy.pathIndex, enemy.pos, undefined, enemy.hp() / (enemy.maxHP() ?? 1));
            } else if (enemyId === "giantGrimReaper") {
                enemy.soulCount = 0;
                let didShoot = false;
                (k.get("tower") as TowerGameObj[]).forEach(tower => {
                    if (tower.pos.add(tower.footprint.w * TILE_SIZE / 2).dist(enemy.pos) <= TILE_SIZE * 5) {
                        makeEnemyProjectile(k, {
                            id: "ghostProjectile",
                            pos: enemy.pos,
                            target: tower,
                            hitChance: enemy.has("blind") ? 0.3 : 1,
                            damage: 1.5
                        });
                        didShoot = true;
                    }
                });

                if (didShoot) playSfx(k, "ghosts", 1.5, enemy.pos);
            }
        }

        if (painInterval && painTimer > 0) painTimer -= k.dt() * store.get(gameStateAtom).timeScale;

        if (enemy.healthRegen > 0) {
            healthRegenTimer -= k.dt() * store.get(gameStateAtom).timeScale;
            if (healthRegenTimer <= 0) {
                healthRegenTimer += healthRegenTick;
                if (!enemy.has("curse")) {
                    enemy.heal(Math.min((enemy.maxHP() ?? 10) * enemy.healthRegen, 100));
                    const healEffect = k.add([
                        k.sprite("heal effect", { anim: "heal" }),
                        k.pos(enemy.pos),
                        k.anchor("center"),
                        k.z(999),
                        k.opacity(1),
                        {
                            update() {
                                healEffect.pos = enemy.pos;
                            }
                        }
                    ]);

                    healEffect.onAnimEnd(() => k.destroy(healEffect));
                }
            }
        }

        if (enemy.armourRegen > 0) {
            armourRegenTimer -= k.dt() * store.get(gameStateAtom).timeScale;
            if (armourRegenTimer <= 0) {
                armourRegenTimer += armourRegenTick;

                const armourAmount = Math.min(Math.max(1, (enemy.maxHP() ?? 10) * enemy.armourRegen), 10);

                enemy.armour += armourAmount;
                enemy.maxArmour += armourAmount;

                const armourEffect = k.add([
                    k.sprite("shield"),
                    k.pos(enemy.pos),
                    k.anchor("center"),
                    lifespan(k, 1),
                    k.z(9999999),
                    k.opacity(1),
                    {
                        update() {
                            armourEffect.pos = enemy.pos;
                            armourEffect.opacity -= k.dt() * store.get(gameStateAtom).timeScale;
                        }
                    }
                ]);

            }
        }

        if (enemy.state === "stunned") return;

        if ((enemyId === "rockTitan" || enemyId === "fakeRockTitan") && enemy.maxHP() && enemy.hp() / enemy.maxHP()! <= 0.66 && enemy.sprite === "rock titan") {
            playSfx(k, "rock smash", 0.75, enemy.pos);
            enemy.play("die");
            enemy.isDying = true;
        } else if ((enemyId === "rockTitan" || enemyId === "fakeRockTitan") && enemy.maxHP() && enemy.hp() / enemy.maxHP()! <= 0.33 && enemy.sprite === "headless rock titan") {
            playSfx(k, "rock smash", 0.75, enemy.pos);
            enemy.play("die");
            enemy.isDying = true;
        }
    });

    if (enemy.swarmVisual) {
        const locusts = createSwarmVisuals(k, enemy, enemy.swarmVisual.swarmCount, enemyId === "beeSwarm");
        enemy.damage = locusts.length;

        enemy.onUpdate(() => {
            updateSwarmVisuals(enemy, locusts);
            enemy.damage = locusts.length;
        });

        enemy.onHurt((amount) => {
            if (!enemy.swarmVisual || locusts.length <= 1 || !amount) return;

            const maxHP = enemy.maxHP();
            if (!maxHP) return;

            const currentHP = enemy.hp();
            const oldHealth = currentHP + amount;

            const oldCount = Math.floor(
                oldHealth / maxHP * enemy.swarmVisual.swarmCount
            );

            const newCount = Math.floor(
                currentHP / maxHP * enemy.swarmVisual.swarmCount
            );

            const deaths = oldCount - newCount;

            for (let i = 0; i < deaths && locusts.length > 1; i++) {
                killSwarmLocust(k, locusts, enemyId === "beeSwarm");
            }
        });

        enemy.onDeath(() => {
            while (locusts.length > 0) {
                killSwarmLocust(k, locusts, enemyId === "beeSwarm");
            }
        });


    }

    enemy.onStateEnter("move", () => {
        if (enemy.shellBroken) {
            enemy.play("run");
            return;
        }
        if (!enemy.isBat) enemy.play("move");
    });

    enemy.onStateEnter("attack", () => {
        enemy.play("idle");
    });

    enemy.onStateUpdate("hidden", () => {
        if (!store.get(gameStateAtom).waveActive) {
            enemy.invincible = false;
            enemy.hidden = false;
            enemy.enterState("idle");
        }
    });

    enemy.onStateEnd("hidden", () => {
        enemy.invincible = false;
        enemy.hidden = false;
    });

    enemy.onStateEnter("stunned", () => {
        playSfx(k, "dizzy", 1, enemy.pos);

        enemy.stunResistance = true;
        enemy.stunResistanceTimer = enemy.stunResistanceDuration;

        if (enemy.shellBroken) enemy.play("idleShellBroken");
        else if (!enemy.isBat) enemy.play("idle");

        const dizzyEffect = k.add([
            k.sprite("dizzy", { anim: "dizzy" }),
            k.anchor("center"),
            k.pos(enemy.pos),
            k.z(999),
            `dizzy ${enemy.id}`
        ]);
        waitScaled(k, STUN_DURATION, () => {
            k.destroy(dizzyEffect);
            if (enemy?.boss?.reachedStopIndex) enemy.enterState("attack");
            else if (!enemy.isDying) {
                enemy.enterState("move");
            }
        });
    });

    let healTimer = enemy.healTickRate ?? 0;
    let attackTimer = 0;
    let dir = k.vec2(0);

    // attack for boss
    enemy.onStateUpdate("attack", () => {
        if (!store.get(gameStateAtom).waveActive) enemy.enterState("idle");

        const timeScale = store.get(gameStateAtom).timeScale;
        if (enemy.stunResistanceTimer > 0) {
            enemy.stunResistanceTimer -= k.dt() * timeScale;
        } else enemy.stunResistance = false;

        if (enemy.checkpointTimer !== undefined) {
            enemy.checkpointTimer -= k.dt() * timeScale;
            if (enemy.checkpointTimer <= 0 && enemy.getCurAnim()?.name !== "die") {
                if (enemy.boss?.bossMechanic === "escape") enemy.enterState("escape");
                if (enemy.boss?.bossMechanic === "shield") enemy.enterState("shield");
            }
        }

        if (attackTimer > enemy.attacker!.attackCooldown) attackTimer = enemy.attacker!.attackCooldown;

        if (attackTimer > 0) {
            attackTimer -= k.dt() * timeScale;
        }

        while (attackTimer <= 0) {
            const towers = (k.get("tower") as TowerGameObj[]).filter(
                t => t.placed && t.name !== "Farm Tower" && enemy.pos.dist(t.pos.add((t.footprint.w * TILE_SIZE) / 2, (t.footprint.h * TILE_SIZE) / 2)) <= enemy.attacker!.attackRange * TILE_SIZE
            );
            if (!towers.length) break;

            const index = k.randi(towers.length);

            if (enemy.shootSound) playSfx(k, enemy.shootSound, 1, enemy.pos);

            makeEnemyProjectile(k, {
                id: enemy.attacker!.projectile as ProjectileId,
                pos: enemy.pos,
                target: towers[index],
                hitChance: enemy.has("blind") ? 0.3 : 1,
                summonAnim: (ENEMIES[enemyId] as { attacker?: { summonAnim?: string; } }).attacker?.summonAnim ?? undefined
            });

            if (enemy.hasAnim("attack")) enemy.play("attack");
            attackTimer += enemy.attacker!.attackCooldown;
        }
    });

    let satanMist: GameObj | null = null;

    enemy.onStateEnter("escape", () => {
        enemy.angle = 0;
        enemy.play("escape");

        if (enemyId === "satan") {
            playSfx(k, "satan mist")
            satanMist = makeSatanMist(k, enemy);
        }
    });

    enemy.onStateEnd("hidden", () => {
        if (satanMist) {
            k.destroy(satanMist);
            satanMist = null;
        }
    });

    enemy.onStateUpdate("escape", () => {
        enemy.statuses.forEach(s => {
            if (enemy.has(s)) enemy.unuse(s);
        });
    });

    enemy.onStateEnter("hidden", () => {
        enemy.invincible = true;
        enemy.hidden = true;

        attackTimer = 0;

        enemy.statuses.forEach(s => {
            if (enemy.has(s)) enemy.unuse(s);
        });
    });

    enemy.onStateEnter("shield", () => {
        if (enemy.hasAnim("createShield")) {
            enemy.play("createShield");
        } else enemy.play("idle");
        enemy.shieldHp = enemy.maxShieldHp;

        const shieldSound = (ENEMIES[enemyId] as { shieldSound: string }).shieldSound;

        if (shieldSound) playSfx(k, shieldSound, 1, enemy.pos);

        enemy.statuses.forEach(s => {
            if (enemy.has(s)) enemy.unuse(s);
        });

        const shield = k.add([
            k.sprite(enemy.shieldSprite ?? "slime shield", { anim: "appear" }),
            k.anchor("center"),
            k.pos(enemy.pos),
            k.z(999999),
            "shield"
        ]);

        console.log(enemy.shieldSprite)

        shield.onAnimEnd(anim => {
            console.log(shield.hasAnim("animate"))
            if (anim === "appear" && shield.hasAnim("animate")) {
                
                shield.play("animate");
            }
        });

        const barWidth = 64;
        const barHeight = 5;

        const shieldBar = k.add([
            k.rect(barWidth, barHeight),
            k.color(70, 70, 70),
            k.pos(enemy.pos.sub(enemy.width / 4, enemy.height / 4)),
            k.z(999999),
            k.opacity(1),
            k.outline(1, k.BLACK),
            "shieldBar"
        ]);

        k.add([
            k.rect(barWidth, barHeight),
            k.color(k.Color.fromHex("#5ba675")),
            k.pos(shieldBar.pos),
            k.opacity(1),
            k.z(999999),
            "shieldHealth"
        ]);
    });

    enemy.onStateUpdate("shield", () => {
        if (enemy.shieldHp && enemy.maxShieldHp)
            k.get("shieldHealth")[0].width = (enemy.shieldHp / enemy.maxShieldHp) * k.get("shieldBar")[0].width;

        enemy.statuses.forEach(s => {
            if (enemy.has(s)) enemy.unuse(s);
        });
        if (!store.get(gameStateAtom).waveActive) enemy.enterState("idle");
        if (!enemy.shieldHp || enemy.shieldHp <= 0) {
            if (enemy.maxShieldHp) {
                enemy.maxShieldHp *= 2;
                if (enemy.checkpointDuration !== undefined) {
                    enemy.checkpointDuration = Math.max(2, enemy.checkpointDuration / 2);
                    enemy.checkpointTimer = enemy.checkpointDuration;
                }
            }
            enemy.enterState("attack");
        }
    });

    enemy.onStateEnd("shield", () => {
        k.destroy(k.get("shield")[0]);

        const bar = k.get("shieldBar")[0];
        const barHealth = k.get("shieldHealth")[0];

        bar.onUpdate(() => {
            bar.opacity -= k.dt() * store.get(gameStateAtom).timeScale;
        });

        barHealth.onUpdate(() => {
            barHealth.opacity -= k.dt() * store.get(gameStateAtom).timeScale;
        });

        waitScaled(k, 0.5, () => {
            k.destroy(bar);
            k.destroy(barHealth);
        })
    });

    let castTimer = enemy.castDuration ?? 0;
    let castCircle: GameObj | undefined;
    let occultistShield: GameObj | undefined;

    enemy.onStateEnter("cast", () => {
        enemy.play("cast");

        playSfx(k, "occultist spell", 1, enemy.pos);

        castCircle = k.add([
            k.sprite("occultist circle"),
            k.scale(enemy.castRange ?? 1),
            k.anchor("center"),
            k.pos(enemy.pos)
        ]);
        occultistShield = k.add([
            k.sprite("occultist shield", { anim: "shield" }),
            k.anchor("center"),
            k.z(9999999),
            k.pos(enemy.pos)
        ]);

        occultistShield.width = (enemy.castRange ?? 0) * TILE_SIZE * 2;
        occultistShield.height = (enemy.castRange ?? 0) * TILE_SIZE * 2;
    });

    enemy.onStateEnd("cast", () => {
        castTimer = enemy.castDuration ?? 0;
        if (castCircle) k.destroy(castCircle);
        if (occultistShield) k.destroy(occultistShield);
        for (const target of k.get("enemy") as EnemyGameObj[]) {
            target.blockSources.delete(enemy);
        }
    });

    enemy.onStateUpdate("cast", () => {
        if (enemy.isDying) return;

        if (castTimer > 0) castTimer -= store.get(gameStateAtom).timeScale * k.dt();
        if (castTimer <= 0) {
            enemy.enterState("move");
            return;
        }

        for (const target of k.get("enemy") as EnemyGameObj[]) {
            if (target.isDying) continue;

            if (
                target.pos.dist(enemy.pos) <= (enemy.castRange ?? 0) * TILE_SIZE
            ) {
                target.blockSources.add(enemy);
            } else {
                target.blockSources.delete(enemy);
            }
        }
    });

    let rotateOnShootTimer = 0;
    let batTimer = enemy.batCooldown ?? 0;
    let suckBloodTimer = enemy.suckBloodCooldown ?? 0;
    let castCooldownTimer = enemy.castCooldown ?? 0;

    enemy.onStateUpdate("move", () => {
        const timeScale = store.get(gameStateAtom).timeScale;
        if (enemy.isDying) return;

        if (enemy.invincibleCooldown && enemy.invincibleTimer > 0) {
            enemy.invincibleTimer -= k.dt() * timeScale;
            if (enemy.invincibleTimer <= 0) enemy.invincible = true;
        }

        if (enemy.castCooldown && castCooldownTimer > 0) {
            castCooldownTimer -= k.dt() * timeScale;
        }

        if (enemy.castCooldown && castCooldownTimer <= 0) {
            castCooldownTimer = enemy.castCooldown ?? 0;
            enemy.enterState("cast");
        }

        if (enemy.suckBloodCooldown && suckBloodTimer > enemy.suckBloodCooldown) {
            suckBloodTimer = enemy.suckBloodCooldown;
        }

        if (enemy.suckBloodCooldown && suckBloodTimer > 0) {
            suckBloodTimer -= k.dt() * timeScale;
        }

        if (suckBloodTimer <= 0 && enemy.suckBloodCooldown) {
            const enemies = k.get("enemy") as EnemyGameObj[];
            const range = 2 * TILE_SIZE;

            let target: EnemyGameObj | undefined;
            let closestDistance = Infinity;

            for (const e of enemies) {
                if (e.isDying || e.invincible || e === enemy || e.blockSources.size > 0) continue;

                const distance = e.pos.dist(enemy.pos);

                if (distance <= range && distance < closestDistance) {
                    target = e;
                    closestDistance = distance;
                }
            }

            if (target && enemy.hp() < (enemy.maxHP() ?? 100) && !enemy.isBat) {
                suckBloodTimer += enemy.suckBloodCooldown;
                playSfx(k, "blood splatter", 1, target.pos);
                createBloodParticles(
                    k,
                    target,
                    enemy
                );

                target.hurt(enemy.suckAmount ?? 10);

                waitScaled(k, 0.2, () => {
                    enemy.heal((enemy.suckAmount ?? 10) * 3);
                    const healEffect = k.add([
                        k.sprite("heal effect", { anim: "heal" }),
                        k.pos(enemy.pos),
                        k.anchor("center"),
                        k.z(999),
                        k.opacity(1),
                        {
                            update() {
                                healEffect.pos = enemy.pos;
                            }
                        }
                    ]);

                    healEffect.onAnimEnd(() => k.destroy(healEffect));
                });

            }
        }


        if (enemy.batCooldown && batTimer > 0) {
            batTimer -= k.dt() * timeScale;
            if (batTimer <= 0) {
                enemy.play("fly");
                enemy.isBat = true;
                enemy.baseSpeed *= 2;
                updateSpeed.call(enemy);
            }
        }

        if (enemy.batCooldown && enemy.isBat && enemy.batDuration) {
            enemy.batDuration -= k.dt() * timeScale;

            if (enemy.batDuration <= 0) {
                enemy.play("move");
                enemy.isBat = false;
                enemy.baseSpeed = ENEMIES[enemyId].speed;
                updateSpeed.call(enemy);
                batTimer = enemy.batCooldown;
                enemy.batDuration = "batDuration" in ENEMIES[enemyId] ? ENEMIES[enemyId].batDuration as number : 2;
            }
        }

        if (enemy.invincible) {
            enemy.invincibleDuration -= k.dt() * timeScale;
            if (enemy.invincibleDuration <= 0) {
                enemy.invincible = false;
                enemy.invincibleTimer = enemy.invincibleCooldown;
                enemy.invincibleDuration = "invincibleDuration" in ENEMIES[enemyId] ? ENEMIES[enemyId].invincibleDuration as number : 2;
            }

            enemy.statuses.forEach(s => {
                if (enemy.has(s)) enemy.unuse(s);
            });
            enemy.opacity = enemy.invincible ? 0.5 : 1;
        }

        if (enemy.stunResistanceTimer > 0) {
            enemy.stunResistanceTimer -= k.dt() * timeScale;
        } else enemy.stunResistance = false;

        if (enemy.attacker && attackTimer > enemy.attacker!.attackCooldown) attackTimer = enemy.attacker!.attackCooldown;

        if (enemy.attacker && attackTimer > 0) attackTimer -= k.dt() * timeScale;

        enemy.z = enemy.pos.y + enemy.height * 0.5;

        if (
            enemy.armour <= 0 &&
            "breakShell" in ENEMIES[enemyId] &&
            !enemy.shellBroken
        ) {
            enemy.shellBroken = true;
            enemy.enterState("shellBreak");
        }

        if (
            enemy.armour > 0 &&
            "breakShell" in ENEMIES[enemyId] &&
            enemy.shellBroken
        ) {
            enemy.shellBroken = false;
            enemy.baseSpeed = ENEMIES[enemyId].speed;
            updateSpeed.call(enemy);
            enemy.play("move");
        }

        if (rotateOnShootTimer > 0) {
            rotateOnShootTimer -= k.dt() * timeScale;
        }

        // boss
        if (enemy.boss && enemy.boss.stopIndexes.length) {
            const stopIndex = enemy.boss.stopIndexes[enemy.boss.currentStopIndex];

            if (enemy.pathIndex >= stopIndex) {
                enemy.boss.reachedStopIndex = true;
                enemy.angle = 0;
                enemy.enterState("attack");
                return;
            }
        }

        const drops = (ENEMIES[enemyId] as EnemyConfig).presentDrops;

        const drop = drops?.[(enemy?.boss?.presentDropIndex) ?? 0];

        if (
            drop &&
            enemy.boss &&
            enemy.pathIndex === drop.segment &&
            enemy.segmentProgress >= drop.segmentProgress
        ) {
            const start = enemy.segmentStart;
            const end = enemy.path[enemy.pathIndex + 1];

            const pos = start.lerp(end, drop.segmentProgress);

            spawnPresent(k, pos, drop.enemies.map(e => ({ ...e, path: enemy.path, pathIndex: enemy.pathIndex })));

            enemy.boss.presentDropIndex++;
        }

        const next = enemy.path[enemy.pathIndex + 1];
        if (!next) {
            if (enemy.pathIndex >= enemy.path.length - 1) {
                k.destroy(enemy);
                store.set(gameStateAtom, prev => ({
                    ...prev,
                    health: prev.health - enemy.damage,
                    luck: prev.luck + (enemy.damage * 0.1),
                    lostLifeThisWave: true,
                    lostLifeThisLevel: true,
                    livesLostThisLevel: prev.livesLostThisLevel + enemy.damage
                }));

                if (store.get(gameStateAtom).health <= 0) {
                    store.set(gameStateAtom, prev => ({
                        ...prev,
                        gameOver: true
                    }));
                }
            }
            return;
        }

        dir = next.sub(enemy.pos).unit();
        enemy.pos = enemy.pos.add(dir.scale(enemy.speed * k.dt() * timeScale));

        if (rotateOnShootTimer <= 0) {
            enemy.angle = dirToRotation(dir);
        }

        const segmentLen = enemy.segmentStart.dist(next);
        const traveled = enemy.pos.dist(enemy.segmentStart);

        enemy.segmentProgress = segmentLen > 0
            ? traveled / segmentLen
            : 1;

        if (enemy.pos.dist(next) <= (enemy.speed * k.dt() * timeScale)) {
            enemy.pathIndex++;
            enemy.segmentStart = enemy.path[enemy.pathIndex];
            enemy.segmentProgress = 0;

            if (enemy.pathIndex >= enemy.path.length - 1) {
                store.get(gameStateAtom).challengeManager.handleEvent({
                    type: "LOSE_LIFE"
                });

                k.destroy(enemy);

                store.set(gameStateAtom, prev => ({
                    ...prev,
                    health: prev.health - enemy.damage,
                    luck: prev.luck + enemy.damage * 0.1,
                    lostLifeThisWave: true,
                    lostLifeThisLevel: true,
                    livesLostThisLevel: prev.livesLostThisLevel + enemy.damage
                }));

                if (store.get(gameStateAtom).health <= 0) {
                    store.set(gameStateAtom, prev => ({
                        ...prev,
                        gameOver: true
                    }));
                }

                return;
            }
        }

        // attacker
        if (enemy.attacker && !enemy.boss) {
            while (attackTimer <= 0) {
                const towers = (k.get("tower") as TowerGameObj[]).filter(
                    t => t.placed && t.name !== "Farm Tower" && enemy.pos.dist(t.pos.add((t.footprint.w * TILE_SIZE) / 2, (t.footprint.h * TILE_SIZE) / 2)) <= enemy.attacker!.attackRange * TILE_SIZE
                );
                if (!towers.length) break;

                const index = k.randi(towers.length);

                if (enemy.shootSound) playSfx(k, enemy.shootSound, 2, enemy.pos);

                if (enemy.attacker.rotateOnShoot) {
                    enemy.angle = enemy.pos.angle(towers[index].pos.add(TILE_SIZE * towers[index].footprint.w / 2)) + 90;
                    rotateOnShootTimer = 0.5;
                }

                const rotatedOffset = enemy.attacker.shootOffset ? rotateVector(
                    k,
                    k.vec2(enemy.attacker.shootOffset.x, enemy.attacker.shootOffset.y),
                    enemy.angle * Math.PI / 180
                ) : 0;

                if (enemy.hasAnim("attack")) enemy.play("attack");

                makeEnemyProjectile(k, {
                    id: enemy.attacker!.projectile as ProjectileId,
                    pos: enemy.pos.add(rotatedOffset),
                    target: towers[index],
                    hitChance: enemy.has("blind") ? 0.3 : 1,
                    summonAnim: (ENEMIES[enemyId] as { attacker?: { summonAnim?: string; } }).attacker?.summonAnim ?? undefined
                });

                attackTimer += enemy.attacker!.attackCooldown;

            }
        }

        const enemies = k.get("enemy") as EnemyGameObj[];

        enemies.forEach(e => {
            let bestBoost = 1;

            enemies.forEach(source => {
                if (!source.speedBooster) return;

                if (
                    e.pos.dist(source.pos) <=
                    source.speedBooster.range * TILE_SIZE &&
                    !e.speedBooster
                ) {
                    bestBoost = Math.max(bestBoost, source.speedBooster.amount);
                }
            });

            if (e.speedMultipliers.boost !== bestBoost) {
                e.speedMultipliers.boost = bestBoost;
                updateSpeed.call(e);
            }
        });

        // speed on ice
        const iceTiles = k.get("slime ice");

        let boost = 1;
        for (const ice of iceTiles) {
            if (enemy.pos.dist(ice.pos) <= TILE_SIZE / 2) {
                boost = 3;
                break;
            }
        }

        if (enemy.speedMultipliers.ice !== boost) {
            enemy.speedMultipliers.ice = boost;
            updateSpeed.call(enemy);
        }

        // speed in wind zone
        const winds = k.get("wind");

        let windMultiplier = 1;

        for (const wind of winds) {
            if (enemy.pos.x > wind.pos.x &&
                enemy.pos.x < wind.pos.x + wind.width &&
                enemy.pos.y > wind.pos.y &&
                enemy.pos.y < wind.pos.y + wind.height) {

                const isHorizontal = Math.abs(dir.x) > Math.abs(dir.y);

                if (isHorizontal) {
                    const movingRight = dir.x > 0;

                    if (wind.direction === "east") {
                        windMultiplier = movingRight ? 1.6 : 0.75;
                    } else if (wind.direction === "west") {
                        windMultiplier = !movingRight ? 1.6 : 0.75;
                    }
                } else {
                    windMultiplier = 1;
                }

                break;
            }
        }

        if (enemy.speedMultipliers.wind !== windMultiplier) {
            enemy.speedMultipliers.wind = windMultiplier;
            updateSpeed.call(enemy);
        }


        // healing enemies if healer
        if (!enemy.healer && !enemy.healTickRate) return;

        healTimer -= k.dt() * timeScale;

        while (healTimer <= 0) {
            const circleEffect = k.add([
                k.circle(2, { fill: false }),
                k.color(),
                k.outline(1, k.rgb(0, 255, 0)),
                k.anchor("center"),
                k.pos(enemy.pos),
                lifespan(k, 0.5),
                k.opacity(1),
                k.scale(1),
                {
                    update() {
                        circleEffect.radius += k.dt() * timeScale * 90;
                        circleEffect.opacity -= k.dt() * timeScale * 0.5;
                        circleEffect.pos = enemy.pos
                    }
                }
            ]);

            k.get("enemy").forEach(e => {
                if (!enemy.has("curse") && e.pos.dist(enemy.pos) <= enemy.healer!.range * TILE_SIZE) {
                    e.heal(enemy.healer!.amount);
                    const healEffect = k.add([
                        k.sprite("heal effect", { anim: "heal" }),
                        k.pos(e.pos),
                        k.anchor("center"),
                        k.z(999),
                        k.opacity(1),
                        {
                            update() {
                                healEffect.pos = e.pos;
                            }
                        }
                    ]);

                    healEffect.onAnimEnd(() => k.destroy(healEffect));
                }
            });

            healTimer += enemy.healTickRate!;
        }
    });

    enemy.onHeal(() => {
        if (enemy.has("poison")) {
            if (k.get("hero")[0]?.festeringToxins) {
                const remainingStacks = (enemy as GameObj).removeStack();
                if (remainingStacks < 1) enemy.unuse("poison");
            } else enemy.unuse("poison");
        }
    });

    if (enemy.speedBooster) {
        let t = 0;
        const boostRing = k.add([
            k.circle(enemy.speedBooster.range * TILE_SIZE, { fill: false }),
            k.color(),
            k.outline(1, k.rgb(177, 237, 255)),
            k.anchor("center"),
            k.pos(enemy.pos),
            k.opacity(1),
            k.scale(1),
            {
                update() {
                    const timeScale = store.get(gameStateAtom).timeScale;
                    t += k.dt() * timeScale;
                    boostRing.pos = enemy.pos;
                    boostRing.opacity = 1 + Math.sin(k.time() * 3) * 0.1;
                }
            }
        ]);

        enemy.onDeath(() => {
            k.destroy(boostRing);
        });

        enemy.onDestroy(() => {
            k.destroy(boostRing);
        })
    }

    enemy.onStateEnter("shellBreak", () => {
        enemy.play("shellBreak");
    });

    enemy.onDestroy(() => {
        if (castCircle) k.destroy(castCircle);
        if (occultistShield) k.destroy(occultistShield);
        for (const target of k.get("enemy") as EnemyGameObj[]) {
            target.blockSources.delete(enemy);
        }
    });

    enemy.onDeath(() => {

        if (enemy.isDying) return;

        if (enemy.boss) {
            bossKillProgress();

            void window.platform?.
                unlockAchievement("BOSS_KILLER")
                .then(success => {
                    if (!success) {
                        console.error("Failed to unlock Steam achievement");
                    }
                });

            const bossIds = ["satan", "evilSanta", "slimeKing", "beeQueen", "plagueMummy", "rockTitan"];

            window.platform?.setBossKill(enemyId).then(async success => {
                if (!success) {
                    console.error("Failed to set Steam boss kill");
                    return;
                }

                const bossStats = await Promise.all(
                    bossIds.map(bossId => window.platform!.getBossKill(bossId))
                );

                let bossesDefeated = 0;

                bossStats.forEach(stat => {
                    if (stat === 1) bossesDefeated++;
                })

                window.platform?.setStat("BOSSES_DEFEATED", bossesDefeated);
            });
        }

        if (enemy.spawnPoisonMist) {
            poisonDeathEffect(k, enemy.pos);
            k.get("tower").forEach(tower => {
                if (enemy.pos.dist(tower.pos.add(tower.footprint.w * TILE_SIZE / 2)) <= (TILE_SIZE * (1.5 + (tower.footprint.w - 1) / 2))) {
                    tower.disabledTimeLeft = Math.max(
                        tower.disabledTimeLeft ?? 0,
                        1
                    );

                    tower.enterState("disabled");
                }
            });
        }

        // reaper harvesting souls
        const reapers = k.get("grimreaper") as EnemyGameObj[];

        for (const reaper of reapers) {
            if (
                reaper !== enemy &&
                reaper.pos.dist(enemy.pos) <= (enemyId === "giantGrimReaper" ? 4 : 3) * TILE_SIZE
            ) {

                createDeathParticles(k, enemy.pos, reaper);

                waitScaled(k, 0.25, () => {
                    reaper.heal(enemyId === "giantGrimReaper" ? 80 : 20);
                    const healEffect = k.add([
                        k.sprite("heal effect", { anim: "heal" }),
                        k.pos(reaper.pos),
                        k.anchor("center"),
                        k.z(999),
                        k.opacity(1),
                        {
                            update() {
                                healEffect.pos = reaper.pos;
                            }
                        }
                    ]);

                    if (reaper.soulCount !== undefined) reaper.soulCount++;

                    healEffect.onAnimEnd(() => k.destroy(healEffect));
                });
            }
        }

        //totems
        for (const totem of enemy.totemEffects) {
            totem.affectedEnemies.delete(enemy);
        }

        enemy.totemEffects.clear();

        if ((ENEMIES[enemyId] as { onDeath: (k: KAPLAYCtx, enemy: EnemyGameObj) => void }).onDeath) {
            (ENEMIES[enemyId] as { onDeath: (k: KAPLAYCtx, enemy: EnemyGameObj) => void }).onDeath(k, enemy);
        }

        const deathSound = (ENEMIES[enemyId] as { deathSound: string }).deathSound;
        if (deathSound) playSfx(k, deathSound, enemy.boss || enemy.hasLargeSoul ? 1 : 0.5, enemy.pos);

        k.trigger("enemyDeath", "ghost", { pos: enemy.pos, enemy, soulClaimed: false });

        if (enemyId === "polarBearJockey" || enemyId === "giantPolarBearJockey") enemy.z = 0;

        const dizzyEffect = k.get(`dizzy ${enemy.id}`)[0];
        if (dizzyEffect) k.destroy(dizzyEffect);

        if (enemy.spawnOnDeath) {

            const mid = enemy.spawnOnDeath.amount / 2;

            for (let i = 0; i < enemy.spawnOnDeath.amount; i++) {
                const posOffset = (i - mid) * (enemy.spawnOnDeath.offset ?? 12);
                const posOffsetX = Math.abs(dir.x) > 0.5 ? posOffset : 0;
                const posOffsetY = Math.abs(dir.y) > 0.5 ? posOffset : 0;

                const spawnedEnemy = makeEnemy(k,
                    enemy.spawnOnDeath.id,
                    enemy.path,
                    enemy.pathIndex,
                    k.vec2(enemy.pos).add(posOffsetX, posOffsetY)
                );

                spawnedEnemy.invincible = true;
                spawnedEnemy.invincibleDuration = 0.05;
            }
        }

        if (enemy.spawnArmourOnDeath) {
            (k.get("enemy") as EnemyGameObj[]).forEach(e => {
                if (e.pos.dist(enemy.pos) <= enemy.spawnArmourOnDeath!.range * TILE_SIZE) {
                    e.armour = e.armour + enemy.spawnArmourOnDeath!.amount;
                    e.maxArmour = e.maxArmour + enemy.spawnArmourOnDeath!.amount;
                }
            });

            aoeBurst(k, enemy.pos, 2, "shield", 1.5);
        }

        if (enemy.spawnIce) {
            k.add([
                k.sprite("ice puddle"),
                k.anchor("center"),
                k.pos(enemy.pos),
                lifespan(k, 2),
                k.opacity(1),
                "slime ice"
            ]);
        }

        const hero = k.get("hero")[0];
        const goldBonusMod = hero?.goldRush && hero?.pos.dist(enemy.pos) <= hero.stats.range * TILE_SIZE + TOWER_RANGE_TOLERANCE ?
            hero.goldRushBoost : 1;
        enemy.isDying = true;
        store.set(gameStateAtom, prev => ({
            ...prev,
            gold: prev.gold + (enemy.goldDropped * goldBonusMod)
        }));
        if (!(ENEMIES[enemyId] as { noDestroyOnDieAnimation?: boolean; }).noDestroyOnDieAnimation) enemy.untag("enemy");
        enemy.unuse("area");
        enemy.play("die");
    });

    return enemy;
}

export function dirToRotation(dir: Vec2) {
    if (Math.abs(dir.x) > Math.abs(dir.y)) {
        // horizontal
        return dir.x > 0 ? -90 : 90;
    } else {
        // vertical
        return dir.y > 0 ? 0 : 180;
    }
}

export function updateSpeed(this: EnemyGameObj) {
    let multiplier = 1;

    for (const key in this.speedMultipliers) {
        multiplier *= (this.speedMultipliers as Record<string, number>)[key];
    }

    this.speed = this.baseSpeed * multiplier;
}

function spawnPresent(k: KAPLAYCtx, pos: Vec2, enemiesToSpawn: {
    id: presentSpawns;
    amount: number;
    path: Vec2[];
    pathIndex: number;
}[]) {
    const present = k.add([
        k.pos(pos),
        k.anchor("center"),
        k.sprite("present", { anim: "idle" })
    ]);

    present.onAnimEnd(anim => {
        if (anim === "open") k.destroy(present);
    });

    waitScaled(k, 5, () => {

        present.play("open");

        playSfx(k, "present tear", 1.5, present.pos);

        enemiesToSpawn.forEach(group => {
            const mid = group.amount / 2;

            for (let i = 0; i < group.amount; i++) {
                const posOffset = (i - mid) * 12;
                const spawnedEnemy = makeEnemy(k, group.id, group.path, group.pathIndex, present.pos.add(posOffset));
                spawnedEnemy.invincible = true;
                spawnedEnemy.invincibleDuration = 0.1;
            }
        });
    });
}

function getHPAndArmour(baseHp: number, wave: number) {
    let hp = baseHp;

    for (let i = 2; i <= wave; i++) {
        let growthRate = 0;

        if (i === 2) growthRate = 0.02;
        else if (i === 3) growthRate = 0.03;
        else if (i === 4) growthRate = 0.05;
        else if (i === 5) growthRate = 0.07;
        else if (i === 6) growthRate = 0.1;
        else if (i === 7) growthRate = 0.15;
        else if (i < 15) growthRate = 0.2;
        else if (i < 21) growthRate = 0.15;
        else if (i < 25) growthRate = 0.12;
        else growthRate = 0.1;

        hp *= 1 + growthRate;
    }

    return hp;
}

function getEnemySpeed(baseSpeed: number, wave: number) {
    let speed = baseSpeed;

    for (let i = 2; i <= wave; i++) {
        let growthRate = 0;

        if (i > 1 && i < 15) growthRate = 0.01;
        else growthRate = 0.005;

        speed *= 1 + growthRate;
    }

    return speed;
}

type SwarmLocust = {
    obj: GameObj;
    offset: Vec2;
};

function createSwarmVisuals(
    k: KAPLAYCtx,
    swarm: GameObj,
    count: number,
    bees?: boolean
): SwarmLocust[] {
    const LOCUST_POSITIONS = [
        { x: -14, y: -7 },
        { x: 0, y: -12 },
        { x: 14, y: -6 },

        { x: -18, y: 2 },
        { x: -3, y: 0 },
        { x: 11, y: 3 },

        { x: -11, y: 11 },
        { x: 3, y: 10 },
        { x: 17, y: 12 },
    ];

    const BEE_POSITIONS = [
        { x: -16, y: -12 },
        { x: -5, y: -15 },
        { x: 7, y: -14 },
        { x: 18, y: -8 },

        { x: -22, y: -2 },
        { x: -10, y: -3 },
        { x: 2, y: -5 },
        { x: 14, y: -1 },
        { x: 23, y: 4 },

        { x: -17, y: 7 },
        { x: -5, y: 8 },
        { x: 7, y: 6 },
        { x: 17, y: 10 },

        { x: -9, y: 16 },
        { x: 5, y: 15 },
    ];

    const locusts: SwarmLocust[] = [];

    for (let i = 0; i < count; i++) {
        const offset = k.vec2(
            (bees ? BEE_POSITIONS[i] : LOCUST_POSITIONS[i]).x,
            (bees ? BEE_POSITIONS[i] : LOCUST_POSITIONS[i]).y
        );

        const locust = k.add([
            k.sprite(swarm.swarmVisual.sprite, {
                anim: i % 2 === 0 ? "move" : "move2"
            }),
            k.rotate(),
            k.pos(swarm.pos.add(offset)),
            k.anchor("center"),
            k.z(0),
            {
                update() {
                    locust.angle = swarm.angle;
                    locust.z = swarm.z;
                }
            }
        ]);

        locust.animSpeed *= store.get(gameStateAtom).timeScale;

        locusts.push({
            obj: locust,
            offset
        });
    }

    return locusts;
}

function updateSwarmVisuals(
    swarm: GameObj,
    locusts: SwarmLocust[],
) {
    for (const locust of locusts) {
        if (!swarm.exists()) {
            locust.obj.destroy();
            continue;
        }

        if (locust.obj.exists()) {
            locust.obj.pos = swarm.pos.add(locust.offset);
        }
    }
}

function killSwarmLocust(
    k: KAPLAYCtx,
    locusts: SwarmLocust[],
    bees: boolean
) {

    const index = Math.floor(Math.random() * locusts.length);
    const [locust] = locusts.splice(index, 1);

    if (!locust) return;

    const deathPos = locust.obj.pos.clone();

    locust.obj.destroy();

    spawnDyingLocust(k, deathPos, locust.obj.angle, bees);
}

function spawnDyingLocust(k: KAPLAYCtx, pos: Vec2, angle: number, bees: boolean) {
    const locust = k.add([
        k.pos(pos),
        k.sprite(bees ? "bee" : "locust", {
            anim: "die"
        }),
        k.rotate(angle),
        k.anchor("center")
    ]);

    locust.onAnimEnd(anim => {
        if (anim === "die") k.destroy(locust);
    });
}

function updateTotemMembership(k: KAPLAYCtx, enemy: EnemyGameObj) {
    for (const totem of (k.get("totem") as TotemGameObj[])) {
        if (totem.isCaptured) continue;

        const inRange =
            enemy.pos.dist(totem.pos) <= totem.range * TILE_SIZE + TOWER_RANGE_TOLERANCE;

        const affected = totem.affectedEnemies.has(enemy);

        if (inRange && !affected && store.get(gameStateAtom).waveActive && enemy.state !== "hidden") {
            addTotemEffect(enemy, totem);
        } else if (
            (
                !inRange ||
                !store.get(gameStateAtom).waveActive ||
                enemy.state === "hidden"
            ) && affected) {
            removeTotemEffect(enemy, totem);
        }
    }
}

function createBloodParticles(
    k: KAPLAYCtx,
    target: EnemyGameObj,
    vampire: EnemyGameObj,
) {
    const targetPos = target.pos;

    const particleCount = 8;

    for (let i = 0; i < particleCount; i++) {
        const start = targetPos.add(
            k.rand(-12, 12),
            k.rand(-12, 12),
        );

        const size = k.rand(1, 3);

        const particle = k.add([
            k.rect(size, size),
            k.color(180, 20, 20),
            k.pos(start),
            k.z(100),
        ]);

        const speed = k.rand(120, 210);

        particle.onUpdate(() => {

            const distance = particle.pos.dist(vampire.pos);

            if (distance <= 4) {
                particle.destroy();
                return;
            }

            const direction = vampire.pos
                .sub(particle.pos)
                .unit();

            particle.pos = particle.pos.add(
                direction.scale(speed * k.dt() * store.get(gameStateAtom).timeScale)
            );
        });
    }
}

function createDeathParticles(
    k: KAPLAYCtx,
    from: Vec2,
    reaper: EnemyGameObj
) {
    const particleCount = 10;
    let particlesRemaining = particleCount;

    for (let i = 0; i < particleCount; i++) {
        const start = from.add(
            k.rand(-12, 12),
            k.rand(-12, 12),
        );

        const size = k.rand(1, 3);
        const speed = k.rand(80, 140);

        const particle = k.add([
            k.rect(size, size),
            k.color(50, 20, 60),
            k.pos(start),
            k.z(100),
        ]);

        particle.onUpdate(() => {

            const distance = particle.pos.dist(reaper.pos);

            if (distance <= 4) {
                particle.destroy();
                particlesRemaining--;

                // Trigger the effect when the final particle arrives
                if (particlesRemaining === 0) {
                    empowerReaper(k, reaper);
                }

                return;
            }

            const direction = reaper.pos
                .sub(particle.pos)
                .unit();

            particle.pos = particle.pos.add(
                direction.scale(speed * k.dt() * store.get(gameStateAtom).timeScale)
            );
        });


    }
}

function empowerReaper(k: KAPLAYCtx, reaper: EnemyGameObj) {
    if (reaper.reaperEmpowerUpdate) {
        reaper.reaperEmpowerElapsed = 0;
        return;
    }

    const originalScale = reaper.scale.clone();
    const originalAngle = reaper.angle;
    const duration = 0.3;

    reaper.reaperEmpowerElapsed = 0;

    reaper.reaperEmpowerUpdate = reaper.onUpdate(() => {
        if (!reaper.reaperEmpowerElapsed) reaper.reaperEmpowerElapsed = 0;
        reaper.reaperEmpowerElapsed += k.dt() * store.get(gameStateAtom).timeScale;

        const progress = Math.min(
            reaper.reaperEmpowerElapsed / duration,
            1
        );

        const strength = 8 * (1 - progress);

        reaper.angle = originalAngle + k.rand(-strength, strength);

        // Scale goes from 1.2 -> 1
        const scaleAmount = 1 + 0.2 * (1 - progress);
        reaper.scale = originalScale.scale(scaleAmount);

        if (progress >= 1) {
            reaper.scale = originalScale;
            reaper.angle = originalAngle;

            if (reaper.reaperEmpowerUpdate) {
                reaper.reaperEmpowerUpdate.cancel();
                reaper.reaperEmpowerUpdate = undefined;
            }
        }
    });
}

function poisonDeathEffect(k: KAPLAYCtx, pos: Vec2) {
    const particleCount = 8;

    for (let i = 0; i < particleCount; i++) {
        const angle = k.rand(0, Math.PI * 2);
        const distance = k.rand(4, 12);

        const particle = k.add([
            k.rect(k.rand(18, 36), k.rand(18, 36)),
            k.pos(
                pos.x + Math.cos(angle) * distance,
                pos.y + Math.sin(angle) * distance
            ),
            k.color(80, 180, 80),
            k.opacity(0.5),
            k.scale(1),
            k.anchor("center"),
            k.z(100),
        ]);

        const startScale = particle.scale.clone();

        let elapsed = 0;
        const duration = 0.5;

        particle.onUpdate(() => {
            elapsed += k.dt() * store.get(gameStateAtom).timeScale;

            const t = elapsed / duration;

            // Expand
            particle.scale = startScale.scale(1 + t * 2);

            // Fade out
            particle.opacity = 0.5 * (1 - t);

            // Slowly drift outward
            particle.move(
                Math.cos(angle) * 8 * k.dt(),
                Math.sin(angle) * 8 * k.dt()
            );

            if (elapsed >= duration) {
                k.destroy(particle);
            }
        });
    }
}

function makeSatanMist(k: KAPLAYCtx, enemy: EnemyGameObj) {
    const mist = k.add([
        k.pos(enemy.pos),
        k.z(999),
        {
            update() {
                mist.pos = enemy.pos;
            }
        },
        "satanMist"
    ]);

    k.loop(0.1, () => {
        if (!mist.exists()) return;

        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 30;

        const particle = k.add([
            k.rect(
                20 + Math.floor(Math.random() * 40),
                20 + Math.floor(Math.random() * 40)
            ),
            k.pos(
                enemy.pos.x + Math.cos(angle) * distance,
                enemy.pos.y + Math.sin(angle) * distance
            ),
            k.color(15, 10, 20),
            k.anchor("center"),
            k.opacity(0.5 + Math.random() * 0.3),
            k.z(998),
            {
                lifetime: 0,
                maxLifetime: 1 + Math.random() * 0.8,
                update() {
                    particle.lifetime += k.dt();

                    particle.pos.y -= 10 * k.dt();
                    particle.pos.x += Math.sin(particle.lifetime * 5) * 5 * k.dt();

                    particle.opacity = 0.7 *
                        (1 - particle.lifetime / particle.maxLifetime);

                    if (particle.lifetime >= particle.maxLifetime) {
                        k.destroy(particle);
                    }
                }
            }
        ]);
    });

    return mist;
}