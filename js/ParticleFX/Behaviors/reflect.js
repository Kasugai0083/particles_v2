import { Particle } from "../Particles/Particle.js";

/**
 * 画面端でのParticleの反射
 * @param {typeof Particle} p - thisを想定
 * @param {Object} view - canvasの画面情報
 */
export function reflect(p,view){
    if(p.x <= 0){
        p.x = 0;
        p.vx *= -1;
    }
    if(p.x >= view.width){
        p.x = view.width;
        p.vx *= -1;
    }
    if(p.y <= 0){
        p.y = 0;
        p.vy *= -1;
    }
    if(p.y >= view.height){
        p.y = view.height;
        p.vy *= -1;
    }
}