
class CubeBuilderException extends Error {
    /** 
    * Exception to play during the instanciation of a rubiks cube object
    * @author: LucaGoubelle
    */
    constructor(){
        super("ERR: CubeBuilder wrong size argument");
    }
}

export default CubeBuilderException;