"use client";
import { useMemo, useState } from "react";
import type { BabyName } from "@/lib/types";
import { Icon } from "./icons";

const normalize = (value: string) => value.toLowerCase().normalize("NFKC");

export function BabyNameFinder({ names }: { names: BabyName[] }) {
  const [query, setQuery] = useState("");
  const [gender, setGender] = useState("all");
  const [letter, setLetter] = useState("");
  const items = useMemo(
    () =>
      names.filter(
        (name) =>
          (gender === "all" || name.gender === gender) &&
          (!letter || name.name.startsWith(letter)) &&
          normalize(`${name.name} ${name.devanagari} ${name.meaning}`).includes(
            normalize(query.trim()),
          ),
      ),
    [names, query, gender, letter],
  );
  const initials = [...new Set(names.map((name) => name.name[0]))].sort();
  function reset() {
    setQuery("");
    setGender("all");
    setLetter("");
  }
  return (
    <section className="baby-name-finder" aria-label="Baby names collection">
      <div className="tool-intro">
        <span className="eyebrow">A NAME TO GROW WITH</span>
        <h2>
          Find a name that <em>speaks to you.</em>
        </h2>
        <p>
          Browse names and their meanings. Use a starting letter, explore a
          theme, or simply follow your curiosity.
        </p>
      </div>
      <div className="name-search-controls">
        <div className="name-search-field">
          <label htmlFor="baby-name-search">
            Search names or meanings
          </label>
          <div className="search-form">
            <Icon name="search" size={18} />
            <input
              id="baby-name-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try a name, light, joy…"
              maxLength={100}
            />
          </div>
        </div>
        <div className="name-gender-filter">
          <label htmlFor="baby-name-gender">Names for</label>
          <div className="name-gender-control">
            <select
              id="baby-name-gender"
              value={gender}
              onChange={(event) => setGender(event.target.value)}
            >
              <option value="all">Everyone</option>
              <option value="boy">Boys</option>
              <option value="girl">Girls</option>
              <option value="unisex">Unisex</option>
            </select>
            <Icon name="down" size={16} />
          </div>
        </div>
      </div>
      <div
        className="name-initials"
        role="group"
        aria-label="Filter by starting letter"
      >
        <button
          type="button"
          aria-pressed={!letter}
          onClick={() => setLetter("")}
        >
          All
        </button>
        {initials.map((initial) => (
          <button
            type="button"
            key={initial}
            aria-pressed={letter === initial}
            onClick={() => setLetter(initial)}
          >
            {initial}
          </button>
        ))}
      </div>
      <p className="name-result-count" role="status">
        {items.length} name{items.length === 1 ? "" : "s"}
        {(query || letter || gender !== "all") && (
          <button type="button" onClick={reset}>
            Clear filters
          </button>
        )}
      </p>
      {items.length ? (
        <div className="baby-names-grid">
          {items.map((name) => (
            <article className="baby-name-card" key={name.id}>
              <span className="name-gender">
                {name.gender === "boy"
                  ? "Boy"
                  : name.gender === "girl"
                    ? "Girl"
                    : "Unisex"}
              </span>
              <h3>{name.name}</h3>
              <span className="name-devanagari" lang="hi">
                {name.devanagari}
              </span>
              <p>{name.meaning}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Icon name="heart" size={32} />
          <h3>A different beginning?</h3>
          <p>
            Try another meaning or letter, or clear the filters to see every
            name.
          </p>
          <button
            type="button"
            className="button button-outline"
            onClick={reset}
          >
            Show all names
          </button>
        </div>
      )}
      <p className="name-editorial-note">
        Meanings and spellings can vary across languages and family traditions.
        Sanskrit meanings are informed by the{" "}
        <a
          href="https://www.sanskrit-lexicon.uni-koeln.de/"
          className="text-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          Cologne Digital Sanskrit Dictionaries
        </a>
        . Personalised naming guidance can consider your preferences and the
        child’s birth details.
      </p>
    </section>
  );
}
