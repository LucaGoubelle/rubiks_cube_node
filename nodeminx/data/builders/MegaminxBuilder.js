// @author: LucaGoubelle
import Megaminx from '../models/Megaminx.js';

/**
 * Implementation of Megaminx builder object,
 * generate a virgin puzzle (all clear)
 */
class MegaminxBuilder {

    _buildFace(elem){
        return [
            [ elem, elem, elem, elem, elem, elem, elem, elem, elem, elem ],
            [elem]
        ];
    }
    
    build(){
        return new Megaminx(
            this._buildFace("grey"),
            this._buildFace("magenta"),
            this._buildFace("lime"),
            this._buildFace("beige"),
            this._buildFace("blue"),
            this._buildFace("red"),
            this._buildFace("yellow"),
            this._buildFace("green"),
            this._buildFace("orange"),
            this._buildFace("cyan"),
            this._buildFace("purple"),
            this._buildFace("white")
        );
    }

}

export default MegaminxBuilder;
