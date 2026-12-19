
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
     * @author: LucaGoubelle
     */
    scanPLL(cube){
        let result = "";
        for(let elem of cube.front[0])
            result += this.hmap[elem];
        result += "_";
        for(let elem of cube.right[0])
            result += this.hmap[elem];
        result += "_";
        for(let elem of cube.back[0])
            result += this.hmap[elem];
        result += "_";
        for(let elem of cube.left[0])
            result += this.hmap[elem];
        return result;
    }
}

export default PLLScanner;