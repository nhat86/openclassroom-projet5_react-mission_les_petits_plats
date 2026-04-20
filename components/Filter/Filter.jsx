"use client";
import { useState, useRef, useEffect } from "react";
import styles from "./Filter.module.css";
import recipes from "../../data/recipes";

function Dropdown({ placeholder, options, selected, onSelect, isOpen, onToggle, onClose}) {
  const [search, setSearch] = useState("");
  const ref = useRef(null);

  // Fermer si clic dehors
  useEffect(() => {
    const handler = (e) => {
      if (!ref.current?.contains(e.target)) onClose();
    };

    if (isOpen) document.addEventListener("mousedown", handler);

    return () => document.removeEventListener("mousedown", handler);
  }, [isOpen, onClose]);

  const filtered = options.filter((o) =>
    o.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (val) => {
    onSelect(val);
    onToggle(); 
    setSearch("");
  };

  return (
    <div className={`${styles.dropdown} ${isOpen ? styles.dropdownOpen : ""}`} ref={ref}>
      {/* Bouton principal */}
      <button className={styles.dropdownBtn} onClick={onToggle}>
        <span>{placeholder}</span>
        <span className={styles.arrow}>{isOpen ? "∧" : "∨"}</span>
      </button>

      {/* Panel ouvert */}
      {isOpen && (
        <div className={styles.dropdownBody}>
          <div className={styles.searchBox}>
            <input
              autoFocus
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button className={styles.clearSearch} onClick={() => setSearch("")}>✕</button>
            )}
            <span className={styles.searchIcon}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M544 513L397.2 364.2C417.2 336.3 429.1 302 429.1 265C429.1 171.9 354.4 96.1 262.6 96.1C170.7 96 96 171.8 96 264.9C96 358 170.7 433.8 262.5 433.8C302.3 433.8 338.8 419.6 367.5 395.9L513.5 544L544 513zM262.5 394.8C191.9 394.8 134.4 336.5 134.4 264.9C134.4 193.3 191.9 135 262.5 135C333.1 135 390.6 193.3 390.6 264.9C390.6 336.5 333.2 394.8 262.5 394.8z"/></svg>
            </span>
          </div>
          <ul>
            {filtered.map((opt) => (
              <li
                key={opt}
                className={opt === selected ? styles.active : ""}
                onClick={() => handleSelect(opt)}
              >
                {opt}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function Filters({
  selectedIngredient, setSelectedIngredient,
  selectedAppliance,  setSelectedAppliance,
  selectedUstensil,   setSelectedUstensil,
  filteredCount,
}) {
  const [openDropdown, setOpenDropdown] = useState(null);
  const ingredients = [...new Set(
    recipes.flatMap((r) => (r.ingredients || []).map((i) => i.ingredient))
  )];
  const appliances = [...new Set(recipes.map((r) => r.appliance).filter(Boolean))];
  const ustensils  = [...new Set(recipes.flatMap((r) => r.ustensils || []))];

  const activeTags = [
    selectedIngredient && { label: selectedIngredient, clear: () => setSelectedIngredient("") },
    selectedAppliance  && { label: selectedAppliance,  clear: () => setSelectedAppliance("") },
    selectedUstensil   && { label: selectedUstensil,   clear: () => setSelectedUstensil("") },
  ].filter(Boolean);//supprime toutes les valeurs “falsy” : false, null, undefined,0,"", etc.

  return (
    <div className={styles.wrapper}>
      <div className={styles.row}>
        <div className={styles.dropdowns}>
          <Dropdown
            id="ingredients"
            placeholder="Ingrédients"
            options={ingredients}
            selected={selectedIngredient}
            onSelect={setSelectedIngredient}
            isOpen={openDropdown === "ingredients"}
            onToggle={() => setOpenDropdown(openDropdown === "ingredients" ? null : "ingredients")}
            onClose={() => setOpenDropdown(null)}
          />
          <Dropdown
            id="appliances"
            placeholder="Appareils"
            options={appliances}
            selected={selectedAppliance}
            onSelect={setSelectedAppliance}
            isOpen={openDropdown === "appliances"}
            onToggle={() => setOpenDropdown(openDropdown === "appliances" ? null : "appliances")}
            onClose={() => setOpenDropdown(null)}
          />
          <Dropdown
            id="ustensils"
            placeholder="Ustensiles"
            options={ustensils}
            selected={selectedUstensil}
            onSelect={setSelectedUstensil}
            isOpen={openDropdown === "ustensils"}
            onToggle={() => setOpenDropdown(openDropdown === "ustensils" ? null : "ustensils")}
            onClose={() => setOpenDropdown(null)}
          />
        </div>
        <span className={styles.count}>{filteredCount} recettes</span>
      </div>

      {activeTags.length > 0 && (
        <div className={styles.tags}>
          {activeTags.map((tag) => (
            <span key={tag.label} className={styles.tag}>
              {tag.label}
              <button onClick={tag.clear}>✕</button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}