// @author: LucaGoubelle
import RotateUtils from "./helpers/RotateUtils.js";

/**
 * Representing Standards moves of cube object (U, D, L, R, F...),
 * a rotation of the specified face 
 */
class STDMoves {
    moveU(cube){
        //todo: implement this method
        return cube;
    }

    moveUPrime(cube){
        for(let i=0;i<3;i++)
            cube = this.moveU(cube);
        return cube;
    }

    moveD(cube){
        //todo: implement this method
        return cube;
    }

    moveDPrime(cube){
        for(let i=0;i<3;i++)
            cube = this.moveD(cube);
        return cube;
    }

    moveF(cube){
        //todo: implement this method
        return cube;
    }
    
    moveFPrime(cube){
        for(let i=0;i<3;i++)
            cube = this.moveF(cube);
        return cube;
    }

    moveL(cube){
        //todo: implement this method
        return cube;
    }

    moveLPrime(cube){
        for(let i=0;i<3;i++)
            cube = this.moveL(cube);
        return cube;
    }

    moveR(cube){
        //todo: implement this method
        return cube;
    }

    moveRPrime(cube){
        for(let i=0;i<3;i++)
            cube = this.moveR(cube);
        return cube;
    }
}

export default STDMoves;
