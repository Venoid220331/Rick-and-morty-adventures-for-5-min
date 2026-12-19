import { formatStatus } from "../utils/formatStatus.js";

function CharacterCard({character}){
    return(
        <div>
            <img src={character.image} alt={character.name}></img>
            <h1>{character.name}</h1>
            <p >{formatStatus(character.status)}</p>        
            <p >{character.species}</p>
        
        </div>

    )
}

export default CharacterCard;