// @author: LucaGoubelle
import CrownScanner from "../CrownScanner.js";
import CrownCaster from "../CrownCaster.js";

class OLLScanner {

    constructor(){
        this.scanner = new CrownScanner();
        this.caster = new CrownCaster();
    }

    /**
     * Scan the OLL (Orienting Last Layer) config, 
     * return a crown (array of str binary value) focused on yellow color
     */
    scanOLL(cube){
        let crown = this.scanner.scanCrown(cube);
        let result = this.caster.cast(crown);
        return result;
    }
}

export default OLLScanner;
