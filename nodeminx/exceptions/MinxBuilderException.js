// @author: LucaGoubelle

class MinxBuilderException extends Error {
    /** 
    * Exception to play during the instanciation of a Minxs object
    */
    constructor(message="ERR: MinxBuilder wrong puzzleType arg..."){
        super(message);
    }
    
}

export default MinxBuilderException;
