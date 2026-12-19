// @author: LucaGoubelle

class CrownCaster {

    /**
     * Cast color value to binary string, based on yellow or not color
     */
    cast(crown){
        let result = [];
        for(let row of crown){
            for(let elem of row)
                result.push((elem=="yellow") ? "1" : "0");
            result.push("_");
        }
        return result.join("");
    }
    
}

export default CrownCaster;