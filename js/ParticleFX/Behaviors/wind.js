/**
 * 風による横方向加速
 * 
 * @param {Particle} particle
 * @param {number} power
 */

import { Particle } from "../Particles/Particle.js";

export function wind(
    particle,
    power = 0.01
){
    particle.vx += power;
}