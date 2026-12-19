
class CubePrinterException extends Error {
    /** 
    * Exception to play during console printing of a rubiks cube object
    * when something went wrong
    * @author: LucaGoubelle
    */
    constructor(){
        super("ERR: CubePrinter wrong cube argument");
    }
}

export default CubePrinterException;
