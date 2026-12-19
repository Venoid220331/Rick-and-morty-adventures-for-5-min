import { useEffect, useState } from "react";
import rickandmortyworld from "../api/characters";
import CharacterCard from "./CharacterCard";
import SearchBar from "./SearchBar";
import Pagination from "./Pagination";

function CharacterList() {
    const [characters, setCharacters] = useState([]);
    const [inputValue, setInputValue] = useState("");
    const [query, setQuery] = useState("");
    const [status, setStatus] = useState("");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [retry, setRetry] = useState(0);

    useEffect(() => {
        setLoading(true);
        setError(null);

        rickandmortyworld(query, status, page)
            .then((char) => {
                setCharacters(char.results);
                setTotalPages(char.info.pages);
            })
            .catch(() => setError("Loading error"))
            .finally(() => setLoading(false));
    }, [query, status, page, retry]);

    function search() {
        setQuery(inputValue.trim());
        setPage(1);
    }

    function changeStatus(value) {
        setStatus(value);
        setPage(1);
    }

    return (
        <div>
            <SearchBar
                value={inputValue}
                onChange={setInputValue}
                onSearch={search}
                status={status}
                onStatusChange={changeStatus}
            />

            {loading && <p className="message" role="status">Loading...</p>}

            {error && (
                <div className="message" role="alert">
                    <p>{error}</p>
                    <button className="retry" onClick={() => setRetry(retry + 1)}>
                        Retry
                    </button>
                </div>
            )}

            {!loading && !error && characters.length === 0 && (
                <p className="message">Nothing found</p>
            )}

            {!loading && !error && (
                <div className="list">
                    {characters.map((c) => (
                        <CharacterCard key={c.id} character={c} />
                    ))}
                </div>
            )}

            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} loading={loading}/>
        </div>
    );
}

export default CharacterList;