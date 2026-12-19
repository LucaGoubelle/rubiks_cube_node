import {CubeBuilder, CubePrinter} from './nodecube/index.js';

console.log("Start NodeCube ");

let cubeBuilder = new CubeBuilder();
let cube = cubeBuilder.build(3);
let printer = new CubePrinter();
console.log(cube.front[0][0]);

console.log("\n-----------------------------------------\n");

printer.print(cube);
