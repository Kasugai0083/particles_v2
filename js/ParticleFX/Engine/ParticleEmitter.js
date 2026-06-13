/**
 * ParticleEmitter
 * Particleの生成レート管理とインスタンス供給を行う
 * ObjectPoolと連携し、Particleのライフサイクルを制御する
 * 
 * Responsibilities:
 * - spawnRateに基づく生成数管理
 * - ParticlePoolからのインスタンス再利用
 * - Particle初期化データの運用
 * - burst生成(イベント用)
 * 
 * NOTE:
 * - updateは「生成計画」
 * - emitは「生成実行」
 */

import { Particle } from "../Particles/Particle.js";
import { ParticlePool } from "./ParticlePool.js";

export class ParticleEmitter{

    /**
     * 宣言時に生成する粒子クラスと生成時間を指定
     * @param {typeof Particle} ParticleClass - Particleの子クラス
     * @param {number} spawnRate - 1s * spawnRate => 生成量
     */
    constructor(
        ParticleClass,
        spawnRate = 5,
    ){

        this.ParticleClass = ParticleClass;
        this.spawnRate = spawnRate;

        this.accumulator = 0;

        /** 指定した粒子クラス用のプールを用意 */ 
        this.pool = new ParticlePool(
            () => new ParticleClass()
        );

    }

    /**
     * 粒子生成数を計算
     * NOTE:
     * - 小数分は accumulator に蓄積して次フレームへ持ち越す
     * - 実際のemitはEngine側で実行される
     * @param {number} dt 
     * @returns {number} - 生成数
     */
    update(dt){
        let count = 0;
        this.accumulator += dt * this.spawnRate;

        while(this.accumulator >= 1){
            count++;
            this.accumulator--;
        }
        return count;
    }

    /**
     * Particle生成
     * Poolから取得したParticleへ初期値を設定して返す
     * NOTE:
     * - Engine.update で呼び出し
     * @param {Object} context - canvas情報（width/height）
     * @returns - Particleクラス
     */
    emit(context){
        /** プールのお尻から粒子クラスを取得 */
        const p = this.pool.get();

        /** Particleクラスの生成時ステータス */
        const data = this.ParticleClass.spawn(context);

        /** 取り出したParticleクラスを初期化 */
        p.reset(data);

        /** 所属Emitterを定義 */
        p.emitter = this;
        p.view = context;

        return p;
    }

    /**
     * ParticleをPoolへ返却
     * NOTE:
     * - 粒子が死亡した際に発火
     * - Engine.update で呼び出し
     * @param {Object} p - Particleクラス 
     */
    release(p){
        this.pool.release(p);
    }

    /**
     * 指定数の粒子を生成
     * NOTE:
     * - ユーザー入力などのイベント駆動生成用
     * - spawnRate制御とは独立した生成経路
     * @param {number} count 
     * @param {Object} context
     * @return {Particle[]} 
     */
    burst(count,context){
        const particles = [];
        for(let i = 0; i < count; i++){
            particles.push(this.emit(context));
        }
        return particles;
    }

}