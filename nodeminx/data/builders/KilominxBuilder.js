import Kilominx from '../models/Kilominx.js';

/**
 * Implementation of Kilominx builder object,
 * generate a virgin puzzle (all clear)
 * @author: LucaGoubelle
 */
class KilominxBuilder {

    _buildFace(elem){
        return [
            elem, elem, elem, elem, elem
        ];
    }

    build(){
        let up = this._buildFace("grey");
        let front = this._buildFace("magenta");
        let left = this._buildFace("lime");
        let right = this._buildFace("beige");
        let downLeft = this._buildFace("blue");
        let downRight = this._buildFace("red");
        let absLeft = this._buildFace("yellow");
        let absRight = this._buildFace("green");
        let backLeft = this._buildFace("orange");
        let backRight = this._buildFace("cyan");
        let back = this._buildFace("purple");
        let down = this._buildFace("white");

        return new Kilominx(
            up, front, left, right, downLeft, downRight, 
            absLeft, absRight, backLeft, backRight, back, down
        );
    }
}

export default KilominxBuilder;