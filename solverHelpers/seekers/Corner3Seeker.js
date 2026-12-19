import Cube3x3Scanner from "../scanners/Cube3x3Scanner.js";

class Corner3Seeker {
    constructor(){
        this.scanner = new Cube3x3Scanner();
    }
    
    /**
     * Seek a specific corner on cube by posibilities
     * @author: LucaGoubelle
     */
    seekCorner(cube, posibilities){
        let targetedOrient = "";
        let targetedColors = "";
        let corners = this.scanner.scanCorners(cube);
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

export default Corner3Seeker;