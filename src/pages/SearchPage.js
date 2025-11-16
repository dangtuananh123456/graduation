// src/pages/SearchPage.js
import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { people } from "../data/people";

function normalize(str) {
  return str.toLowerCase().trim();
}

function SearchPage() {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const navigate = useNavigate();

  const filteredPeople = useMemo(() => {
    const q = normalize(query);
    if (!q) return [];
    return people.filter((p) => normalize(p.name).includes(q) || normalize(p.id1).includes(q));
  }, [query]);

  const handleSelect = (person) => {
    setQuery(person.name);
    navigate(`/card/${person.id}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const exactMatch = people.find(
      (p) => normalize(p.name) === normalize(query)
    );
    if (exactMatch) {
      navigate(`/card/${exactMatch.id}`);
    }
  };

  return (
    <div className="page page-search">
      <div className="search-card">
        <div className="search-header">
          <h1 className="title-gradient">Graduation Messages</h1>
          <p className="subtitle">
            Type your name to open your personalized graduation card 🎓
          </p>
        </div>

        <form onSubmit={handleSubmit} className="search-form">
          <label className="search-label">Search your name</label>
          <div className="search-input-wrapper">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 150)}
              className="search-input"
              placeholder="e.g. Alice Nguyen"
              autoComplete="off"
            />
          </div>

          {isFocused && filteredPeople.length > 0 && (
            <ul className="search-dropdown">
              {filteredPeople.map((person) => (
                <li
                  key={person.id}
                  className="search-dropdown-item"
                  onMouseDown={() => handleSelect(person)}
                >
                  {person.name}
                </li>
              ))}
            </ul>
          )}

          <button
            type="submit"
            className="primary-button"
            disabled={
              !people.some((p) => normalize(p.name) === normalize(query))
            }
          >
            Open my card
          </button>

          <p className="helper-text">
            You must select your exact name from the list to continue.
          </p>
        </form>
      </div>
    </div>
  );
}

export default SearchPage;
