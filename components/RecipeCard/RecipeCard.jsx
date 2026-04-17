import Image from "next/image";
import styles from "./RecipeCard.module.css";
import Link from "next/link";
export default function RecipeCard({ recipe }) {
  return (
    <Link href={`/recette/${recipe.slug}`}>
      <div className={styles.card}>
        <div className={styles.imgWrapper}>
          <Image
            src={`/images/recipes/${recipe.image}`}
            alt={recipe.name}
            fill
            style={{ objectFit: "cover" }}
          />
        </div>

        <div className={styles.content}>
          <h3>{recipe.name}</h3>
          <p className={styles.sectionTitle}>Recette</p>
          <p >{recipe.description.split(" ").slice(0, 30).join(" ") + "..."}</p>
          <p className={styles.sectionTitle}>Ingrédients</p>
          <ul>
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index}>
                <p>{ingredient.ingredient}</p>
                <p className={styles.quantity}>{ingredient.quantity ? ingredient.quantity : ""} <span>{ingredient.unit ? ingredient.unit : ""}</span></p>
              </li>
            ))}

          </ul>

          <div className={styles.meta}>
            <span>{recipe.time} min</span>
          </div>
        </div>
      </div>
    </Link>
  );
}