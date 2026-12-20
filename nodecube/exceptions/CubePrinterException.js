// @author: LucaGoubelle

class CubePrinterException extends Error {
    /** 
    * Exception to play during console printing of a rubiks cube object
    * when something went wrong
    */
    constructor(message){
        super(message);
    }
}

export default CubePrinterException;
