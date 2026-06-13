import { sway } from "../Behaviors/sway.js";
import { rand } from "../Utils/random.js";
import { Particle } from "./Particle.js";

export class Bubble extends Particle{
    static spawn(view){
        return {
            x: Math.random() * view.canvas.width,
            y: view.canvas.height + 20,
            vx: 0,
            vy: rand(-0.5,-0.2),
            maxLife:300
        }
    }

    afterUpdate(){
        sway(this);
        this.fadeInOut();
    }
    render(ctx){
        ctx.save();
        
        this.applyRenderState(ctx);
        ctx.strokeStyle = "#fff";
        ctx.beginPath();

        ctx.arc(
            0,0,8,0,Math.PI * 2
        );
        ctx.stroke();
        ctx.restore();
    }
}