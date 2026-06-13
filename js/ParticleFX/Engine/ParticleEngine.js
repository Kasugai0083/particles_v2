import { ParticleEmitter } from "./ParticleEmitter.js";

/**
 * ParticleEngine
 * 各オブジェクトを制御するコントローラー
 * Responsibilities:
 * - リサイズ時のcanvas情報の再取得
 * - ブラウザ描画更新時のループ処理を担当
 * - ループ処理内でparticleへの更新指示
 * - ループ処理内でemitterへのparticle管理指示
 *  
 */
export class ParticleEngine{

    /**
     * 演算対象のcanvasDOMを指定、生成するParticleEmitterを指定
     * @param {Object} canvas - canvasElement 
     * @param {ParticleEmitter[]} emitters 
     */
    constructor(
        canvas,
        emitters = []
    ){
        /** canvas2D */
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");

        /** ページを開いてからの経過時間(ms)を取得 */
        this.lastTime = performance.now();

        /** emitterを配下管理 */
        this.emitters = emitters;

        /** 利用中のParticle */
        this.particles = [];

        /** 初期化時にcanvasの情報を再定義 */
        this.context = {
            canvas,
            width:canvas.width,
            height:canvas.height
        };
        this.resize();

        /** 画面リサイズの際の処理 */
        window.addEventListener("resize", () => {
            this.resize();
        });

        /**
         * 初回ループ開始
         * NOTE:
         * - loop()の末尾で再登録される
         */
        requestAnimationFrame(this.loop.bind(this));

        /** fps表示用の変数 */
        this.fps = 0;
        this.fpsTimer = 0;
        this.frameCount = 0;
    }

    /**
     * Canvasサイズ更新
     *
     * Responsibilities:
     * - 親要素サイズへ追従
     * - DPR対応
     * - 描画解像度の更新
     * - 座標系の再初期化
     *
     * NOTE:
     * - DPRは最大1.5倍に制限
     * - 座標系はCSSピクセル基準で扱う
     */
    resize(){
        /** canvas親要素のサイズを取得 */
        const rect = this.canvas.parentElement.getBoundingClientRect();

        /**
         * 描画解像度倍率
         *
         * devicePixelRatioを取得し、
         * 高解像度端末でも負荷が上がりすぎないよう
         * 最大1.5倍に制限する
         */
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

        /**
         * 親要素に描画倍率を乗算する
         * NOTE:
         * - 高精細な描画に対応するため
         */
        this.canvas.width = rect.width * dpr;
        this.canvas.height = rect.height * dpr;

        /** 親要素のサイズにCSSを更新(外部CSSに依存しない) */
        this.canvas.style.width = rect.width + "px";
        this.canvas.style.height = rect.height + "px";

        /** クライアントで描画されているサイズを取得 */
        this.context.width = this.canvas.clientWidth;
        this.context.height = this.canvas.clientHeight;

        /**
         * 描画解像度倍率に合わせた座標の調整
         * NOTE:
         * - これがないと色々ズレる（らしい）
         */
        this.ctx.setTransform(
            dpr,
            0,
            0,
            dpr,
            0,
            0
        );
    }

    /**
     * ループ処理、発火タイミングはrequestAnimationFrameに準拠
     * @param {number} now
     */
    loop(now){

        /** 前フレームからの経過時間(sec) */
        const dt = (now - this.lastTime) / 1000;

        /** 次フレーム用に現在時刻を保持 */
        this.lastTime = now;

        /** 
         * FPSデバッグ処理
         * NOTE:
         * - 現在FPSの取得
         * - 1秒に1回タイマーの更新処理を入れる
         */
        this.frameCount++;
        this.fpsTimer += dt;

        if(this.fpsTimer >= 1){

            this.fps = this.frameCount;

            this.frameCount = 0;
            this.fpsTimer = 0;
        }

        this.update(dt);
        this.render();
        
        /** 再実行 */
        requestAnimationFrame(this.loop.bind(this));
    }

    /** 描画を管理 */
    render(){
        const ctx = this.ctx;

        /** 描画前にcanvasの状況をリセット */
        this.ctx.clearRect(
            0,
            0,
            this.context.width,
            this.context.height
        );

        /** 配下Particleの描画 */
        for(const p of this.particles){
            p.render(ctx);
        }

        /** デバッグの描画 */
        this.drawDebug();
    }

    /**
     * 粒子の更新
     * NOTE:
     * - ParticleにFPSを値渡し
     * - Particleの死亡時、emitterに管理を指示
     * @param {number} dt - 前フレームからの経過時間(sec) 
     */
    update(dt){

        /** 各配下Emitterに生成指示 */
        for(const emitter of this.emitters){

            /** Emitter から生成数を受け取り */ 
            const count = emitter.update(dt);
            for(let i = 0; i < count; i++){

                /** 生成数分 Particle を生成して管理配列へ追加 */ 
                const particle = emitter.emit(this.context);
                this.particles.push(particle);
            }
        }

        /** 生存中の配下Particleを更新 */ 
        for(const p of this.particles){
            p.update(dt);
        }

        /**
         * 配下の粒子配列を処理
         * 後ろから処理しているのは splice を使用するため
         */
        for(let i = this.particles.length - 1;  i >= 0; i--){
            const p = this.particles[i];

            /** 生存中、描画領域内はスキップ */ 
            if(!p.isDead() && !p.isOutOfBounds(this.context)){continue;}

            /** iは削除開始位置、1は開始位置からの削除数 */ 
            this.particles.splice(i,1);

            /** 死亡した粒子を pool に戻す */
            p.emitter.release(p);
        }

    }

    /** FPSデバッグ表示 */
    drawDebug(){
        const ctx = this.ctx;

        ctx.save();
        ctx.fillStyle = "#fff";
        ctx.font = "16px monospace";
        ctx.fillText(
            `FPS : ${this.fps}`,
            10,
            20
        );
        ctx.fillText(
            `Particles : ${this.particles.length}`,
            10,
            40
        );
        ctx.restore();
    }
}