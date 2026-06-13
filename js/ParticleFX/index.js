/**
 * ParticleFX
 * Canvas粒子表現のエントリーポイント
 * 画像のローディング、エンジンの初期化、イベントの初期化を行う
 */

import { ParticleEmitter } from "./Engine/ParticleEmitter.js";
import { ParticleEngine } from "./Engine/ParticleEngine.js";
import { ParticlePool } from "./Engine/ParticlePool.js";
import { AssetManager } from "./Particles/AssetManager.js";
import { Bubble } from "./Particles/Bubble.js";
import { Burst } from "./Particles/Burst.js";
import { Fallen } from "./Particles/Fallen.js";
import { Reflective } from "./Particles/Reflective.js";

const canvas = document.getElementById("canvasRoot");

/** 画像の読み込み */
const pin = [];
const shyaa = [];
for(let i = 1; i <= 9; i++){
    pin.push(
        `./img/petals/petal${i}.png`
    );
}
for(let i = 10; i <= 15; i++){
    shyaa.push(
        `./img/petals/petal${i}.png`
    );
}
await AssetManager.loadGroup(
    "petals",
    pin
);
await AssetManager.loadGroup(
    "shyaa",
    shyaa
);


/** canvasDOMがない場合実行しない */
if(canvas){

    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;

    /** 自然生成用Emitterの初期化 */
    const fallenEmitter = new ParticleEmitter(
        Fallen,
        3
    );
    const ReflectEmitter = new ParticleEmitter(
        Reflective,
        1
    );
    // const bubbleEmitter = new ParticleEmitter(
    //     Bubble,
    //     3
    // );

    /** Engineの初期化 */
    const engine = new ParticleEngine(
        canvas,
        [
            fallenEmitter,
            ReflectEmitter
            // bubbleEmitter
        ]
    );

    /** クリックイベント用Emitterの初期化 */
    const burstEmitter = new ParticleEmitter(Burst);

    let lastTime = performance.now();

    /** ループ処理 */
    function loop(now){

        /** DeltaTimeの初期化 */
        const dt = (now - lastTime) / 1000;

        lastTime = now;

        engine.update(dt);
        engine.render();

        /** ブラウザ描画のタイミングを利用して処理をループ */
        requestAnimationFrame(loop);
    }

    /** クリックイベントの追加 */
    window.addEventListener(
        "click",e => {
            const particles = burstEmitter.burst(
                14,{
                    canvas,
                    x:e.offsetX,
                    y:e.offsetY
                });
            engine.particles.push(...particles);
        }
    );
}

