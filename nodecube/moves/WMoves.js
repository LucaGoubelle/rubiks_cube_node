// @author: LucaGoubelle

/**
 * Representing Wholes moves of cube object (Uw, Dw, Lw, Rw, Fw...),
 * a rotation of the specified face plus the number of layer involved.
 */
class WMoves {
    moveUw(cube, nbLayers=2){
        //todo: implement this method
        return cube;
    }
    
    moveUwPrime(cube, nbLayers=2){
        for(let i=0; i<3; i++)
            cube = this.moveUw(cube, nbLayers);
        return cube;
    }

    moveDw(cube, nbLayers=2){
        //todo: implement this method
        return cube;
    }
    
    moveDwPrime(cube, nbLayers=2){
        for(let i=0; i<3; i++)
            cube = this.moveDw(cube, nbLayers);
        return cube;
    }

    moveFw(cube, nbLayers=2){
        //todo: implement this method
        return cube;
    }
    
    moveFwPrime(cube, nbLayers=2){
        for(let i=0; i<3; i++)
            cube = this.moveFw(cube, nbLayers);
        return cube;
    }

    moveLw(cube, nbLayers=2){
        //todo: implement this method
        return cube;
    }
    
    moveLwPrime(cube, nbLayers=2){
        for(let i=0; i<3; i++)
            cube = this.moveLw(cube, nbLayers);
        return cube;
    }

    moveRw(cube, nbLayers=2){
        //todo: implement this method
        return cube;
    }
    
    moveRwPrime(cube, nbLayers=2){
        for(let i=0; i<3; i++)
            cube = this.moveRw(cube, nbLayers);
        return cube;
    }
}

export default WMoves;
