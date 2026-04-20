"use client";

import { useState, useEffect, useMemo } from "react";
import Hero from "@/components/Hero/Hero";
import Filter from "@/components/Filter/Filter";
import RecipeCard from "@/components/Recipecard/RecipeCard";
import recipes from "@/data/recipes";
import Footer from "@/components/Footer/Footer";

export default function HomePage() {
  const [query, setQuery] = useState("");

  const [selectedIngredient, setSelectedIngredient] = useState("");
  const [selectedAppliance, setSelectedAppliance] = useState("");
  const [selectedUstensil, setSelectedUstensil] = useState("");

  const [debouncedQuery, setDebouncedQuery] = useState("");

  // debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // normalisation: normalize("NFD") → sépare accents (é → e + accent)
  const normalize = (text) =>
    text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  const q = normalize(debouncedQuery.trim());
  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      //  SEARCH
      const matchesSearch =
        q.length < 3 ||
        (() => {
          const name = normalize(recipe.name);
          const description = normalize(recipe.description);
          const ingredients = recipe.ingredients
            .map((i) => normalize(i.ingredient))
            .join(" ");

          return `${name} ${description} ${ingredients}`.includes(q);
        })();
      const matchesTags =
        (!selectedIngredient ||
          recipe.ingredients.some(
            (i) => normalize(i.ingredient) === normalize(selectedIngredient)
          )) &&
        (!selectedAppliance ||
          normalize(recipe.appliance) === normalize(selectedAppliance)) &&
        (!selectedUstensil ||
          recipe.ustensils
            .map(normalize)
            .includes(normalize(selectedUstensil)));

      return matchesSearch && matchesTags;
    });
  }, [
    q,
    selectedIngredient,
    selectedAppliance,
    selectedUstensil,
  ]);

  const hasNoResults = q.length >= 3 && filteredRecipes.length === 0;

  return (
    <main className="homepage">
      <Hero query={query} setQuery={setQuery} />

      <section className="container">
        <Filter
          selectedIngredient={selectedIngredient}
          setSelectedIngredient={setSelectedIngredient}
          selectedAppliance={selectedAppliance}
          setSelectedAppliance={setSelectedAppliance}
          selectedUstensil={selectedUstensil}
          setSelectedUstensil={setSelectedUstensil}
          filteredCount={filteredRecipes.length}
        />

        <div className="cards">
          {hasNoResults && (
            <p>
              Aucune recette ne contient <strong> &quot;{q}&quot; </strong>.<br />
              Vous pouvez chercher « tarte aux pommes », « poisson », etc.
            </p>
          )}
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}