import { useRef, useState } from "react";
import { searchGithub } from "./api/githubApi";
import SearchBar from "./components/SearchBar"; 
import Grid from "./components/Grid";
import UserCard from "./components/UserCard";
import RepoCard from "./components/RepoCard";
import "./styles/App.css";

function App() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("users");
  const [data, setData] = useState([]);
  const [state, setState] = useState("initial");

  const lastSearchRef = useRef({ type: null, text: null });

  const handleSearch = async (entity, text, reset = false) => {
    if (reset) {
      setData([]);
      setState("initial");
      lastSearchRef.current = { type: null, text: null };
      return;
    }

    if (
      lastSearchRef.current.type === entity &&
      lastSearchRef.current.text === text
    ) {
      return;
    }

    try {
      setState("loading");
      const result = await searchGithub(entity, text);
      const items = result?.data?.items || [];
      setData(items);
      setState(items.length ? "success" : "empty");
      lastSearchRef.current = { type: entity, text };
    } catch {
      setState("error");
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <img src="/github-logo.svg" alt="GitHub" />
        <span>GitHub Searcher</span>
      </header>

      {/* Hero */}
      <div className={`hero ${state !== "initial" ? "compact" : ""}`}>
        <h1>Search GitHub Users & Repositories</h1>
        <p>Fast. Cached. Friendly</p>

        <SearchBar
          query={query}
          setQuery={setQuery}
          type={type}
          setType={setType}
          onSearch={handleSearch}
        />
      </div>

      {/* States */}
      {state === "loading" && <p className="info">Loading...</p>}
      {state === "error" && <p className="error">Something went wrong</p>}
      {state === "empty" && <p className="info">No results found</p>}

      {state === "success" && (
        <Grid>
          {type === "users"
            ? data.map((u) => <UserCard key={u.id} user={u} />)
            : data.map((r) => <RepoCard key={r.id} repo={r} />)}
        </Grid>
      )}
    </div>
  );
}

export default App;
