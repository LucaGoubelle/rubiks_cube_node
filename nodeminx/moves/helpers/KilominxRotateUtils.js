// @author: LucaGoubelle

class KilominxRotateUtils {

    genEmptyFace(){
        return ["","","","",""];
    }

    rotate(face){
        let newFace = this.genEmptyFace();

        newFace[0] = face[4];
        newFace[1] = face[0];
        newFace[2] = face[1];
        newFace[3] = face[2];
        newFace[4] = face[3];

        return face;
    }

    rotateAsync(face){
        let newFace = this.genEmptyFace();

        newFace[0] = face[1];
        newFace[1] = face[2];
        newFace[2] = face[3];
        newFace[3] = face[4];
        newFace[4] = face[0];

        return face;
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
        for(let i=0;i<face.length;i++)
            face[i] = (newFace[i]!="") ? newFace[i] : face[i];
        return face;
    }
}

export default KilominxRotateUtils;
