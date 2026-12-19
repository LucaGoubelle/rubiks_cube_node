import Minx from "./Minx.js";

/**
 * Implementation of Megaminx data object,
 * with all faces of the puzzle
 * @author: LucaGoubelle
 */
class Megaminx extends Minx {

    constructor(
        up, front, left, right, downLeft, downRight,
        absLeft, absRight, backLeft, backRight, back, down
    ){
        this.up = up;
        this.front = front;
        this.left = left;
        this.right = right;
        this.downLeft = downLeft;
        this.downRight = downRight;
        this.absLeft = absLeft;
        this.absRight = absRight;
        this.backLeft = backLeft;
        this.backRight = backRight;
        this.back = back;
        this.down = down;

    }
}

export default Megaminx;