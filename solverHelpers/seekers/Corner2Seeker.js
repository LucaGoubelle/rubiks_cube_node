import Cube2x2Scanner from "../scanners/Cube2x2Scanner";

class Corner2Seeker {

    constructor(){
        this.scanner = new Cube2x2Scanner();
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

export default Corner2Seeker;