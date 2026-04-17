import recipes from "@/data/recipes";
import styles from "./page.module.css";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import Footer from "../../../components/Footer/Footer";
export default async function RecipeDetailPage({ params }) {
  const { slug } = await params;

  const recipe = recipes.find((r) => r.slug === slug);

  if (!recipe) {
    notFound();
  }

  return (
    <main className={styles.pageDetail}>
      <section className={styles.hero}>
        <div className={styles.overlay} />
        <Link href="/">
          <div className={styles.logo}>LES PETITS PLATS ®</div>
        </Link>
      </section>
      <section className={styles.container}>
        <div className={styles.imageWrapper}>
          <Image
            src={`/images/recipes/${recipe.image}`}
            alt={recipe.name}
            width={600}
            height={700}
            style={{ objectFit: "cover" }}
          />
        </div>

        <div className={styles.content}>
          <h1 className={styles.title}>{recipe.name}</h1>
          <h2 className={styles.titre2}>Temps de préparation :</h2>
          <div className={styles.time}>
             {recipe.time} min
          </div>

          <h2 className={styles.titre2}>Ingrédients</h2>
          <div className={styles.ingredients}>
            {recipe.ingredients.map((ing, index) => (
              <div key={index}>
                <p>{ing.ingredient}</p>
                <p className={styles.unit}>
                  {ing.quantity} {ing.unit}
                </p>
              </div>
            ))}
          </div>

          <h2 className={styles.titre2}>Ustensiles nécessaires</h2>
          <ul>
            {recipe.ustensils.map((u, i) => (
              <li key={i}>{u}</li>
            ))}
          </ul>
          <h2 className={styles.titre2}>Appareils nécessaires</h2>
          <ul>
            {recipe.appliance}
          </ul>
          <h2 className={styles.titre2}>Recette</h2>
          <p className={styles.description}>{recipe.description}</p>
        </div>
      </section>
      <Footer/>
    </main>
  );
}