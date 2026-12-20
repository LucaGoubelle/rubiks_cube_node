// @author: LucaGoubelle

class CubeBuilderException extends Error {
    /** 
    * Exception to play during the instanciation of a rubiks cube object
    */
    constructor(message){
        super(message);
    }
}

export default CubeBuilderException;
