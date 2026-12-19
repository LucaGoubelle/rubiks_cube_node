import KilominxMover from "./kilo/KilominxMover.js";
import MegaminxMover from "./mega/MegaminxMover.js";


class MoverFactory {

    /**
     * Make an instance of minx mover depending on puzzleType param
     * @author: LucaGoubelle 
     */
    make(puzzleType){
        switch(puzzleType){
            case "kilominx": return new KilominxMover();
            case "megaminx": return new MegaminxMover();
            default: return new MegaminxMover();
        }
    }
}

export default MoverFactory;