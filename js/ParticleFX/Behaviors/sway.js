import { Particle } from "../Particles/Particle.js";

/**
 * 空気抵抗、落ち葉の揺れを表現 
 * @param {typeof Particle} particle - thisを想定
 * @param {number} amplitude 
 */
export function sway(
    particle,
    amplitude = 0.5
){
    particle.x += Math.sin(particle.life * 0.05) * amplitude;
}