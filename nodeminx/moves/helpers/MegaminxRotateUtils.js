// @author: LucaGoubelle

class MegaminxRotateUtils {
    genEmptyFace(){
        let face = [];
        let row1 = ["","","","","", "","","","",""];
        let row2 = [""];
        face.push(row1);
        face.push(row2);
        return face;
    }

    rotate(face){
        let newFace = this.genEmptyFace();

        newFace[0][0] = face[0][8];
        newFace[0][1] = face[0][9];
        newFace[0][2] = face[0][0];
        newFace[0][3] = face[0][1];
        newFace[0][4] = face[0][2];

        newFace[0][5] = face[0][3];
        newFace[0][6] = face[0][4];
        newFace[0][7] = face[0][5];
        newFace[0][8] = face[0][6];
        newFace[0][9] = face[0][7];

        newFace[1][0] = face[1][0];

        return newFace;
    }

    rotateAsync(face){
        let newFace = this.genEmptyFace();

        newFace[0][0] = face[0][2];
        newFace[0][1] = face[0][3];
        newFace[0][2] = face[0][4];
        newFace[0][3] = face[0][5];
        newFace[0][4] = face[0][6];

        newFace[0][5] = face[0][7];
        newFace[0][6] = face[0][8];
        newFace[0][7] = face[0][9];
        newFace[0][8] = face[0][0];
        newFace[0][9] = face[0][1];

        newFace[1][0] = face[1][0];

        return newFace; 
    }

    rotateTwice(face){
        for(let i=0;i<2;i++)
            face = this.rotate(face);
        return face;
    }

    rotateThree(face){
        for(let i=0;i<3;i++)
            face = this.rotate(face);
        return face;
    }

    rotateTwiceAsync(face){
        for(let i=0;i<2;i++)
            face = this.rotateAsync(face);
        return face;
    }

    rotateThreeAsync(face){
        for(let i=0;i<3;i++)
            face = this.rotateAsync(face);
        return face;
    }

    transfert(face, newFace){
        for(let i=0;i<face[0].length;i++)
            face[0][i] = (newFace[0][i]!="") ? newFace[0][i] : face[0][i];
        face[1][0] = (newFace[1][0]!="") ? newFace[1][0] : face[1][0];
        return face;
    }
}

export default MegaminxRotateUtils;
