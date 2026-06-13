/**
 * AssetManager
 * 画像を管理する
 * NOTE:
 * - Particleでグループを指定して運用
 * - 読み込みはindex.jsで実行
 */
export class AssetManager{

    static images = [];

    static bags = {};

    /**
     * 抽選袋
     * NOTE:
     * - 同一画像の連続抽選を防ぐ
     * - 全画像を使い切ると再シャッフル
     */
    static getRandom(group){

        const images = this.images[group];

        if(!images?.length){
            return null;
        }

        if(
            !this.bags[group] ||
            this.bags[group].length === 0
        ){
            this.bags[group] =
                [...images];

            this.shuffle(
                this.bags[group]
            );
        }

        return this.bags[group].pop();
    }

    /**
     * Fisher-Yates Shuffle
     * 配列をランダムに並び替える
     * @param {Array} array
     */
    static shuffle(array){

        for(
            let i = array.length - 1;
            i > 0;
            i--
        ){

            const j = Math.floor(
                Math.random() * (i + 1)
            );

            [
                array[i],
                array[j]
            ] = [
                array[j],
                array[i]
            ];
        }

    }

    /**
     * 画像の読み込み
     * @param {string} src - 画像のパス
     * @returns 
     */
    static loadImage(src){
        return new Promise(
            (resolve,reject)=>{
                const img = new Image();

                img.onload = () => resolve(img);
                img.onerror = reject;

                img.src = src;
            }
        );
    }

    /**
     * 画像パスをまとめた配列の画像読み込み
     * @param {string} group - Particle側で参照指定 
     * @param {string[]} paths - 画像のパス 
     */
    static async loadGroup(
        group,
        paths
    ){
        const images = await Promise.all(
            paths.map(
                src => this.loadImage(src)
            )
        );

        this.images[group] = images;

        this.bags[group] = [];
    }

}