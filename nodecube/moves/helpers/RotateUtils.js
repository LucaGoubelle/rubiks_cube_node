// @author: LucaGoubelle

class RotateUtils {
    
    static genEmptyFace(size){
        let face = [];
        for(let i = 0; i < size; i++){
            let row = [];
            for(let j = 0; j < size; j++){
                row.push("");
            }
            face.push(row);
        }
        return face;
    }

    static copyFace(face){
        return JSON.parse(JSON.stringify(face));
    }

    static rotate(face){
        let size = face.length;
        let newFace = this.genEmptyFace(size);
        for(let i=0;i<size;i++){
            let cnt = size-1
            for(let j=0;j<size;j++){
                newFace[i][j] = face[cnt][i];
                cnt--;
            }
        }
        return newFace;
    }

    static rotateAsync(face){
        for(let i=0;i<3;i++)
            face = this.rotate(face);
        return face;
    }

    static rotateTwice(face){
        for(let i=0;i<2;i++)
            face = this.rotate(face);
        return face;
    }

    static transfert(face, newFace){
        let size = face.length;
        for(let i=0;i<size;i++)
            for(let j=0;j<size;j++)
                face[i][j] = (newFace[i][j]!="") ? newFace[i][j] : face[i][j];
        return face;
    }
}

export default RotateUtils;
