// @author: LucaGoubelle
import AxisMoves from "./AxisMoves.js";
import STDMoves from "./STDMoves.js";
import WMoves from "./WMoves.js";

import CubeMoverException from "../exceptions/CubeMoverException.js";

class Mover {
    constructor(){
        this.stdMoves = new STDMoves();
        this.axisMoves = new AxisMoves();
        this.wMoves = new WMoves();
    }

    /**
     * Turn the cube with a specific move from WCA Universal notation,
     * return the altered cube
     */
    simpleMove(cube, mv){
        try{
            switch(mv){
                case "U": return this.stdMoves.moveU(cube);
                case "U'": return this.stdMoves.moveUPrime(cube);
                case "Uw": return this.wMoves.moveUw(cube);
                case "D": return this.stdMoves.moveD(cube);
                case "D'": return this.stdMoves.moveDPrime(cube);
                case "Dw": return this.wMoves.moveDw(cube);
                case "F": return this.stdMoves.moveF(cube);
                case "F'": return this.stdMoves.moveFPrime(cube);
                case "Fw": return this.wMoves.moveFw(cube);
                case "L": return this.stdMoves.moveL(cube);
                case "L'": return this.stdMoves.moveLPrime(cube);
                case "Lw": return this.wMoves.moveLw(cube);
                case "R": return this.stdMoves.moveR(cube);
                case "R'": return this.stdMoves.moveRPrime(cube);
                case "Rw": return this.wMoves.moveRw(cube);
                case "y": return this.axisMoves.moveY(cube);
                case "x": return this.axisMoves.moveX(cube);
                case "z": return this.axisMoves.moveZ(cube);
                default: return cube;
            }
        } catch(err){
            console.error(err);
            throw new CubeMoverException("Err: Something failed in Mover.simpleMove(cube, mv)...\n"+err.message);
        }
    }

    /**
     * Turn the cube with multiple moves contained in string,
     * return the altered cube
     */
    multiMoves(cube, mvs){
        try {
            let moveArr = mvs.split(" ");
            for(let mv of moveArr)
                cube = this.simpleMove(cube, mv);
            return cube;
        } catch(err){
            console.error(err);
            throw new CubeMoverException("ERR: Something failed in Mover.multiMoves(cube, mvs)...\n"+err.message);
        }
        
    }
}

export default Mover;
