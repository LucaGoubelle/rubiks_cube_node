import KilominxBuilder from './builders/KilominxBuilder.js';
import MegaminxBuilder from './builders/MegaminxBuilder.js';
import MinxBuilderException from '../exceptions/MinxBuilderException.js';

/**
 * An implementation of a data model (Minxs) factory.
 * Provide a full puzzle for each type of puzzle (string) in parametter
 * @author: LucaGoubelle
 */
class MinxFactory {

    constructor(){
        this.kiloBuilder = new KilominxBuilder();
        this.megaBuilder = new MegaminxBuilder();
    }    

    /**
     * Create a puzzle with the puzzleType string argument,
     * create a megaminx by default, Throw an MinxBuilderException 
     * if param puzzleType is not a string
     * @author: LucaGoubelle
     */
    make(puzzleType){
        try{
            switch(puzzleType){
                case "kilominx": return this.kiloBuilder.build();
                case "megaminx": return this.megaBuilder.build();
                default: return this.megaBuilder.build();
            }
        } catch(error){
            throw new MinxBuilderException();
        }
    }
}

export default MinxFactory;