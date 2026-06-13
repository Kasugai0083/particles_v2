/**
 * Particle (BaseClass)
 * 
 * ParticleFXの最小演出単位(継承前提：単独での運用は不可)
 * 
 * Responsibilities:
 * - 座標・速度・寿命管理
 * - updateライフサイクル制御
 * - 描画状態 (alpha / scale / rotation) の管理補助
 * 
 * NOTE:
 * - spawn()は必ず子クラスで実装する
 * - render()は必ず子クラスで実装する
 */

import { ParticleEmitter } from "../Engine/ParticleEmitter.js";
import { AssetManager } from "./AssetManager.js";

export class Particle{

    /** 配置 */
    x = 0;
    y = 0;

    /** 移動用ベクトル */
    vx = 0;
    vy = 0;

    alpha = 1;
    
    scale = 1;
    baseScale = 1;

    rotation = 0;

    /** 現在ヘルス */
    life = 0;

    /** 寿命 */
    maxLife = 300;

    /**
     * 所属emitter
     * @type {ParticleEmitter|null}
     */
    emitter = null;

    /** 読み込む画像グループを指定 */
    static imageGroup = "petals";

    /**
     * 0 => 赤ちゃん
     * 1 => 死亡
     */
    get lifeRatio(){
        return this.life / this.maxLife;
    }

    /**
     * 粒子の汎用更新処理
     * 移動、ヘルス増加など
     * @param {number} dt 
     */
    update(dt){

        /** dtは秒ベースを想定 60fps基準に正規化する */
        const frame = dt * 60;

        this.beforeUpdate(dt);

        this.life += frame;

        this.x += this.vx * frame;
        this.y += this.vy * frame;

        this.afterUpdate(dt);

    }

    /** 継承用関数 */
    beforeUpdate(){}
    afterUpdate(){}
    
    /**
     * 最大ヘルスを越えると True
     * @returns {Boolean}
     */
    isDead(){
        return this.life >= this.maxLife;
    }

    /** 初期化 */
    init(){
        this.alpha = 1;
        this.scale = 1;
        this.rotation = 0;
        this.life = 0;
    }

    /**
     * 初期化後に任意のパラメータを設定可能
     * @param {Object} data 
     */
    reset(data = {}){
        this.init();
        Object.assign(this,data);

        /** サイズ指定がない時画像サイズを参照する */
        if(
            this.size == null &&
            this.image
        ){
            this.size =
                this.image.width / 2;
        }
    }

    /** 子クラスで実装していない場合エラーを投げる */
    static spawn(){throw new Error("spawn() must be implemented");}
    render(ctx){throw new Error("render() must be implemented");}

    /**
     * 台形のパラメータ遷移を演算
     * @param {number} t 
     * @returns 
     */
    trapezoid(t){
        if(t < 0.2){return t / 0.2};
        if(t > 0.8){return (1 - t) / 0.2};
        return 1;
    }

    /** 透過を 0 - 1 - 0 で演算 */
    fadeInOut(){this.alpha = this.trapezoid(this.lifeRatio);}

    /** 
     * スケールを 0- 1 - 0 で演算
     * baseScaleを設定することで粒子個別のスケールに対応
     */
    scaleInOut(){this.scale = this.baseScale * this.trapezoid(this.lifeRatio);}

    /** 回転処理 */
    rotate(speed = 0.01){this.rotation += speed;}

    /**
     * Particle共通の描画変換を適用
     *
     * 処理順:
     * 1. alpha
     * 2. translate
     * 3. rotate
     * 4. scale
     * @param {CanvasRenderingContext2D} ctx 
     */
    applyRenderState(ctx){
        ctx.globalAlpha = this.alpha;

        ctx.translate(
            this.x,
            this.y
        );
        ctx.rotate(
            this.rotation
        );
        ctx.scale(this.scale,this.scale);
    }

    /** 所持imagesから画像を抽選 */
    static getRandomImage(){
        return AssetManager.getRandom(this.imageGroup);
    }

    /**
     * 画面外判定
     * NOTE:
     * - culling判定用(Engine側制御と連携)
     * @param {Object} view 
     * @returns {boolean}
     */
    isOutOfBounds(view){

        /** 画面外判定の余白 */
        const margin = 100;

        return(
            this.x < -margin ||
            this.x > view.width + margin ||
            this.y < -margin ||
            this.y > view.height + margin
        );
    }


}