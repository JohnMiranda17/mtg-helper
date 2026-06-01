import { useState, useMemo } from "react";
import SearchBar from "./components/SearchBar";
import KeywordCard from "./components/KeywordCard";
import TurnGuide from "./components/TurnGuide";
import CardTypesGuide from "./components/CardTypesGuide";
import ConceptsGuide from "./components/ConceptsGuide";
import { keywords } from "./data/keywords";
import "./App.css";

const TOP_TABS = [
  { id: "search", label: "🔍 Keywords" },
  { id: "turns", label: "⏱ Turn Order" },
  { id: "cardtypes", label: "🃏 Card Types" },
  { id: "mana", label: "🎨 Mana Colors" },
  { id: "zones", label: "🗺 Zones" },
  { id: "stack", label: "📦 The Stack" },
  { id: "combat", label: "⚔️ Combat" },
  { id: "deckbuilding", label: "🏗 Deck Building" },
];

const CATEGORIES = [
  "All",
  "Evasion",
  "Combat Bonuses",
  "Protection",
  "Speed & Timing",
  "Activated Abilities",
  "Triggered Abilities",
  "Creature Roles",
  "Alternative Costs",
  "Tokens & Counters",
  "Mechanics",
  "Keyword Actions",
];

function normalize(str) {
  return str.toLowerCase().replace(/[^a-z0-9 ]/g, "");
}

export default function App() {
  const [tab, setTab] = useState("search");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = normalize(query);
    return keywords.filter((kw) => {
      const matchCat = category === "All" || kw.category === category;
      if (!q) return matchCat;
      return (
        matchCat &&
        (normalize(kw.name).includes(q) ||
          normalize(kw.description).includes(q) ||
          normalize(kw.reminder).includes(q) ||
          normalize(kw.category).includes(q) ||
          normalize(kw.type).includes(q) ||
          (kw.tip && normalize(kw.tip).includes(q)))
      );
    });
  }, [query, category]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="header-title-row">
            <span className="header-logo">🃏</span>
            <div>
              <h1 className="header-title">MTG Helper</h1>
              <p className="header-subtitle">
                Magic: The Gathering quick reference for beginners
              </p>
            </div>
          </div>
          <nav className="tab-bar">
            {TOP_TABS.map((t) => (
              <button
                key={t.id}
                className={`tab-btn ${tab === t.id ? "tab-active" : ""}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="app-main">
        {tab === "search" && (
          <div className="keywords-view">
            <SearchBar
              value={query}
              onChange={setQuery}
              resultCount={filtered.length}
            />

            <div className="category-filters">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  className={`cat-btn ${category === cat ? "cat-active" : ""}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {filtered.length === 0 ? (
              <div className="empty-state">
                <p>No keywords match your search.</p>
                <p className="empty-hint">
                  Try searching for "flying", "trample", "exile", or a category
                  name.
                </p>
              </div>
            ) : (
              <div className="keywords-list">
                {filtered.map((kw) => (
                  <KeywordCard key={kw.name} keyword={kw} />
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "turns" && (
          <div className="guide-view">
            <div className="guide-header">
              <h2>Turn Order & Phases</h2>
              <p>
                Every Magic turn follows the same five phases in order. Click
                any step to learn more.
              </p>
            </div>
            <TurnGuide />
          </div>
        )}

        {tab === "cardtypes" && (
          <div className="guide-view">
            <div className="guide-header">
              <h2>Card Types</h2>
              <p>
                Every card has a type that determines what it is and how it
                works. Click any type to learn more.
              </p>
            </div>
            <CardTypesGuide />
          </div>
        )}

        {(tab === "mana" ||
          tab === "zones" ||
          tab === "stack" ||
          tab === "combat" ||
          tab === "deckbuilding") && (
          <div className="guide-view">
            <div className="guide-header">
              <h2>
                {tab === "mana" && "Mana Colors"}
                {tab === "zones" && "Game Zones"}
                {tab === "stack" && "The Stack & Priority"}
                {tab === "combat" && "Combat In Depth"}
                {tab === "deckbuilding" && "Deck Building Basics"}
              </h2>
            </div>
            <ConceptsGuide activeTab={tab} />
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>
          MTG Helper — fan-made beginner reference • Magic: The Gathering is ©
          Wizards of the Coast
        </p>
      </footer>
    </div>
  );
}
