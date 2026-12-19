
class Cube2x2Scanner {

    /**
     * Scan a cube's corner, then return a string (colors of corner)
     * @author: LucaGoubelle
     */
    scanCorner(cube, orient){
        let hmap = {};
        let last = cube.front.length - 1;

        hmap["up_front_right"] = cube.up[last][last]+"_"+cube.front[0][last]+"_"+cube.right[0][0];
        hmap["up_front_left"] = cube.up[last][0]+"_"+cube.front[0][0]+"_"+cube.left[0][last];
        hmap["up_back_left"] = cube.up[0][0]+"_"+cube.back[0][last]+"_"+cube.left[0][0];
        hmap["up_back_right"] = cube.up[0][last]+"_"+cube.back[0][0]+"_"+cube.right[0][last];

        hmap["down_front_left"] = cube.down[0][0]+"_"+cube.front[last][0]+"_"+cube.left[last][last];
        hmap["down_front_right"] = cube.down[0][last]+"_"+cube.front[last][last]+"_"+cube.right[last][0];
        hmap["down_back_right"] = cube.down[last][last]+"_"+cube.back[last][0]+""+cube.right[last][last];
        hmap["down_back_left"] = cube.down[last][0]+"_"+cube.back[last][last]+"_"+cube.left[last][0];

        return (orient in hmap) ? hmap[orient] : "???";
    }

    /**
     * Scan all the corners of a cube, then return a map of <string(orients), string(colors)>
     * @author: LucaGoubelle
     */
    scanCorners(cube){
        let hmap = {};
        hmap["up_front_right"] = this.scanCorner(cube, "up_front_right");
        hmap["up_front_left"] = this.scanCorner(cube, "up_front_left");
        hmap["up_back_left"] = this.scanCorner(cube, "up_back_left");
        hmap["up_back_right"] = this.scanCorner(cube, "up_back_right");
        
        hmap["down_front_left"] = this.scanCorner(cube, "down_front_left");
        hmap["down_front_right"] = this.scanCorner(cube, "down_front_right");
        hmap["down_back_right"] = this.scanCorner(cube, "down_back_right");
        hmap["down_back_left"] = this.scanCorner(cube, "down_back_left");
        return hmap;
    }
}

export default Cube2x2Scanner;
