import MegaminxScanner from "./MegaminxScanner.js";

class MegaminxCornerSeeker {

    constructor(){
        this.scanner = new MegaminxScanner();
    }

    /**
     * Seek for a corner on the minx puzzle
     *  based on posibilities (combinaison of colors)
     * @author: LucaGoubelle
     */
    seekCorner(minx, posibilities){
        let targetedOrient = "";
        let targetedColors = "";
        let corners = this.scanner.scanCorners(minx);
        for(let key in corners){
            if(posibilities.includes(corners[key])){
                targetedOrient = key;
                targetedColors = corners[key];
                break;
            }
        }
        return targetedOrient+"::"+targetedColors;
    }
}

export default MegaminxCornerSeeker;