/**
 * 下限と上限を指定できる乱数生成
 * @param {number} min - 抽選される下限を指定 
 * @param {number} max - 抽選される上限を指定
 * @returns {number}
 */
export function rand(min,max){
    return Math.random() * (max - min) + min;
}