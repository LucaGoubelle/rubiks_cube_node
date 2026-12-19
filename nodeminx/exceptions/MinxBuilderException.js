// @author: LucaGoubelle

class MinxBuilderException extends Error {
    /** 
    * Exception to play during the instanciation of a Minxs object
    */
    constructor(){
        super("ERR: MinxBuilder wrong puzzleType arg...");
    }
}

export default MinxBuilderException;
