
class MinxMoverException extends Error {
    /** 
    * Exception to play during Minxs object rotating
    * if something went wrong. 
    * @author: LucaGoubelle
    */
    constructor(){
        super("ERR: MinxMover bad input for minx / mv(s)...")
    }
}

export default MinxMoverException;