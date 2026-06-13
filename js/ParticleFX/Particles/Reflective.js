import { Particle } from "./Particle.js";
import { rand } from "../Utils/random.js";
import { sway } from "../Behaviors/sway.js";
import { gravity } from "../Behaviors/gravity.js";
import { wind } from "../Behaviors/wind.js";
import { reflect } from "../Behaviors/reflect.js";
import { gridSpawn } from "../Utils/gridSpawn.js";

export class Reflective extends Particle{

    static imageGroup = "shyaa";

    /**
     * NOTE:
     * - configはParticleの初期化基準値
     * - spawn時にParticleへ反映される
     */
    static config = {
        size: 32,
        maxLife: 600,
        rotationSpeed: 0.01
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
        const pos = gridSpawn(view);
        return {
            x: pos.x,
            y: pos.y,
            vx: rand(-5,5),
            vy: rand(-5,5),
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
        reflect(this,this.view);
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