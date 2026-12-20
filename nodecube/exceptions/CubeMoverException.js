// @author: LucaGoubelle

class CubeMoverException extends Error {
    /** 
    * Exception to play during rubiks cube object rotating
    * if something went wrong.
    */
    constructor(message){
        super(message);
    }
}

export default CubeMoverException;
