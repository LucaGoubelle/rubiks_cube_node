// @author: LucaGoubelle

class MinxMoverException extends Error {
    /** 
    * Exception to play during Minxs object rotating
    * if something went wrong.
    */
    constructor(message="ERR: MinxMover bad input for minx / mv(s)..."){
        super(message);
    }
}

export default MinxMoverException;
