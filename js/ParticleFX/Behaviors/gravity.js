/**
 * 重力を付与
 * @param {Particle} particle 
 * @param {number} power 
 */

import { Particle } from "../Particles/Particle.js";


export function gravity(
    particle,
    power = 0.01
){
    particle.vy += power;
}