// @author: LucaGoubelle
import MegaminxScanner from "./MegaminxScanner.js";

class MegaminxEdgeSeeker {

    constructor(){
        this.scanner = new MegaminxScanner();
    }

    /**
     * Seek for an edge on the minx puzzle
     *  based on posibilities (combinaison of colors)
     */
    seekEdge(minx, posibilities){
        let targetedOrient = "";
        let targetedColor = "";
        let edges = this.scanner.scanEdges(minx);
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

export default MegaminxEdgeSeeker;
