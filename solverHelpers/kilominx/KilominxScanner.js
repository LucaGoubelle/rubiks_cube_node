
class KilominxScanner {
    /**
     * Scan a corner and return the colors
     * @author: LucaGoubelle
     */
    scanCorner(minx, orient){
        //todo: implement other cases
        let hmap = {
            "up_front_left": `${minx.up[3]}_${minx.front[0]}_${minx.left[1]}`,
            "up_front_right": `${minx.up[2]}_${minx.front[1]}_${minx.right[0]}`
        };
        return (orient in hmap) ? hmap[orient] : "???";
    }

    /**
     * Scan all the corners on Kilominx, 
     * return a map of orients => colors
     * @author: LucaGoubelle 
     */
    scanCorners(minx){
        return {
            "up_front_left": this.scanCorner(minx, "up_front_left"),
            "up_front_right": this.scanCorner(minx, "up_front_right")
        };
    }
}

export default KilominxScanner;