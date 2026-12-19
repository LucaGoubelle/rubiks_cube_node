// @author: LucaGoubelle
import RotateUtils from "./helpers/RotateUtils.js";

/**
 * Representing Axis moves of cube object (x, y, z),
 * a rotation of the full puzzle depending on the specified axis
 */
class AxisMoves {
    moveY(cube){
        cube.up = RotateUtils.rotate(cube.up);
        cube.down = RotateUtils.rotateAsync(cube.down);

        let newFront = RotateUtils.copyFace(cube.right);
        let newLeft = RotateUtils.copyFace(cube.front);
        let newRight = RotateUtils.copyFace(cube.back);
        let newBack = RotateUtils.copyFace(cube.left);

        cube.front = RotateUtils.transfert(cube.front, newFront);
        cube.left = RotateUtils.transfert(cube.left, newLeft);
        cube.right = RotateUtils.transfert(cube.right, newRight);
        cube.back = RotateUtils.transfert(cube.back, newBack);

        return cube;
    }

    moveYPrime(cube){
        for(let i=0;i<3;i++)
            cube = this.moveY(cube);
        return cube;
    }
    
    moveX(cube){
        cube.right = RotateUtils.rotate(cube.right);
        cube.left = RotateUtils.rotateAsync(cube.left);
        
        let newFront = RotateUtils.copyFace(cube.down);
        let newUp = RotateUtils.copyFace(cube.front);
        let newBack = RotateUtils.rotateTwice(RotateUtils.copyFace(cube.up));
        let newDown = RotateUtils.rotateTwice(RotateUtils.copyFace(cube.back));
        
        cube.front = RotateUtils.transfert(cube.front, newFront);
        cube.up = RotateUtils.transfert(cube.up, newUp);
        cube.back = RotateUtils.transfert(cube.back, newBack);
        cube.down = RotateUtils.transfert(cube.down, newDown);

        return cube;
    }

    moveXPrime(cube){
        for(let i=0;i<3;i++)
            cube = this.moveX(cube);
        return cube;
    }
    
    moveZ(cube){
        //todo: implement this method
        return cube;
    }

    moveZPrime(cube){
        for(let i=0;i<3;i++)
            cube = this.moveZ(cube);
        return cube;
    }
}

export default AxisMoves;
