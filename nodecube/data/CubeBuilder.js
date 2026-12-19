import Cube from './Cube.js';
import CubeBuilderException from '../exceptions/CubeBuilderException.js';

class CubeBuilder {
    /**
     * Create a cube's face with face's size 
     * and containing element in param, return Array of Array of hex string
     * @Author LucaGoubelle
     */
    _createFace(size, elem){
        let face = [];
        for(let i = 0; i < size; i++){
            let row = [];
            for(let j = 0; j < size; j++){
                row.push(elem);
            }
            face.push(row);
        }
        return face;
    }

    /**
     * Build an instance of a virgin rubiks cube, which means
     * a full colored cube...
     * @Author LucaGoubelle
     */
    build(size){
        try{
            return new Cube(
                this._createFace(size, "green"),
                this._createFace(size, "yellow"),
                this._createFace(size, "blue"),
                this._createFace(size, "orange"),
                this._createFace(size, "red"),
                this._createFace(size, "white")
            );
        } catch(error){
            throw new CubeBuilderException();
        }
        
    }
}

export default CubeBuilder;