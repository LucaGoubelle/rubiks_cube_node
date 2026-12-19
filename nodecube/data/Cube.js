
class Cube {
    /**
     * A cube object where attributes are the 6 named faces.
     * Faces are Array of Array of string representing hexcolors (ex: #ffffff).
     * @Author LucaGoubelle
     */
    constructor(back, up, front, left, right, down){
        this.back = back;
        this.up = up;
        this.front = front;
        this.left = left;
        this.right = right;
        this.down = down;
    }
}

export default Cube;
