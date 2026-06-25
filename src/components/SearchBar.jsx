import { useState } from "react";

function SearchBar({ onSearch, isLoading }) {
    const [input, setInput] = useState("");

    const handleSearch = () => {
        if (input.trim()) {
            onSearch(input.trim());
        }
    };


const handleKeyDown = (e) => {
    if (e.key === "Enter") {
        handleSearch();
    }
};

return (
    <div className="search-container">
        <input
            type="text"
            placeholder="Enter a city name..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
        />
        <button onClick={handleSearch} disabled={isLoading}>
            {isLoading ? "Searching..." : "Search"}
        </button>
    </div>
);

}

export default SearchBar;