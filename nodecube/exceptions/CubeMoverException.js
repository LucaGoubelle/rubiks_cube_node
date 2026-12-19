
class CubeMoverException extends Error {
    /** 
    * Exception to play during rubiks cube object rotating
    * if something went wrong. 
    * @author: LucaGoubelle
    */
    constructor(){
        super("ERR: CubeMover bad input for cube / mv(s)...")
    }
}

export default CubeMoverException;