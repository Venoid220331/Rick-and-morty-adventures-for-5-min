function SearchBar({ value, onChange, onSearch, status, onStatusChange }){
    return(
    <div className="search">
            <input type="text" placeholder="Enter name" value={value} onChange={(e) => onChange(e.target.value)}onKeyDown={(e) => e.key === "Enter" && onSearch()}/>
            <button onClick={onSearch}>Find</button>
            <select value={status} onChange={(e) => onStatusChange(e.target.value)}>
                    <option value="">All</option>
                    <option value="Alive">Alive</option>
                    <option value="Dead">Ded</option>
                    <option value="unknown">Unknon</option>
            </select>
    </div>
    );
}

export default SearchBar;

