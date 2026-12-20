// @author: LucaGoubelle
import KilominxAxisMoves from "./KilominxAxisMoves.js";
import KilominxULRFMoves from "./KilominxULRFMoves.js";
import KilominxScrambleMoves from "./KilominxScrambleMoves.js";
import MinxMoverException from "../../exceptions/MinxMoveException.js";

class KilominxMover {
    constructor(){
        this.axisMoves = new KilominxAxisMoves();
        this.moves = new KilominxULRFMoves();
        this.scrambleMoves = new KilominxScrambleMoves();
    }

    simpleMove(minx, mv){
        switch(mv){
            case "U": return this.moves.moveU(minx);
            case "L": return this.moves.moveL(minx);
            case "R": return this.moves.moveR(minx);
            case "F": return this.moves.moveF(minx);

            case "x": return this.axisMoves.moveX(minx);
            case "y": return this.axisMoves.moveY(minx);
            case "z": return this.axisMoves.moveZ(minx);

            case "D++": return this.scrambleMoves.moveDPP(minx);
            case "D--": return this.scrambleMoves.moveDMM(minx);
            case "R++": return this.scrambleMoves.moveRPP(minx);
            case "R--": return this.scrambleMoves.moveRMM(minx);

            default: return minx;
        }
    }

    multiMoves(minx, mvs){
        try{
            let mvsArr = mvs.split(" ");
            for(let mv of mvsArr)
                minx = this.simpleMove(minx, mv);
            return minx;
        } catch(err){
            console.error(err);
            throw new MinxMoverException(err.message);
        }
    }
}

export default KilominxMover;
