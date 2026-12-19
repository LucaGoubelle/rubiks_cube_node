// @author: LucaGoubelle

/**
 * Standard + Advanced Algorithms for Rubiks Cube
 */
class CubeAlgorithms {
    // BASICS
    static SEXY_MOVES = "R U R' U'";
    static ELEVATOR = "R U R' U' R U R' U' R U R' U'";
    static THREE_MOVES = "R U R'";
    static EDGE_CONTROL = "R' F R F'";
    static LEFT_BELGIUM = "U' L' U L U F U' F'";
    static RIGHT_BELGIUM = "U R U' R' U' F' U F";
    static FRIENDS = "R U' L' U R' U' L U";

    // OLLs
    static SUNE_ORIENT = "R U R' U R U2 R'";
    static ANTISUNE_ORIENT = "R U2 R' U' R U' R'";
    static U_ORIENT = "R2 D R' U2 R D' R' U2 R'";
    static T_ORIENT = "Rw U R' U' L' U R U' x'";
    static L_ORIENT = "Lw' U R D' R' U' R D x'";
    static H_ORIENT = "F R U R' U' R U R' U' R U R' U' F'";
    static PI_ORIENT = "R U2 R2 U' R2 U' R2 U2 R";
    
    // PLLs
    static T_PERM = "R U R' U' R' F R2 U' R' U' R U R' F'";
    static J_PERM = "R U R' F' R U R' U' R' F R2 U' R' U'";
    static Y_PERM = "F R U' R' U' R U R' F' R U R' U' R' F R F'";
}

export default CubeAlgorithms;
