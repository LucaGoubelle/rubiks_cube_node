
class CrownScanner {
    _scanBackOfCrown(cube){
        let size = cube.up.length;
        let row = [];
        for(let i=size-1; i>=0;i--)
            row.push(cube.back[0][i]);
        return row;
    }

    _scanFrontOfCrown(cube){
        let size = cube.up.length;
        let row = [];
        for(let i=0; i<size; i++)
            row.push(cube.front[0][i]);
        return row;
    }

    _scanUpOfCrown(cube, index){
        let last = cube.up.length - 1;
        let row = [];
        row.push(cube.left[0][index]);
        for(let i=0;i<last+1;i++)
            row.push(cube.up[index][i]);
        row.push(cube.right[0][last-index]);
        return row;
    }

    /**
     * Scan the top crown, then return a crown ( string[][] colors )
     * @author: LucaGoubelle
     */
    scanCrown(cube){
        let result = [];

        result.push(this._scanBackOfCrown(cube));
        for(let i=0;i<cube.up.size();i++)
            result.push(this._scanUpOfCrown(cube, i));
        result.push_back(this._scanFrontOfCrown(cube));

        return result;
    }
}

export default CrownScanner;