/**
 * Fallen Particle
 * Emitterによって生成される装飾用Particle
 * 自然落下・回転を伴う軽量ビジュアル演出
 * 
 * Responsibilities:
 * - 初期生成パラメータの定義（spawn）
 * - 見た目（image描画）
 * - Behavior合成による動き制御
 *
 * NOTE:
 * - configは演出調整用定数として扱う
 */

import { Particle } from "./Particle.js";
import { rand } from "../Utils/random.js";
import { sway } from "../Behaviors/sway.js";
import { gravity } from "../Behaviors/gravity.js";
import { wind } from "../Behaviors/wind.js";

export class Fallen extends Particle{

    /**
     * NOTE:
     * - configはParticleの初期化基準値
     * - spawn時にParticleへ反映される
     */
    static config = {
        // size: this.size,
        size: 32,
        maxLife: 300,
        rotationSpeed: 0.05
    };

    /**
     * Particle生成用Factory
     * Emitterから呼ばれる初期化データを生成する
     * @param {Object} view - canvas情報
     * @param {number} view.clientWidth
     * @param {number} view.clientHeight
     * @returns {Object} Particle初期化データ
     */
    static spawn(view){
        return {
            x: Math.random() * view.width,
            y: Math.random() * view.height / 3,
            vx: 0,
            vy: 0,
            image:this.getRandomImage(),
            baseScale: 1,
            maxLife: this.config.maxLife
        };

    }

    /** 座標移動前の処理 */
    beforeUpdate(){}

    /** 座標移動後の処理 */
    afterUpdate(){
       this.fadeInOut();
       gravity(this, 0.03);
       this.rotate(this.constructor.config.rotationSpeed);
    }

    /**
     * 画像描画に対応
     * NOTE:
     * - Canvas stateは必ずsave/restoreで閉じる
     * @param {CanvasRenderingContext2D} ctx 
     * @returns 
     */
    render(ctx){
        ctx.save();
        this.applyRenderState(ctx);

        const size = this.constructor.config.size;

        ctx.drawImage(
            this.image,
            -size / 2,
            -size / 2,
            size,
            size
        );

        ctx.restore();
    }

}