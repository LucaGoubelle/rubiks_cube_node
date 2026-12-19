// @author: LucaGoubelle

class PLLScanner {

    constructor(){
        this.hmap = {
            "blue": "B",
            "red": "R",
            "orange": "O",
            "green": "G"
        }
    }

    /**
     * Scan a  PLL (Permutation Last Layer) config, return a string containing the sides of the crown
     * , a side is a letters sequences corresponding to the colors
     */
    scanPLL(cube){
        let result = [];
        for(let elem of cube.front[0])
            result.push(this.hmap[elem]);
        result.push("_");
        for(let elem of cube.right[0])
            result.push(this.hmap[elem]);
        result.push("_");
        for(let elem of cube.back[0])
            result.push(this.hmap[elem]);
        result.push("_");
        for(let elem of cube.left[0])
            result.push(this.hmap[elem]);
        return result.join("");
    }
    
}

export default PLLScanner;
