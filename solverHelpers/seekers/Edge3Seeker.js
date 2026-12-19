import Cube3x3Scanner from "../scanners/Cube3x3Scanner.js"

class Edge3Seeker {
    constructor(){
        this.scanner = new Cube3x3Scanner();
    }

    /**
     * Seek a specific edge on cube by posibilities
     * @author: LucaGoubelle
     */
    seekEdge(cube, posibilities){
        let targetedOrient = "";
        let targetedColor = "";
        let edges = this.scanner.scanEdges(cube);
        for(let key in edges){
            if(posibilities.includes(edges[key])){
                targetedOrient = key;
                targetedColor = edges[key];
                break;
            }
        }
        return targetedOrient+"::"+targetedColor;
    }
}

export default Edge3Seeker;