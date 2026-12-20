// @author: LucaGoubelle
import MegaminxAxisMoves from "./MegaminxAxisMoves.js";
import MegaminxULRFMoves from "./MegaminxULRFMoves.js";
import MegaminxScrambleMoves from "./MegaminxScrambleMoves.js";
import MinxMoverException from "../../exceptions/MinxMoveException.js";


class MegaminxMover {
	constructor(){
		this.axisMoves = new MegaminxAxisMoves();
		this.axisMovesmoves = new MegaminxULRFMoves();
		this.scrambleMoves = new MegaminxScrambleMoves();
	}
	
	simpleMove(minx, mv){
		//todo: implement this
		switch(mv){
			case "U": return this.moves.moveU(minx);
			case "L": return this.moves.moveL(minx);
			case "R": return this.moves.moveR(minx);
			case "F": return this.moves.moveF(minx);
			
			case "x": return this.axisMoves.moveX(minx);
			case "x'": return this.axisMoves.moveXPrime(minx);
			case "y": return this.axisMoves.moveY(minx);
			case "y'": return this.axisMoves.moveYPrime(minx);
			case "z": return this.axisMoves.moveZ(minx);
			case "z'": return this.axisMoves.moveZPrime(minx);

			case "D++": return this.scrambleMoves.moveDPP(minx);
			case "D--": return this.scrambleMoves.moveDMM(minx);
			case "R++": return this.scrambleMoves.moveRPP(minx);
			case "R--": return this.scrambleMoves.moveRMM(minx);

			default: return minx;
		}
	}
	
	multiMoves(minx, mvs){
		try {
			let mvsArr = mvs.split(" ");
			for(let mv of mvsArr)
				minx = this.simpleMove(minx, mv);
			return minx;
		} catch (err) {
			console.error(err);
			throw new MinxMoverException(err.message);
		}
	}

}

export default MegaminxMover;
