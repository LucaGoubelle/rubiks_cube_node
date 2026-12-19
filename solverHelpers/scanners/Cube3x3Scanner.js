import Cube2x2Scanner from './Cube2x2Scanner.js';

class Cube3x3Scanner extends Cube2x2Scanner {

    /**
     * Scan a center on a 3x3 cube, return the string (color) of it
     * @author: LucaGoubelle 
    */
    scanCenter(cube, orient){
        let hmap = {};
        
        hmap["up"] = cube.up[1][1];
        hmap["front"] = cube.front[1][1];
        hmap["left"] = cube.left[1][1];
        hmap["right"] = cube.right[1][1];
        hmap["down"] = cube.down[1][1];
        hmap["back"] = cube.back[1][1];

        return (orient in hmap) ? hmap[orient] : "???";
    }

    /**
     * Scan an edge on a 3x3 cube, return the string (colors of edge) of it
     * @author: LucaGoubelle 
    */
    scanEdge(cube, orient){
        let hmap = {};
        let last = cube.front.length - 1;

        hmap["up_front"] = cube.up[last][1]+"_"+cube.front[0][1];
        hmap["up_left"] = cube.up[1][0]+"_"+cube.left[0][1];
        hmap["up_right"] = cube.up[1][last]+"_"+cube.right[0][1];
        hmap["up_back"] = cube.up[0][1]+"_"+cube.back[0][1];

        hmap["front_right"] = cube.front[1][last]+"_"+cube.right[1][0];
        hmap["front_left"] = cube.front[1][0]+"_"+cube.left[1][last];
        hmap["back_left"] = cube.back[1][last]+"_"+cube.left[1][0];
        hmap["back_right"] = cube.back[1][0]+"_"+cube.right[1][last];

        hmap["down_front"] = cube.down[0][1]+"_"+cube.front[last][1];
        hmap["down_left"] = cube.down[1][0]+"_"+cube.left[last][1];
        hmap["down_right"] = cube.down[1][last]+"_"+cube.right[last][1];
        hmap["down_back"] = cube.down[last][1]+"_"+cube.back[last][1];

        return (orient in hmap) ? hmap[orient] : "???";
    }

    /**
     * Scan all edges on a 3x3 cube, return a map <string(orients), string(colors)>
     * @author: LucaGoubelle 
    */
    scanEdges(cube){
        let hmap = {};
        hmap["up_front"] = this.scanEdge(cube, "up_front");
        hmap["up_left"] = this.scanEdge(cube, "up_left");
        hmap["up_right"] = this.scanEdge(cube, "up_right");
        hmap["up_back"] = this.scanEdge(cube, "up_back");
        
        hmap["front_left"] = this.scanEdge(cube, "front_left");
        hmap["front_right"] = this.scanEdge(cube, "front_right");
        hmap["back_left"] = this.scanEdge(cube, "back_left");
        hmap["back_right"] = this.scanEdge(cube, "back_right");

        hmap["down_front"] = this.scanEdge(cube, "down_front");
        hmap["down_left"] = this.scanEdge(cube, "down_left");
        hmap["down_right"] = this.scanEdge(cube, "down_right");
        hmap["down_back"] = this.scanEdge(cube, "down_back");
        return hmap;
    }

}

export default Cube3x3Scanner;