import { useEffect, useMemo } from "react";
import debounce from "lodash.debounce";
import "../styles/SearchBar.css";

const SearchBar = ({ query, setQuery, type, setType, onSearch }) => {
  const debouncedSearch = useMemo(
    () =>
      debounce((value, entity) => {
        if (value.length >= 3) {
          onSearch(entity, value);
        }
      }, 500),
    [] // ✅ stable debounce
  );

  useEffect(() => {
    if (query.length < 3) {
      debouncedSearch.cancel();
      onSearch(null, null, true);
      return;
    }

    debouncedSearch(query, type);

    return () => debouncedSearch.cancel();
  }, [query, type, debouncedSearch, onSearch]);

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search GitHub..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <select
        value={type}
        onChange={(e) => {
          setType(e.target.value);
          onSearch(null, null, true);
        }}
      >
        <option value="users">Users</option>
        <option value="repositories">Repositories</option>
      </select>
    </div>
  );
};

export default SearchBar;
