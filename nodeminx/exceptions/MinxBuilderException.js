
class MinxBuilderException extends Error {
    /** 
    * Exception to play during the instanciation of a Minxs object
    * @author: LucaGoubelle
    */
    constructor(){
        super("ERR: MinxBuilder wrong puzzleType arg...");
    }
}

export default MinxBuilderException;