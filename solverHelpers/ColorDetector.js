// @author: LucaGoubelle

class ColorDetector {
    
    detectColorOnFace(face, color){
        let result = [];
        let size = face.length;
        for(let i=0;i<size;i++){
            let row = [];
            for(let j=0;j<size;j++){
                let elem = (face[i][j]==color) ? 1 : 0 ;
                row.push(elem);
            }
            result.push(row);
        }
        return result;
    }

    detectColorsOnEdge(edge, colors){
        let results = edge.split('_');
        let cond1 = results.include(colors[0]);
        let cond2 = results.include(colors[1]);
        return cond1 && cond2;
    }

    detectColorsOnCorner(corner, colors){
        let results = corner.split('_');
        let cond1 = results.include(colors[0]);
        let cond2 = results.include(colors[1]);
        let cond3 = results.include(colors[2]);
        return cond1 && cond2 && cond3;
    }

}

export default ColorDetector;
