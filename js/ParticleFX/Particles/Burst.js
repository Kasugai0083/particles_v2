import { Particle } from "./Particle.js";
import { rand } from "../Utils/random.js";
import { sway } from "../Behaviors/sway.js";
import { gravity } from "../Behaviors/gravity.js";
import { wind } from "../Behaviors/wind.js";
import { Fallen } from "./Fallen.js";

export class Burst extends Particle{

    static config = {
        size: 32,
        maxLife: 300,
        rotationSpeed: 0.05
    };

    static spawn(view){
        return {
            image:this.getRandomImage(),

            x: view.x ?? view.canvas.width / 2,
            y: view.y ?? view.canvas.height / 2,
            vx: rand(-1,1),
            vy: rand(-1,1),
            baseScale: 1,
            maxLife: this.config.maxLife
        };

    }

    // 座標移動前の処理
    beforeUpdate(){

    }

    // 座標移動後の処理
    afterUpdate(){
        this.rotate(this.constructor.config.rotationSpeed);
        this.scaleInOut();
    }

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