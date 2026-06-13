/**
 * ParticlePool
 * Particleの領域確保、管理を行う
 * 
 * Responsibilities:
 * - Particleインスタンスの再利用管理
 * - 未使用Particleの保持
 */

import { Particle } from "../Particles/Particle.js";

export class ParticlePool{

    /**
     * 生成するクラスとプール数を指定
     * @param {Function} createFn - Particleインスタンスを生成する関数
     * @param {number} size - 初期プール数 
     */
    constructor(createFn,size = 100){
        this.createFn = createFn;
        this.pool = [];

        /** Poolクラス生成時にパーティクルクラスを指定数初期化 */
        for(let i = 0; i < size; i++){
            this.pool.push(this.createFn());
        }

    }

    /**
     * Poolからインスタンスを取得する
     *
     * NOTE:
     * - poolが空の場合は新規生成される
     * - 必ずreleaseと対になる想定
     */
    get(){
        return this.pool.length > 0 ? this.pool.pop() : this.createFn();
    }

    /**
     * 使用終了した粒子をpoolに戻す
     * NOTE:
     * - resetはpoolから取得時にemitterが担当
     */
    release(obj){
        this.pool.push(obj);
    }

}