/**
 * canvas描画範囲内をgirdに区切って生成する
 * NOTE:
 * - 生成位置の重複を回避
 * @param {Object} view - canvasの描画情報
 * @returns {number,number}
 */
export function gridSpawn(view){

    const cellSize = 100;

    const cols = Math.ceil(
        view.width / cellSize
    );

    const col = Math.floor(
        Math.random() * cols
    );

    return {
        x: col * cellSize + Math.random() * cellSize,
        y: col * cellSize + Math.random() * cellSize
    };

}