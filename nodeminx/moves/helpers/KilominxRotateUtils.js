// @author: LucaGoubelle

class KilominxRotateUtils {
    genEmptyFace(){
        return ["","","","",""];
    }

    rotate(face){
        //todo: implement this
        return face;
    }

    rotateAsync(face){
        //todo: implement this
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
