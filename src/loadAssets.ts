import type { KAPLAYCtx } from "kaplay";
import { TIME_TOWER_BASE_ANIM_SPEED } from "./constants";

export default function loadAssets(k: KAPLAYCtx) {
    k.loadSprite("level1", "sprites/level1.png");
    k.loadSprite("level1-2", "sprites/level1-2.png");
    k.loadSprite("level2", "sprites/level2.png");
    k.loadSprite("level2-2", "sprites/level2-2.png");
    k.loadSprite("level3", "sprites/level3.png");
    k.loadSprite("level4", "sprites/level4.png");
    k.loadSprite("level4-2", "sprites/level4-2.png");
    k.loadSprite("level5", "sprites/level5.png");
    k.loadSprite("level5-2", "sprites/level5-2.png");
    k.loadSprite("level6", "sprites/level6.png");
    k.loadSprite("desert1", "sprites/desert1.png");
    k.loadSprite("desert1-2", "sprites/desert1-2.png");
    k.loadSprite("desert2", "sprites/desert2.png");
    k.loadSprite("desert2-2", "sprites/desert2-2.png");
    k.loadSprite("desert3", "sprites/desert3.png");
    k.loadSprite("hell1", "sprites/hell1.png");
    k.loadSprite("hell1-2", "sprites/hell1-2.png");
    k.loadSprite("hell2", "sprites/hell2.png");
    k.loadSprite("hell2-2", "sprites/hell2-2.png");
    k.loadSprite("hell3", "sprites/hell3.png");
    k.loadSprite("tree", "sprites/tree2.png");
    k.loadSprite("gold", "sprites/coin.png");
    k.loadSprite("heart", "sprites/heart.png");
    k.loadSprite("basic tower", "sprites/basic-tower.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 3, loop: false, speed: 20 }
        }
    });
    k.loadSprite("basic tower base", "sprites/basic-tower-base.png");
    k.loadSprite("fire tower", "sprites/fire-tower.png", {
        sliceX: 5,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 4, loop: false, speed: 20 }
        }
    });
    k.loadSprite("fire tower base", "sprites/fire-tower-base.png");
    k.loadSprite("slime tower base", "sprites/slime-tower-base.png");
    k.loadSprite("slime tower", "sprites/slime-tower.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 0, to: 3, loop: false, speed: 20 }
        }
    });
    k.loadSprite("ice tower base", "sprites/ice-tower-base.png");
    k.loadSprite("ice tower", "sprites/ice-tower.png", {
        sliceX: 6,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 5, loop: false, speed: 20 }
        }
    });
    k.loadSprite("lightning tower base", "sprites/lightning-tower-base.png");
    k.loadSprite("lightning tower", "sprites/lightning-tower.png", {
        sliceX: 8,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 7, loop: false, speed: 35 }
        }
    });
    k.loadSprite("volt dart tower base", "sprites/volt-dart-tower-base.png");
    k.loadSprite("volt dart tower", "sprites/volt-dart-tower.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 3, loop: false, speed: 10 }
        }
    });
    k.loadSprite("lux tower base", "sprites/lux-tower-base.png");
    k.loadSprite("lux tower", "sprites/lux-tower.png", {
        sliceX: 6,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 5, loop: false, speed: 30 }
        }
    });
    k.loadSprite("crow tower base", "sprites/crow-tower-base.png");
    k.loadSprite("crow tower", "sprites/crow-tower.png", {
        sliceX: 2,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 0, to: 1, loop: false }
        }
    });
    k.loadSprite("bomb tower base", "sprites/bomb-tower-base.png");
    k.loadSprite("bomb tower", "sprites/bomb-tower.png", {
        sliceX: 6,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 5, loop: false, speed: 20 }
        }
    });
    k.loadSprite("farm tower base", "sprites/farm-tower-base.png");
    k.loadSprite("farm tower", "sprites/farm-tower.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            idle: 0,
            planted: 1,
            grow1: 2,
            grow2: 3
        }
    });
    k.loadSprite("plant tower base", "sprites/plant-tower-base.png");
    k.loadSprite("chili tower", "sprites/chili-pepper.png", {
        sliceX: 8,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 7, loop: false }
        }
    });
    k.loadSprite("nightshade tower base", "sprites/nightshade-base.png");
    k.loadSprite("nightshade tower", "sprites/nightshade.png", {
        sliceX: 5,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 4, loop: false }
        }
    });
    k.loadSprite("starfruit tower", "sprites/starfruit.png", {
        sliceX: 7,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 6, loop: false }
        }
    });
    k.loadSprite("time tower base", "sprites/time-tower-base.png");
    k.loadSprite("time tower", "sprites/time-tower.png", {
        sliceX: 64,
        sliceY: 1,
        anims: {
            idle: { from: 0, to: 63, loop: true, speed: TIME_TOWER_BASE_ANIM_SPEED }
        }
    });
    k.loadSprite("toilet tower base", "sprites/toilet-tower-base.png");
    k.loadSprite("toilet tower", "sprites/toilet-tower.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 3, loop: false, speed: 10 }
        }
    });
    k.loadSprite("questionMark tower", "sprites/questionMark-tower.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 3, loop: false, speed: 20 }
        }
    });
    k.loadSprite("questionMark tower base", "sprites/questionMark-tower-base.png");
    k.loadSprite("hammer tower", "sprites/hammer.png", {
        sliceX: 1,
        sliceY: 1,
        anims: {
            idle: 0,
            move: 0,
            die: 0
        }
    });
    k.loadSprite("hammer handle", "sprites/hammer-handle.png");
    k.loadSprite("hammer head", "sprites/hammer-head.png");
    k.loadSprite("hammer tower base", "sprites/hammer-tower-base.png");
    k.loadSprite("icicle tower", "sprites/icicle-tower.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 3, loop: false, speed: 20 }
        }
    });
    k.loadSprite("icicle tower base", "sprites/icicle-tower-base.png");
    k.loadSprite("snowball tower base", "sprites/snowball-tower-base.png");
    k.loadSprite("snowball tower", "sprites/snowball-tower.png", {
        sliceX: 6,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 5, loop: false, speed: 20 }
        }
    });
    k.loadSprite("shadow ball tower base", "sprites/shadow-ball-tower-base.png");
    k.loadSprite("shadow ball tower", "sprites/shadow-ball-tower.png", {
        sliceX: 6,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 5, loop: false, speed: 20 }
        }
    });
    k.loadSprite("sludge bomb tower base", "sprites/sludge-bomb-tower-base.png");
    k.loadSprite("sludge bomb tower", "sprites/sludge-bomb-tower.png", {
        sliceX: 6,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 5, loop: false, speed: 20 }
        }
    });
    k.loadSprite("sniper tower base", "sprites/sniper-tower-base.png");
    k.loadSprite("sniper tower", "sprites/sniper-tower.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 3, loop: false, speed: 20 }
        }
    });
    k.loadSprite("laser cannon tower base", "sprites/laser-cannon-tower-base.png");
    k.loadSprite("laser cannon tower", "sprites/laser-cannon-tower.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 3, loop: false, speed: 20 }
        }
    });
    k.loadSprite("discharge tower base", "sprites/discharge-tower-base.png");
    k.loadSprite("discharge tower", "sprites/discharge-tower.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 3, loop: false, speed: 20 }
        }
    });
    k.loadSprite("beehive tower base", "sprites/beehive-tower-base.png");
    k.loadSprite("beehive tower", "sprites/beehive-tower.png", {
        sliceX: 1,
        sliceY: 1,
        anims: {
            idle: 0
        }
    });
    k.loadSprite("storm tower base", "sprites/storm-tower-base.png");
    k.loadSprite("storm tower", "sprites/storm-tower.png", {
        sliceX: 2,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 0, to: 1, loop: false }
        }
    });
    k.loadSprite("frost ballista tower base", "sprites/frost-ballista-tower-base.png");
    k.loadSprite("frost ballista tower", "sprites/frost-ballista-tower.png", {
        sliceX: 5,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 4, loop: false }
        }
    });
    k.loadSprite("skull tower base", "sprites/skull-tower-base.png");
    k.loadSprite("skull tower", "sprites/skull-tower.png", {
        sliceX: 2,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 0, to: 1, loop: false }
        }
    });
    k.loadSprite("time cannon tower base", "sprites/time-cannon-tower-base.png");
    k.loadSprite("time cannon tower", "sprites/time-cannon-tower.png", {
        sliceX: 64,
        sliceY: 1,
        anims: {
            idle: { from: 0, to: 63, loop: true, speed: TIME_TOWER_BASE_ANIM_SPEED }
        }
    });
    k.loadSprite("scythe tower", "sprites/scythe-tower.png", {
        sliceX: 1,
        sliceY: 1,
        anims: {
            idle: 0
        }
    });
    k.loadSprite("god tower base", "sprites/god-tower-base.png");
    k.loadSprite("god tower", "sprites/god-tower.png", {
        sliceX: 2,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 0, to: 1, loop: false }
        }
    });
    k.loadSprite("scythe handle", "sprites/scythe-handle.png");
    k.loadSprite("scythe head", "sprites/scythe-head.png");
    k.loadSprite("scythe tower base", "sprites/scythe-tower-base.png");
    k.loadSprite("mine tower base", "sprites/mine-tower-base.png");
    k.loadSprite("mine tower", "sprites/mine-tower.png", {
        sliceX: 3,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 0, to: 2, loop: false }
        }
    });
    k.loadSprite("blizzard tower base", "sprites/blizzard-tower-base.png");
    k.loadSprite("blizzard tower", "sprites/blizzard-tower.png", {
        sliceX: 2,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 1, loop: false, speed: 3 }
        }
    });
    k.loadSprite("flamethrower tower base", "sprites/flamethrower-tower-base.png");
    k.loadSprite("flamethrower tower", "sprites/flamethrower-tower.png", {
        sliceX: 1,
        sliceY: 1,
        anims: {
            idle: 0
        }
    });
    k.loadSprite("charge tower base", "sprites/charge-tower-base.png");
    k.loadSprite("charge tower", "sprites/charge-tower.png", {
        sliceX: 1,
        sliceY: 1,
        anims: {
            idle: 0
        }
    });
    k.loadSprite("lava tower base", "sprites/lava-tower-base.png");
    k.loadSprite("lava tower", "sprites/lava-tower.png", {
        sliceX: 5,
        sliceY: 1,
        anims: {
            idle: 0,
            pouring: {
                from: 1,
                to: 4,
                loop: true,
                speed: 7
            }
        }
    });
    k.loadSprite("chomper tower base", "sprites/chomper-tower-base.png");
    k.loadSprite("chomper tower", "sprites/chomper-tower.png", {
        sliceX: 6,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 5, loop: false, speed: 10 }
        }
    });
    k.loadSprite("battery tower base", "sprites/battery-tower-base.png");
    k.loadSprite("battery tower", "sprites/battery-tower.png", {
        sliceX: 1,
        sliceY: 1,
        anims: {
            idle: 0
        }
    });
    k.loadSprite("potion tower", "sprites/potion-tower.png", {
        sliceX: 7,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 6, loop: false, speed: 30 }
        }
    });
    k.loadSprite("orbit tower base", "sprites/orbit-tower-base.png");
    k.loadSprite("orbit tower", "sprites/orbit-tower.png", {
        sliceX: 1,
        sliceY: 1,
        anims: {
            idle: 0,
        }
    });
    k.loadSprite("parasite tower", "sprites/parasite-tower.png", {
        sliceX: 5,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 4, loop: false, speed: 70 }
        }
    });
    k.loadSprite("gatling gun tower", "sprites/gatling-gun-tower.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 3, loop: false, speed: 20 }
        }
    });
    k.loadSprite("gatling gun tower base", "sprites/gatling-gun-tower-base.png");
    k.loadSprite("phoenix tower", "sprites/phoenix-tower.png", {
        sliceX: 1,
        sliceY: 1,
        anims: {
            idle: 0,
        }
    });
    k.loadSprite("phoenix tower base", "sprites/phoenix-tower-base.png");
    k.loadSprite("ghost tower base", "sprites/ghost-tower-base.png");
    k.loadSprite("ghost tower", "sprites/ghost-tower.png", {
        sliceX: 2,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 0, to: 1, loop: false }
        }
    });
    k.loadSprite("solar lance tower", "sprites/solar-lance-tower.png", {
        sliceX: 4,
        sliceY: 4,
        anims: {
            idle: 0,
            overheating: { from: 4, to: 7, loop: true },
            heating: 8,
            overheated: { from: 12, to: 13, loop: true, speed: 5 }
        }
    });
    k.loadSprite("solar lance tower base", "sprites/solar-lance-tower-base.png");
    k.loadSprite("soul", "sprites/soul.png");
    k.loadSprite("ghost projectile", "sprites/ghost-projectile.png");
    k.loadSprite("fog", "sprites/fog5.png");
    k.loadSprite("basic projectile", "sprites/basic-projectile.png");
    k.loadSprite("slimeball", "sprites/slimeball.png");
    k.loadSprite("fireball", "sprites/fireball.png");
    k.loadSprite("giant fireball", "sprites/giant-fireball.png");
    k.loadSprite("sun", "sprites/sun.png");
    k.loadSprite("light orb", "sprites/light-orb.png");
    k.loadSprite("crow", "sprites/crow.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            fly: { from: 0, to: 3, loop: true, speed: 5 }
        }
    });
    k.loadSprite("arrow", "sprites/arrow.png");
    k.loadSprite("spit", "sprites/spit.png");
    k.loadSprite("knife", "sprites/knife.png");
    k.loadSprite("gatling bullet", "sprites/gatling-bullet.png");
    k.loadSprite("money bag", "sprites/money-bag.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            idle: 0,
            break: { from: 1, to: 3, loop: false, speed: 6 }
        }
    });
    k.loadSprite("phoenix", "sprites/phoenix.png", {
        sliceX: 6,
        sliceY: 1,
        anims: {
            idle: 0,
            fly: { from: 0, to: 5, loop: true, speed: 10 }
        }
    });
    k.loadSprite("witch poison", "sprites/witch-poison.png");
    k.loadSprite("musical note", "sprites/musical-note.png");
    k.loadSprite("poison knife", "sprites/poison-knife.png");
    k.loadSprite("flaming arrow", "sprites/flaming-arrow.png");
    k.loadSprite("bomb", "sprites/bomb.png", {
        sliceX: 7,
        sliceY: 1,
        anims: {
            idle: 0,
            explode: { from: 1, to: 6, loop: false, speed: 20 }
        }
    });
    k.loadSprite("frost arrow", "sprites/frost-arrow.png");
    k.loadSprite("shadow blob", "sprites/shadow-blob.png");
    k.loadSprite("star", "sprites/star-projectile.png");
    k.loadSprite("poop", "sprites/poop.png");
    k.loadSprite("icicle projectile", "sprites/icicle-projectile.png");
    k.loadSprite("electric dart", "sprites/electric-dart-projectile.png", {
        sliceX: 5,
        sliceY: 1,
        anims: {
            idle: 0,
            damage: { from: 1, to: 4, loop: false }
        }

    });
    k.loadSprite("parasite", "sprites/parasite.png", {
        sliceX: 3,
        sliceY: 1,
        anims: {
            idle: 0,
            damage: { from: 1, to: 2, loop: false, speed: 3 }
        }

    });
    k.loadSprite("parasite 2", "sprites/parasite-2.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            idle: 0,
            damage: { from: 1, to: 3, loop: false, speed: 8 }
        }

    });
    k.loadSprite("parasite 3", "sprites/parasite-3.png", {
        sliceX: 5,
        sliceY: 1,
        anims: {
            idle: 0,
            damage: { from: 1, to: 4, loop: false, speed: 8 }
        }

    });
    k.loadSprite("snowball", "sprites/snowball.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            explode: { from: 1, to: 3, loop: false, speed: 20 }
        }
    });
    k.loadSprite("sludge bomb", "sprites/sludge-bomb.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            explode: { from: 1, to: 3, loop: false, speed: 10 }
        }
    });
    k.loadSprite("shadow ball", "sprites/shadow-ball.png");
    k.loadSprite("bees", "sprites/bees.png");
    k.loadSprite("ghostly skull", "sprites/ghostly-skull.png");
    k.loadSprite("angel", "sprites/angel.png");
    k.loadSprite("mine", "sprites/mine.png", {
        sliceX: 7,
        sliceY: 1,
        anims: {
            explode: { from: 1, to: 6, loop: false, speed: 10 }
        }
    });
    k.loadSprite("potion", "sprites/potion.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            smash: { from: 1, to: 3, loop: false, speed: 10 }
        }
    });
    k.loadSprite("egg", "sprites/egg.png", {
        sliceX: 5,
        sliceY: 1,
        anims: {
            crack: { from: 0, to: 4, loop: false }
        }
    });
    k.loadSprite("present projectile", "sprites/present-projectile.png", {
        sliceX: 7,
        sliceY: 1,
        anims: {
            explode: { from: 0, to: 6, loop: false }
        }
    });
    k.loadSprite("boulder", "sprites/boulder.png", {
        sliceX: 6,
        sliceY: 1,
        anims: {
            explode: { from: 0, to: 5, loop: false }
        }
    });
    k.loadSprite("planet", "sprites/planet.png");
    k.loadSprite("archer base", "sprites/archer-base2.png");
    k.loadSprite("archer", "sprites/archer2.png", {
        sliceX: 5,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 4, loop: false, speed: 20 }
        }
    });
    k.loadSprite("archer celebrating", "sprites/archer-celebrating.png", {
        sliceX: 30,
        sliceY: 1,
        anims: {
            celebrate: { from: 0, to: 29, loop: false }
        }
    });
    k.loadSprite("wizard base", "sprites/wizard-base.png");
    k.loadSprite("wizard", "sprites/wizard.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 3, loop: false, speed: 10 }
        }
    });
    k.loadSprite("wizard celebrating", "sprites/wizard-celebrating.png", {
        sliceX: 19,
        sliceY: 1,
        anims: {
            celebrate: { from: 0, to: 18, loop: false, speed: 13 }
        }
    });
    k.loadSprite("knight", "sprites/knight.png", {
        sliceX: 6,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 0, to: 5, loop: false, speed: 20 }
        }
    });
    k.loadSprite("knight celebrating", "sprites/knight-celebrating.png", {
        sliceX: 14,
        sliceY: 1,
        anims: {
            celebrate: { from: 0, to: 13, loop: false, speed: 8 }
        }
    });
    k.loadSprite("knight base", "sprites/knight-base.png");
    k.loadSprite("assassin", "sprites/assassin.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 3, loop: false, speed: 20 }
        }
    });
    k.loadSprite("assassin base", "sprites/assassin-base.png");
    k.loadSprite("assassin celebrating", "sprites/assassin-celebrating.png", {
        sliceX: 15,
        sliceY: 1,
        anims: {
            celebrate: { from: 0, to: 14, loop: false, speed: 7 }
        }
    });
    k.loadSprite("merchant base", "sprites/merchant-base.png");
    k.loadSprite("merchant", "sprites/merchant.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 3, loop: false, speed: 20 }
        }
    });
    k.loadSprite("merchant celebrating", "sprites/merchant-celebrating.png", {
        sliceX: 10,
        sliceY: 1,
        anims: {
            celebrate: { from: 0, to: 9, loop: false, speed: 7 }
        }
    });
    k.loadSprite("witch base", "sprites/witch-base.png");
    k.loadSprite("witch", "sprites/witch.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 3, loop: false, speed: 20 }
        }
    });
    k.loadSprite("witch celebrating", "sprites/witch-celebrating.png", {
        sliceX: 25,
        sliceY: 1,
        anims: {
            celebrate: { from: 0, to: 24, loop: false }
        }
    });
    k.loadSprite("songstress base", "sprites/songstress-base.png");
    k.loadSprite("songstress celebrating", "sprites/songstress-celebrating.png", {
        sliceX: 17,
        sliceY: 1,
        anims: {
            celebrate: { from: 0, to: 16, loop: false, speed: 9 }
        }
    });
    k.loadSprite("necromancer base", "sprites/necromancer-base.png");
    k.loadSprite("necromancer", "sprites/necromancer.png", {
        sliceX: 5,
        sliceY: 1,
        anims: {
            idle: 0,
            shoot: { from: 1, to: 4, loop: false, speed: 10 }
        }
    });
    k.loadSprite("necromancer celebrating", "sprites/necromancer-celebrating.png", {
        sliceX: 14,
        sliceY: 1,
        anims: {
            celebrate: { from: 0, to: 13, loop: false, speed: 8 }
        }
    });
    k.loadSprite("slime", "sprites/slime.png", {
        sliceX: 7,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 5, loop: true },
            die: { from: 7, to: 12, loop: false }
        }
    });
    k.loadSprite("skeleton", "sprites/skeleton.png", {
        sliceX: 5,
        sliceY: 3,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 5, to: 9, loop: false },
            attack: { from: 10, to: 13, loop: false }
        }
    });
    k.loadSprite("armoured skeleton", "sprites/armoured-skeleton.png", {
        sliceX: 5,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 5, to: 9, loop: false }
        }
    });
    k.loadSprite("fairy", "sprites/fairy.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 4, to: 7, loop: false, speed: 7 }
        }
    });
    k.loadSprite("orc", "sprites/orc.png", {
        sliceX: 5,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 5, to: 9, loop: false, speed: 7 }
        }
    });
    k.loadSprite("armoured orc", "sprites/armoured-orc.png", {
        sliceX: 5,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 5, to: 9, loop: false, speed: 7 }
        }
    });
    k.loadSprite("giant slime", "sprites/giant-slime.png", {
        sliceX: 7,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 5, loop: true },
            die: { from: 7, to: 10, loop: false }
        }
    });

    k.loadSprite("giant skeleton", "sprites/giant-skeleton.png", {
        sliceX: 7,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 8, to: 13, loop: false }
        }
    });

    k.loadSprite("giant orc", "sprites/giant-orc.png", {
        sliceX: 7,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 8, to: 11, loop: false }
        }
    });

    k.loadSprite("bee", "sprites/bee.png", {
        sliceX: 6,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 10 },
            "move2": { from: 3, to: 0, loop: true, speed: 7 },
            die: { from: 6, to: 11, loop: false }
        }
    });

    k.loadSprite("giant bee", "sprites/giant-bee.png", {
        sliceX: 5,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 10 },
            die: { from: 5, to: 9, loop: false }
        }
    });

    k.loadSprite("ghost", "sprites/ghost.png", {
        sliceX: 8,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 7, loop: true, speed: 10 },
            attack: { from: 0, to: 0, loop: false, speed: 100 },
            die: { from: 8, to: 14, loop: false }
        }
    });

    k.loadSprite("red fairy", "sprites/red-fairy.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 4, to: 7, loop: false, speed: 7 }
        }
    });

    k.loadSprite("spider", "sprites/spider.png", {
        sliceX: 5,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 6 },
            die: { from: 5, to: 9, loop: false, speed: 7 }
        }
    });

    k.loadSprite("spiderling", "sprites/spiderling.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 15 },
            die: { from: 4, to: 7, loop: false, speed: 7 }
        }
    });

    k.loadSprite("wolf", "sprites/wolf.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 7 },
            die: { from: 4, to: 7, loop: false, speed: 7 }
        }
    });

    k.loadSprite("armoured slime", "sprites/armoured-slime.png", {
        sliceX: 7,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 5, loop: true },
            die: { from: 7, to: 12, loop: false }
        }
    });

    k.loadSprite("zombie", "sprites/zombie.png", {
        sliceX: 5,
        sliceY: 3,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 5, to: 8, loop: false },
            attack: { from: 10, to: 14, loop: false }
        }
    });

    k.loadSprite("giant armoured skeleton", "sprites/giant-armoured-skeleton.png", {
        sliceX: 7,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 8, to: 13, loop: false }
        }
    });

    k.loadSprite("giant armoured orc", "sprites/giant-armoured-orc.png", {
        sliceX: 7,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 8, to: 11, loop: false }
        }
    });

    k.loadSprite("giant ghost", "sprites/giant-ghost.png", {
        sliceX: 8,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 7, loop: true, speed: 10 },
            attack: { from: 0, to: 0, loop: false, speed: 100 },
            die: { from: 8, to: 14, loop: false }
        }
    });

    k.loadSprite("giant spider", "sprites/giant-spider.png", {
        sliceX: 5,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 5 },
            die: { from: 5, to: 9, loop: false, speed: 7 }
        }
    });

    k.loadSprite("giant armoured slime", "sprites/giant-armoured-slime.png", {
        sliceX: 7,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 5, loop: true },
            die: { from: 7, to: 10, loop: false }
        }
    });

    k.loadSprite("giant wolf", "sprites/giant-wolf.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 7 },
            die: { from: 4, to: 7, loop: false, speed: 7 }
        }
    });

    k.loadSprite("slime king", "sprites/slime-king.png", {
        sliceX: 7,
        sliceY: 2,
        anims: {
            idle: { from: 0, to: 5, loop: true },
            move: { from: 0, to: 5, loop: true },
            die: { from: 7, to: 10, loop: false }
        }
    });

    k.loadSprite("bee queen", "sprites/bee-queen.png", {
        sliceX: 5,
        sliceY: 2,
        anims: {
            idle: { from: 0, to: 3, loop: true, speed: 10 },
            move: { from: 0, to: 3, loop: true, speed: 10 },
            die: { from: 5, to: 9, loop: false }
        }
    });

    k.loadSprite("ice slime", "sprites/ice-slime.png", {
        sliceX: 7,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 5, loop: true },
            die: { from: 7, to: 12, loop: false }
        }
    });

    k.loadSprite("penguin", "sprites/penguin.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true },
            die: { from: 4, to: 7, loop: false }
        }
    });

    k.loadSprite("snowman", "sprites/snowman.png", {
        sliceX: 3,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 2, loop: true, speed: 5 },
            die: { from: 3, to: 5, loop: false }
        }
    });

    k.loadSprite("snowman head", "sprites/snowman-head.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true },
            die: { from: 4, to: 7, loop: false }
        }
    });

    k.loadSprite("polar bear", "sprites/polar-bear.png", {
        sliceX: 3,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 2, loop: true },
            die: { from: 3, to: 5, loop: false }
        }
    });

    k.loadSprite("giant ice slime", "sprites/giant-ice-slime.png", {
        sliceX: 7,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 5, loop: true },
            die: { from: 7, to: 10, loop: false }
        }
    });

    k.loadSprite("giant polar bear", "sprites/giant-polar-bear.png", {
        sliceX: 3,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 2, loop: true },
            die: { from: 3, to: 5, loop: false }
        }
    });

    k.loadSprite("giant fairy", "sprites/giant-fairy.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 4, to: 7, loop: false, speed: 7 }
        }
    });

    k.loadSprite("giant penguin", "sprites/giant-penguin.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true },
            die: { from: 4, to: 7, loop: false }
        }
    });

    k.loadSprite("giant snowman", "sprites/giant-snowman.png", {
        sliceX: 3,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 2, loop: true, speed: 5 },
            die: { from: 3, to: 5, loop: false }
        }
    });

    k.loadSprite("giant snowman head", "sprites/giant-snowman-head.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true },
            die: { from: 4, to: 7, loop: false }
        }
    });

    k.loadSprite("giant red fairy", "sprites/giant-red-fairy.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 4, to: 7, loop: false, speed: 7 }
        }
    });

    k.loadSprite("evil santa", "sprites/evil-santa.png", {
        sliceX: 10,
        sliceY: 5,
        anims: {
            idle: { from: 20, to: 21, loop: true, speed: 5 },
            move: { from: 0, to: 3, loop: true, speed: 5 },
            die: { from: 10, to: 16, loop: false, speed: 5 },
            escape: { from: 30, to: 39, loop: false, speed: 10 },
            attack: { from: 41, to: 41, loop: false, speed: 5 }
        }
    });

    k.loadSprite("chimney", "sprites/chimney.png");

    k.loadSprite("polar bear jockey", "sprites/polar-bear-jockey.png", {
        sliceX: 3,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 2, loop: true },
            die: { from: 3, to: 5, loop: false }
        }
    });

    k.loadSprite("giant polar bear jockey", "sprites/giant-polar-bear-jockey.png", {
        sliceX: 3,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 2, loop: true },
            die: { from: 3, to: 5, loop: false }
        }
    });

    k.loadSprite("cactus", "sprites/cactus3.png", {
        sliceX: 9,
        sliceY: 2,
        anims: {
            idle: { from: 0, to: 1, speed: 3 },
            attack: { from: 1, to: 8, loop: false, speed: 10 },
            die: { from: 9, to: 12, loop: false, speed: 10 }
        }
    });

    k.loadSprite("cactus-needle", "sprites/cactus-needle.png");

    k.loadSprite("mummy", "sprites/mummy.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 4, to: 6, loop: false, speed: 3 }
        }
    });

    k.loadSprite("locust", "sprites/locust.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 1, loop: true, speed: 7 },
            "move2": { from: 1, to: 0, loop: true, speed: 7 },
            die: { from: 4, to: 7, loop: false, speed: 8 }
        }
    });

    k.loadSprite("tortoise", "sprites/tortoise.png", {
        sliceX: 5,
        sliceY: 4,
        anims: {
            idle: 0,
            idleShellBroken: 10,
            move: { from: 0, to: 4, loop: true, speed: 4 },
            shellBreak: { from: 5, to: 8, loop: false },
            run: { from: 10, to: 13, loop: true },
            die: { from: 15, to: 19, loop: false, speed: 5 }
        }
    });

    k.loadSprite("scorpian", "sprites/scorpian.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 7 },
            die: { from: 4, to: 7, loop: false, speed: 7 }
        }
    });

    k.loadSprite("lizard", "sprites/lizard.png", {
        sliceX: 6,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 7 },
            die: { from: 6, to: 11, loop: false, speed: 9 }
        }
    });

    k.loadSprite("camel", "sprites/camel.png", {
        sliceX: 6,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 5, loop: true, speed: 10 },
            die: { from: 6, to: 9, loop: false, speed: 9 }
        }
    });

    k.loadSprite("rock golem", "sprites/rock-golem.png", {
        sliceX: 5,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 5 },
            die: { from: 5, to: 9, loop: false, speed: 12 }
        }
    });

    k.loadSprite("rock golem body", "sprites/rock-golem-body.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 8 },
            die: { from: 4, to: 7, loop: false, speed: 9 }
        }
    });

    k.loadSprite("rock golem bottom", "sprites/rock-golem-bottom.png", {
        sliceX: 7,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 12 },
            die: { from: 7, to: 13, loop: false, speed: 9 }
        }
    });

    k.loadSprite("giant scorpian", "sprites/giant-scorpian.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 7 },
            die: { from: 4, to: 7, loop: false, speed: 7 }
        }
    });

    k.loadSprite("special giant scorpian", "sprites/special-giant-scorpian.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 7 },
            die: { from: 4, to: 7, loop: false, speed: 7 }
        }
    });

    k.loadSprite("giant camel", "sprites/giant-camel.png", {
        sliceX: 6,
        sliceY: 3,
        anims: {
            idle: 0,
            move: { from: 0, to: 5, loop: true, speed: 10 },
            die: { from: 6, to: 7, loop: false, speed: 5 },
            dieForReal: { from: 12, to: 15, loop: false, speed: 9 }
        }
    });

    k.loadSprite("giant lizard", "sprites/giant-lizard.png", {
        sliceX: 6,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 7 },
            die: { from: 6, to: 11, loop: false, speed: 9 }
        }
    });

    k.loadSprite("giant mummy", "sprites/giant-mummy.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 4, to: 6, loop: false, speed: 3 }
        }
    });

    k.loadSprite("locust swarm", "sprites/locust-swarm.png", {
        sliceX: 5,
        sliceY: 2,
        anims: {
            idle: 0,
            appear: { from: 0, to: 4, loop: false, speed: 6 },
            animate: { from: 5, to: 6, loop: true, speed: 4 },
            move: { from: 5, to: 6, loop: true, speed: 4 }
        }
    });

    k.loadSprite("giant rock golem", "sprites/giant-rock-golem2.png", {
        sliceX: 6,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 3 },
            die: { from: 6, to: 11, loop: false, speed: 12 }
        }
    });

    k.loadSprite("giant rock golem body", "sprites/giant-rock-golem-body.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 8 },
            die: { from: 4, to: 7, loop: false, speed: 9 }
        }
    });

    k.loadSprite("giant rock golem bottom", "sprites/giant-rock-golem-bottom.png", {
        sliceX: 6,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 12 },
            die: { from: 6, to: 11, loop: false, speed: 9 }
        }
    });

    k.loadSprite("giant tortoise", "sprites/giant-tortoise.png", {
        sliceX: 5,
        sliceY: 4,
        anims: {
            idle: 0,
            idleShellBroken: 10,
            move: { from: 0, to: 4, loop: true, speed: 4 },
            shellBreak: { from: 5, to: 8, loop: false },
            run: { from: 10, to: 13, loop: true },
            die: { from: 15, to: 19, loop: false, speed: 5 }
        }
    });

    k.loadSprite("rock titan", "sprites/rock-titan.png", {
        sliceX: 7,
        sliceY: 4,
        anims: {
            createShield: { from: 22, to: 22, loop: false, speed: 2 },
            attack: { from: 22, to: 22, loop: false, speed: 3 },
            idle: { from: 14, to: 15, loop: true, speed: 3 },
            move: { from: 0, to: 3, loop: true, speed: 3 },
            die: { from: 7, to: 13, loop: false, speed: 12 }
        }
    });

    k.loadSprite("headless rock titan", "sprites/headless-rock-titan.png", {
        sliceX: 13,
        sliceY: 4,
        anims: {
            createShield: { from: 39, to: 39, loop: false, speed: 2 },
            attack: { from: 39, to: 39, loop: false, speed: 3 },
            idle: { from: 26, to: 27, loop: true, speed: 3 },
            move: { from: 0, to: 3, loop: true, speed: 3 },
            die: { from: 13, to: 25, loop: false, speed: 12 }
        }
    });

    k.loadSprite("torsoless rock titan", "sprites/torsoless-rock-titan.png", {
        sliceX: 5,
        sliceY: 4,
        anims: {
            createShield: { from: 15, to: 15, loop: false, speed: 2 },
            attack: { from: 15, to: 15, loop: false, speed: 3 },
            idle: { from: 10, to: 11, speed: 3, loop: true },
            move: { from: 0, to: 3, loop: true, speed: 3 },
            die: { from: 5, to: 9, loop: false, speed: 7 }
        }
    });

    k.loadSprite("armless rock titan", "sprites/armless-rock-titan.png", {
        sliceX: 8,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 6 },
            die: { from: 8, to: 15, loop: false, speed: 5 }
        }
    });

    k.loadSprite("legless rock titan", "sprites/legless-rock-titan.png", {
        sliceX: 8,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 7, loop: true, speed: 12 },
            die: { from: 8, to: 13, loop: false, speed: 12 }
        }
    });

    k.loadSprite("plague mummy", "sprites/plague-mummy.png", {
        sliceX: 7,
        sliceY: 4,
        anims: {
            createShield: { from: 7, to: 13, loop: false, speed: 5 },
            attack: { from: 7, to: 13, loop: false, speed: 6 },
            idle: { from: 14, to: 15, loop: true, speed: 3 },
            move: { from: 0, to: 3, loop: true, speed: 3 },
            die: { from: 21, to: 25, loop: false, speed: 3 }
        }
    });

    k.loadSprite("locust middle finger", "sprites/locust-middle-finger.png", {
        sliceX: 9,
        sliceY: 2,
        anims: {
            appear: { from: 0, to: 8, loop: false, speed: 4 },
            idle: 0,
            animate: { from: 9, to: 10, loop: true, speed: 5 }
        }
    });
    k.loadSprite("fire slime", "sprites/fire-slime.png", {
        sliceX: 7,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 5, loop: true },
            die: { from: 7, to: 12, loop: false }
        }
    });

    k.loadSprite("giant fire slime", "sprites/giant-fire-slime.png", {
        sliceX: 7,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 5, loop: true },
            die: { from: 7, to: 12, loop: false }
        }
    });

    k.loadSprite("zombie fairy", "sprites/zombie-fairy.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 4, to: 7, loop: false, speed: 7 }
        }
    });

    k.loadSprite("red zombie fairy", "sprites/red-zombie-fairy.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 4, to: 7, loop: false, speed: 7 }
        }
    });

    k.loadSprite("giant zombie fairy", "sprites/giant-zombie-fairy.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 4, to: 7, loop: false, speed: 7 }
        }
    });

    k.loadSprite("giant red zombie fairy", "sprites/giant-red-zombie-fairy.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 4, to: 7, loop: false, speed: 7 }
        }
    });

    k.loadSprite("hell wolf", "sprites/hell-wolf.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 7 },
            die: { from: 4, to: 7, loop: false, speed: 7 }
        }
    });

    k.loadSprite("giant hell wolf", "sprites/giant-hell-wolf.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 7 },
            die: { from: 4, to: 7, loop: false, speed: 7 }
        }
    });

    k.loadSprite("vampire", "sprites/vampire.png", {
        sliceX: 5,
        sliceY: 3,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 7 },
            fly: { from: 5, to: 6, loop: true, speed: 7 },
            die: { from: 10, to: 14, loop: false, speed: 8 }
        }
    });

    k.loadSprite("giant vampire", "sprites/giant-vampire.png", {
        sliceX: 5,
        sliceY: 3,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 7 },
            fly: { from: 5, to: 6, loop: true, speed: 7 },
            die: { from: 10, to: 14, loop: false, speed: 8 }
        }
    });

    k.loadSprite("demon", "sprites/demon.png", {
        sliceX: 5,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 5, to: 9, loop: false, speed: 7 }
        }
    });

    k.loadSprite("giant demon", "sprites/giant-demon.png", {
        sliceX: 7,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 8, to: 11, loop: false, speed: 6 }
        }
    });

    k.loadSprite("armoured demon", "sprites/armoured-demon.png", {
        sliceX: 5,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 5, to: 9, loop: false, speed: 7 }
        }
    });

    k.loadSprite("giant armoured demon", "sprites/giant-armoured-demon.png", {
        sliceX: 7,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 8, to: 11, loop: false, speed: 6 }
        }
    });

    k.loadSprite("grim reaper", "sprites/grim-reaper.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 4, to: 7, loop: false, speed: 7 }
        }
    });

    k.loadSprite("giant grim reaper", "sprites/giant-grim-reaper.png", {
        sliceX: 4,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 4, to: 7, loop: false, speed: 7 }
        }
    });

    k.loadSprite("masochist", "sprites/masochist.png", {
        sliceX: 5,
        sliceY: 4,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 15, to: 19, loop: false, speed: 7 }
        }
    });

    k.loadSprite("giant masochist", "sprites/giant-masochist.png", {
        sliceX: 5,
        sliceY: 4,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 15, to: 19, loop: false, speed: 7 }
        }
    });

    k.loadSprite("masochist happy", "sprites/masochist.png", {
        sliceX: 5,
        sliceY: 4,
        anims: {
            idle: 0,
            move: { from: 5, to: 8, loop: true, speed: 5 },
            die: { from: 15, to: 19, loop: false, speed: 7 }
        }
    });

    k.loadSprite("giant masochist happy", "sprites/giant-masochist.png", {
        sliceX: 5,
        sliceY: 4,
        anims: {
            idle: 0,
            move: { from: 5, to: 8, loop: true, speed: 5 },
            die: { from: 15, to: 19, loop: false, speed: 7 }
        }
    });

    k.loadSprite("masochist delighted", "sprites/masochist.png", {
        sliceX: 5,
        sliceY: 4,
        anims: {
            idle: 0,
            move: { from: 10, to: 13, loop: true, speed: 6 },
            die: { from: 15, to: 19, loop: false, speed: 7 }
        }
    });

    k.loadSprite("giant masochist delighted", "sprites/giant-masochist.png", {
        sliceX: 5,
        sliceY: 4,
        anims: {
            idle: 0,
            move: { from: 10, to: 13, loop: true, speed: 6 },
            die: { from: 15, to: 19, loop: false, speed: 7 }
        }
    });

    k.loadSprite("imp", "sprites/imp.png", {
        sliceX: 5,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 5, to: 9, loop: false, speed: 7 }
        }
    });

    k.loadSprite("giant imp", "sprites/giant-imp.png", {
        sliceX: 5,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            die: { from: 5, to: 9, loop: false, speed: 7 }
        }
    });

    k.loadSprite("occultist", "sprites/occultist.png", {
        sliceX: 4,
        sliceY: 3,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            cast: { from: 4, to: 6, loop: false, speed: 7 },
            die: { from: 8, to: 11, loop: false, speed: 7 }
        }
    });

    k.loadSprite("giant occultist", "sprites/giant-occultist.png", {
        sliceX: 4,
        sliceY: 3,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 4 },
            cast: { from: 4, to: 6, loop: false, speed: 7 },
            die: { from: 8, to: 11, loop: false, speed: 7 }
        }
    });

    k.loadSprite("satan", "sprites/satan.png", {
        sliceX: 7,
        sliceY: 5,
        anims: {
            idle: { from: 14, to: 15, loop: true, speed: 5 },
            move: { from: 0, to: 3, loop: true, speed: 5 },
            die: { from: 21, to: 27, loop: false, speed: 5 },
            escape: { from: 7, to: 8, loop: false, speed: 3 },
            attack: { from: 8, to: 8, loop: false, speed: 3 },
            roar: { from: 28, to: 31, loop: false, speed: 3 }
        }
    });

    k.loadSprite("poison", "sprites/poison-icon.png");
    k.loadSprite("burn", "sprites/burn-icon.png");
    k.loadSprite("chill", "sprites/chill-icon.png");
    k.loadSprite("charge", "sprites/charge-icon.png");
    k.loadSprite("curse", "sprites/curse-icon.png");
    k.loadSprite("dark harvest mark", "sprites/super-curse-icon.png");
    k.loadSprite("blind", "sprites/blind-icon.png");
    k.loadSprite("frost particle", "sprites/frost-particle.png");
    k.loadSprite("flame particle", "sprites/flame-particle.png");
    k.loadSprite("ice blast", "sprites/ice-blast.png");
    k.loadSprite("electric particle", "sprites/electric-particle-2.png");
    k.loadSprite("smash effect", "sprites/hammer-smash-effect.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            smash: { from: 0, to: 3, loop: false }
        }
    });
    k.loadSprite("slash effect", "sprites/slash-effect.png");
    k.loadSprite("sniper laser", "sprites/sniper-laser.png");
    k.loadSprite("solar lance", "sprites/solar-lance.png");
    k.loadSprite("thunder effect", "sprites/thunder-effect3.png", {
        sliceX: 13,
        sliceY: 1,
        anims: {
            thunder: { from: 0, to: 12, loop: false, speed: 25 }
        }
    });
    k.loadSprite("heal effect", "sprites/heal-effect.png", {
        sliceX: 7,
        sliceY: 1,
        anims: {
            heal: { from: 0, to: 6, loop: false, speed: 20 }
        }
    });
    k.loadSprite("entrance arrow", "sprites/green-arrow.png");
    k.loadSprite("exit arrow", "sprites/red-arrow.png");
    k.loadSprite("treasure chest", "sprites/treasure-chest.png");
    k.loadSprite("blurred circle", "sprites/blurred-circle.png");
    k.loadSprite("boss icon", "sprites/boss-icon.png");
    k.loadSprite("corrupted tile", "sprites/corrupted-tile.png");
    k.loadSprite("snow", "sprites/snow.png");
    k.loadSprite("lava tile", "sprites/lava3.png");
    k.loadSprite("stinger", "sprites/bee-stinger.png");
    k.loadSprite("bee projectile", "sprites/bee-projectile.png");
    k.loadShader(
        "glow",
        null,
        `
    
            uniform float u_flash;
            uniform float u_opacity;
            uniform float u_r;
            uniform float u_g;
            uniform float u_b;
    
            vec4 frag(vec2 pos, vec2 uv, vec4 color, sampler2D tex) {
                vec4 texColor = texture2D(tex, uv);
                // blend texture with white based on flash, then apply opacity
                vec4 blended = mix(texColor, vec4(u_r, u_g, u_b, texColor.a), u_flash);
                blended.a *= u_opacity;
                return blended;
            }
        
    `
    );
    k.loadSprite("buff damage", "sprites/damage-icon.png");
    k.loadSprite("buff fire rate", "sprites/firerate-icon.png");
    k.loadSprite("buff crit", "sprites/critchance-icon.png");
    k.loadSprite("buff crit damage", "sprites/critdamage-icon.png");
    k.loadSprite("chomper", "sprites/chomper.png", {
        sliceX: 5,
        sliceY: 2,
        anims: {
            idle: 0,
            move: { from: 0, to: 3, loop: true, speed: 10 },
            die: { from: 5, to: 9, loop: false },
            attack: { from: 0, to: 0, loop: false, speed: 100 }
        }
    });
    k.loadSprite("poison puddle", "sprites/poison-puddle.png");
    k.loadSprite("water puddle", "sprites/water-puddle.png");
    k.loadSprite("water bottle", "sprites/water-bottle-icon.png");
    k.loadSprite("shield", "sprites/shield.png");
    k.loadSprite("occultist shield", "sprites/occultist-shield.png", {
        sliceX: 4,
        sliceY: 1,
        anims: {
            shield: 1
        }
    });
    k.loadSprite("water drop", "sprites/water-drop.png");
    k.loadSprite("dizzy", "sprites/dizzy.png", {
        sliceX: 3,
        sliceY: 1,
        anims: {
            dizzy: { from: 0, to: 2, loop: true }
        }
    });
    k.loadSprite("tower coin", "sprites/tower-coin.png");
    k.loadSprite("ice tile 1", "sprites/ice-tile-1.png");
    k.loadSprite("ice tile 2", "sprites/ice-tile-2.png");
    k.loadSprite("ice tile 3", "sprites/ice-tile-3.png");
    k.loadSprite("ice tile 4", "sprites/ice-tile-4.png");
    k.loadSprite("ice tile 5", "sprites/ice-tile-5.png");
    k.loadSprite("ice tile 6", "sprites/ice-tile-6.png");
    k.loadSprite("ice tile 7", "sprites/ice-tile-7.png");
    k.loadSprite("ice tile 8", "sprites/ice-tile-8.png");
    k.loadSprite("ice tile 9", "sprites/ice-tile-9.png");
    k.loadSprite("ice tile 10", "sprites/ice-tile-10.png");
    k.loadSprite("ice tile 11", "sprites/ice-tile-11.png");
    k.loadSprite("ice tile 12", "sprites/ice-tile-12.png");
    k.loadSprite("ice puddle", "sprites/ice-puddle.png");
    k.loadSprite("present", "sprites/present.png", {
        sliceX: 5,
        sliceY: 1,
        anims: {
            idle: 0,
            open: { from: 0, to: 4, loop: false }
        }
    });
    k.loadSprite("slime shield", "sprites/slime-shield.png", {
        sliceX: 1,
        sliceY: 1,
        anims: {
            appear: 0
        }
    });
    k.loadSprite("bee shield", "sprites/bee-shield-sheet.png", {
        sliceX: 2,
        sliceY: 1,
        anims: {
            appear: { from: 0, to: 0, loop: false },
            animate: { from: 0, to: 1, loop: true, speed: 25 },
        }
    });
    k.loadSprite("rock shield", "sprites/rock-shield.png", {
        sliceX: 6,
        sliceY: 1,
        anims: {
            appear: { from: 0, to: 5, loop: false }
        }
    });
    k.loadSprite("flame totem", "sprites/flame-totem.png", {
        sliceX: 2,
        sliceY: 1,
        anims: {
            enemy: 0,
            tower: 1
        }
    });
    k.loadSprite("flame totem orb", "sprites/flame-totem-orb.png", {
        sliceX: 12,
        sliceY: 1,
        anims: {
            appear: { from: 0, to: 10, loop: false }
        }
    });
    k.loadSprite("lightning totem", "sprites/lightning-totem.png", {
        sliceX: 2,
        sliceY: 1,
        anims: {
            enemy: 0,
            tower: 1
        }
    });
    k.loadSprite("lightning totem orb", "sprites/lightning-totem-orb.png", {
        sliceX: 12,
        sliceY: 1,
        anims: {
            appear: { from: 0, to: 10, loop: false }
        }
    });
    k.loadSprite("light totem", "sprites/light-totem.png", {
        sliceX: 2,
        sliceY: 1,
        anims: {
            enemy: 0,
            tower: 1
        }
    });
    k.loadSprite("light totem orb", "sprites/light-totem-orb.png", {
        sliceX: 12,
        sliceY: 1,
        anims: {
            appear: { from: 0, to: 10, loop: false }
        }
    });
    k.loadSprite("dark totem", "sprites/dark-totem.png", {
        sliceX: 2,
        sliceY: 1,
        anims: {
            enemy: 0,
            tower: 1
        }
    });
    k.loadSprite("dark totem orb", "sprites/dark-totem-orb.png", {
        sliceX: 12,
        sliceY: 1,
        anims: {
            appear: { from: 0, to: 10, loop: false }
        }
    });
    k.loadSprite("poison totem", "sprites/poison-totem.png", {
        sliceX: 2,
        sliceY: 1,
        anims: {
            enemy: 0,
            tower: 1
        }
    });
    k.loadSprite("poison totem orb", "sprites/poison-totem-orb.png", {
        sliceX: 12,
        sliceY: 1,
        anims: {
            appear: { from: 0, to: 10, loop: false }
        }
    });
    k.loadSprite("ice totem", "sprites/ice-totem.png", {
        sliceX: 2,
        sliceY: 1,
        anims: {
            enemy: 0,
            tower: 1
        }
    });
    k.loadSprite("ice totem orb", "sprites/ice-totem-orb.png", {
        sliceX: 12,
        sliceY: 1,
        anims: {
            appear: { from: 0, to: 10, loop: false }
        }
    });

    k.loadSprite("flame obelisk", "sprites/flame-obelisk.png", {
        sliceX: 5,
        sliceY: 1,
        anims: {
            idle: 0,
            destroy: { from: 0, to: 4 }
        }
    });
    k.loadSprite("light obelisk", "sprites/light-obelisk.png", {
        sliceX: 5,
        sliceY: 1,
        anims: {
            idle: 0,
            destroy: { from: 0, to: 4 }
        }
    });
    k.loadSprite("dark obelisk", "sprites/dark-obelisk.png", {
        sliceX: 5,
        sliceY: 1,
        anims: {
            idle: 0,
            destroy: { from: 0, to: 4 }
        }
    });
    k.loadSprite("ice obelisk", "sprites/ice-obelisk.png", {
        sliceX: 5,
        sliceY: 1,
        anims: {
            idle: 0,
            destroy: { from: 0, to: 4 }
        }
    });
    k.loadSprite("lightning obelisk", "sprites/lightning-obelisk.png", {
        sliceX: 5,
        sliceY: 1,
        anims: {
            idle: 0,
            destroy: { from: 0, to: 4 }
        }
    });
    k.loadSprite("poison obelisk", "sprites/poison-obelisk.png", {
        sliceX: 5,
        sliceY: 1,
        anims: {
            idle: 0,
            destroy: { from: 0, to: 4 }
        }
    });

    k.loadSprite("tower placement icon", "sprites/tower-placement-icon.png");
    k.loadSprite("occultist circle", "sprites/occultist-circle.png");

    // tiles for endless
    k.loadSpriteAtlas("sprites/grass-tileset-endless.png", {
        grass: {
            x: 0,
            y: 0,
            width: 32,
            height: 32,
        },

        pathTiles: {
            x: 0,
            y: 0,
            width: 96,
            height: 96,
            sliceX: 3,
            sliceY: 3,
        },
    });

    //sounds

    //ui
    k.loadSound("ui hover", "sounds/ui/ui-hover.mp3");
    k.loadSound("ui click", "sounds/ui/ui-click.mp3");
    k.loadSound("ui buy", "sounds/ui/coins.mp3");
    k.loadSound("ui pop", "sounds/ui/ui-pop.mp3");
    k.loadSound("card", "sounds/ui/card.mp3");
    k.loadSound("start wave", "sounds/ui/startWave.mp3");
    k.loadSound("equip", "sounds/ui/equip.mp3");
    k.loadSound("blessing", "sounds/ui/altar-blessing.mp3");
    k.loadSound("open chest", "sounds/ui/open-chest.mp3");
    k.loadSound("electric shock", "sounds/soundEffects/electric-shock.mp3");
    k.loadSound("roaring fire", "sounds/soundEffects/roaring-fire.mp3");
    k.loadSound("poison bubbles", "sounds/soundEffects/poison-bubbles.mp3");
    k.loadSound("flash", "sounds/soundEffects/flash.mp3");

    //towers
    k.loadSound("squish", "sounds/towers/squish.mp3");
    k.loadSound("fireball", "sounds/towers/fireball.mp3");
    k.loadSound("arrow", "sounds/towers/arrow.mp3");
    k.loadSound("pew", "sounds/towers/pew.mp3");
    k.loadSound("crow", "sounds/towers/crow.mp3");
    k.loadSound("gunshot", "sounds/towers/gunshot.mp3");
    k.loadSound("blast", "sounds/towers/blast.mp3");
    k.loadSound("beam", "sounds/towers/beam.mp3");
    k.loadSound("zap", "sounds/towers/zap.mp3");
    k.loadSound("thunder", "sounds/towers/thunder.mp3");
    k.loadSound("bees", "sounds/towers/bees.mp3");
    k.loadSound("cannon", "sounds/towers/cannon.mp3");
    k.loadSound("explosion", "sounds/towers/explosion.mp3");
    k.loadSound("twinkle", "sounds/towers/twinkle.mp3");
    k.loadSound("holy", "sounds/towers/holy.mp3");
    k.loadSound("flamethrower", "sounds/towers/flamethrower.mp3");
    k.loadSound("ice magic", "sounds/towers/iceMagic.mp3");
    k.loadSound("blizzard", "sounds/towers/blizzard.mp3");
    k.loadSound("pacman", "sounds/towers/pacman.mp3");
    k.loadSound("dark magic", "sounds/towers/darkMagic.mp3");
    k.loadSound("ghosts", "sounds/towers/ghosts.mp3");
    k.loadSound("smash", "sounds/towers/smash.mp3");
    k.loadSound("icicle", "sounds/towers/icicle.mp3");
    k.loadSound("soft shoot", "sounds/towers/softShoot.mp3");
    k.loadSound("glass smash", "sounds/towers/glassSmash.mp3");
    k.loadSound("splat", "sounds/towers/splat.mp3");
    k.loadSound("scythe slash", "sounds/towers/scythe-slash.mp3");
    k.loadSound("harp", "sounds/towers/harp.mp3");
    k.loadSound("necromancer magic", "sounds/towers/necromancer-magic.mp3");
    k.loadSound("poison", "sounds/towers/poison.mp3");

    //heroes
    k.loadSound("archer", "sounds/towers/archer.mp3");
    k.loadSound("wizard", "sounds/towers/wizard.mp3");
    k.loadSound("knight", "sounds/towers/knight.mp3");
    k.loadSound("assassin", "sounds/towers/assassin.mp3");
    k.loadSound("merchant", "sounds/towers/merchant.mp3");
    k.loadSound("witch", "sounds/towers/witch.mp3");
    k.loadSound("songstress", "sounds/towers/songstress.mp3");
    k.loadSound("necromancer", "sounds/towers/necromancer.mp3");

    // enemies
    k.loadSound("monster death", "sounds/enemies/monster-death.mp3");
    k.loadSound("monster death2", "sounds/enemies/monster-death2.mp3");
    k.loadSound("monster death3", "sounds/enemies/monster-death3.mp3");
    k.loadSound("monster death4", "sounds/enemies/monster-death5.mp3");
    k.loadSound("satan death", "sounds/enemies/monster-death5.mp3");
    k.loadSound("skeleton death", "sounds/enemies/skeleton-death.mp3");
    k.loadSound("fairy death", "sounds/enemies/fairy-death.mp3");
    k.loadSound("fairy death2", "sounds/enemies/fairy-death2.mp3");
    k.loadSound("zombie fairy death", "sounds/enemies/zombie-fairy-death.mp3");
    k.loadSound("santa death", "sounds/enemies/santa-death.mp3");
    k.loadSound("penguin death", "sounds/enemies/penguin-death.mp3");
    k.loadSound("wolf death", "sounds/enemies/wolf-death.mp3");
    k.loadSound("polar bear death", "sounds/enemies/polar-bear-death.mp3");
    k.loadSound("camel death", "sounds/enemies/camel-death.mp3");
    k.loadSound("mummy death", "sounds/enemies/mummy-death.mp3");
    k.loadSound("mummy summon", "sounds/enemies/mummy-summon-3.mp3");
    k.loadSound("camel spit", "sounds/enemies/camel-spit.mp3");
    k.loadSound("blood splatter", "sounds/enemies/blood-splatter.mp3");
    k.loadSound("masochist death", "sounds/enemies/creepy-laugh.mp3");
    k.loadSound("occultist spell", "sounds/enemies/occultist-spell.mp3");
    k.loadSound("satan roar", "sounds/enemies/satan-roar.mp3");
    k.loadSound("satan mist", "sounds/enemies/satan-mist.mp3");

    k.loadSound("boss drums", "sounds/soundEffects/bossApproach.wav");
    k.loadSound("level up", "sounds/soundEffects/nextLevel.mp3");
    k.loadSound("challenge complete", "sounds/soundEffects/challengeComplete.mp3");
    k.loadSound("challenge failed", "sounds/soundEffects/challengeFailed.mp3");
    k.loadSound("present tear", "sounds/soundEffects/present-tear.mp3");
    k.loadSound("dizzy", "sounds/soundEffects/dizzy.mp3");
    k.loadSound("drinking", "sounds/soundEffects/drinking.mp3");
    k.loadSound("rock smash", "sounds/soundEffects/rock-smash.mp3");
    k.loadSound("totem magic", "sounds/soundEffects/totem-magic.mp3");
    k.loadSound("totem bind", "sounds/soundEffects/totem-bind.mp3");

    //music
    k.loadMusic("main title", "sounds/music/The-Crown-of-Aethelgard.mp3");
    k.loadMusic("forest biome", "sounds/music/forest-biome.mp3");
    k.loadMusic("forest boss", "sounds/music/Iron-and-Ash.mp3");
    k.loadMusic("snow biome", "sounds/music/jakob_welik-level-two-8-bit-pixel-warriors-chapter-one-415691.mp3");
    k.loadMusic("snow boss", "sounds/music/jakob_welik-level-one-8-bit-pixel-warriors-chapter-one-415685.mp3");
    k.loadMusic("desert biome", "sounds/music/Shadows of the Dune King.mp3");
    k.loadMusic("desert boss", "sounds/music/The Rotting Rite.mp3");
    k.loadMusic("hell biome", "sounds/music/poorartistt-evil-cinematic-music-no-copyright-415161.mp3");
    k.loadMusic("hell boss", "sounds/music/The Cursed Pyramid.mp3");
}