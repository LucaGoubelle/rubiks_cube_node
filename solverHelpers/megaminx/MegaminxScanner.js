
class MegaminxScanner {
    /**
     * Scan a specific center and return the color of this one
     * @author: Luca Goubelle 
     */
    scanCenter(minx, orient){
        let hmap = {
            "up": minx.up[1][0],
            "front": minx.front[1][0],
            "left": minx.left[1][0],
            "right": minx.right[1][0],
            "downLeft": minx.downLeft[1][0],
            "downRight": minx.downRight[1][0],
            "absLeft": minx.absLeft[1][0],
            "absRight": minx.absRight[1][0],
            "backLeft": minx.backLeft[1][0],
            "backRight": minx.backRight[1][0],
            "back": minx.back[1][0],
            "down": minx.down[1][0]
        };
        return (orient in hmap) ? hmap[orient] : "???";
    }

    /**
     * Scan a specific edge and return the colors of this one
     * @author: Luca Goubelle 
     */
    scanEdge(minx, orient){
        let hmap = {
            "up_front": `${minx.up[0][5]}_${minx.front[0][1]}`,
            "up_left": `${minx.up[0][7]}_${minx.left[0][1]}`,
            "up_right": `${minx.up[0][3]}_${minx.right[0][1]}`,
            "up_backLeft": `${minx.up[0][9]}_${minx.backLeft[0][1]}`,
            "up_backRight": `${minx.up[0][1]}_${minx.backRight[0][1]}`
        };
        //todo: implement cases
        return (orient in hmap) ? hmap[orient] : "???";
    }

    /**
     * Scan a specific corner and return the colors of this one
     * @author: Luca Goubelle 
     */
    scanCorner(minx, orient){
        let hmap = {
            "up_front_left": `${minx.up[0][6]}_${minx.front[0][0]}_${minx.left[0][2]}`, 
            "up_front_right": `${minx.up[0][4]}_${minx.front[0][2]}_${minx.right[0][0]}`,
            "up_backRight_right": `${minx.up[0][2]}_${minx.backRight[0][0]}_${minx.right[0][2]}`,
            "up_backLeft_left": `${minx.up[0][8]}_${minx.backLeft[0][2]}_${minx.left[0][0]}`,
            "up_backLeft_backRight": `${minx.up[0][0]}_${minx.backLeft[0][0]}_${minx.backRight[0][2]}`
        };
        //todo: implement cases
        return (orient in hmap) ? hmap[orient] : "???";
    }

    /**
     * Scan all the edges of minx, return a map of orients => colors
     * @author: LucaGoubelle
     */
    scanEdges(minx){
        return {
            "up_front": this.scanEdge(minx, "up_front"),
            "up_left": this.scanEdge(minx, "up_left"),
            "up_right": this.scanEdge(minx, "up_right"),
            "up_backLeft": this.scanEdge(minx, "up_backLeft"),
            "up_backRight": this.scanEdge(minx, "up_backRight")
        }
    }


    /**
     * Scan all the corners on minx, return a map of orients => colors
     * @author: LucaGoubelle
     */
    scanCorners(minx){
        return {
            "up_front_left": this.scanCorner(minx, "up_front_left"),
            "up_front_right": this.scanCorner(minx, "up_front_right"),
            "up_backRight_right": this.scanCorner(minx, "up_backRight_right"),
            "up_backLeft_left": this.scanCorner(minx, "up_backLeft_left"),
            "up_backLeft_backRight": this.scanCorner(minx, "up_backLeft_backRight")
        }
    }
}

export default MegaminxScanner;