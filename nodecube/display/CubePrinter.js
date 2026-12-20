// @author: LucaGoubelle
import ANSI from './ansi.js';
import CubePrinterException from '../exceptions/CubePrinterException.js';

class CubePrinter {
    
    constructor(){
        this.dictColors = {
            green: ANSI.BG_GREEN+" "+ANSI.RESET,
            blue: ANSI.BG_BLUE+" "+ANSI.RESET,
            red: ANSI.BG_RED+" "+ANSI.RESET,
            orange: ANSI.BG_MAGENTA+" "+ANSI.RESET,
            yellow: ANSI.BG_YELLOW+" "+ANSI.RESET,
            white: ANSI.BG_WHITE+" "+ANSI.RESET
        };
    }

    _rowUpDown(row){
        let content = [];
        for(let i=0; i<row.length; i++)
            content.push(" ");
        for(let elem of row)
            content.push(this.dictColors[elem]);
        content.push("\n");
        return content.join("");
    }

    _rowLFRB(rowL, rowF, rowR, rowB){
        let content = [];
        for(let elem of rowL)
            content.push(this.dictColors[elem]);
        for(let elem of rowF)
            content.push(this.dictColors[elem]);
        for(let elem of rowR)
            content.push(this.dictColors[elem]);
        for(let elem of rowB)
            content.push(this.dictColors[elem]);
        content.push("\n");
        return content.join("");
    }

    /**
     * Print a rubiks cube in 2D context inside a console,
     * Throw a CubePrinterException if a bad cube object is passed in parametters
     */
    print(cube){
        try{
            let content = [];
            for(let i=0;i<cube.up.length; i++)
                content.push(this._rowUpDown(cube.up[i]));
            for(let i=0; i<cube.up.length; i++)
                content.push(this._rowLFRB(cube.left[i], cube.front[i], cube.right[i], cube.back[i]));
            for(let i=0;i<cube.up.length; i++)
                content.push(this._rowUpDown(cube.down[i]));
            console.log(content.join(""));
        } catch(err){
            console.error(err);
            throw new CubePrinterException("ERR: Something failed in CubePrinter.print(cube)...\n"+err.message);
        }
    }
    
}

export default CubePrinter;
