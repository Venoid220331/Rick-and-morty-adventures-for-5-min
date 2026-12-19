import { buildQuery } from "../utils/buildQuery.js";
const rickApi = "https://rickandmortyapi.com/api"

async function rickandmortyworld(name="", status="", page=1) {
    const url = rickApi + "/character?" + buildQuery({ name, status, page });

    console.log(url);
    
    const response = await fetch(url);
    //3 пункт_________________________________________
    if (response.status === 404) {
    return { results: [], info:{next:null,pages:0} };
    }
    //3 пункт__________________________________________
    if (!response.ok) {
            throw new Error("Failed to fetch "); 
    }
    return response.json();
}

export default rickandmortyworld