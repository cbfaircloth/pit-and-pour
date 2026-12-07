
import { useEffect, useState } from "react";
import { formatSmokehouseRecipeLabel } from "../data/recipes";

export default function RecipeTemplate({
  category,
  smokehouse = false,
  title,
  introduction,
  photos = [],
  details = [],
  ingredients = [],
  ingredientGroups = [],
  steps = [],
  tipTitle = "A Little Tip From My Kitchen",
  tips = [],
  children,
  closingNote,
}) {
  const [enlargedPhoto, setEnlargedPhoto] = useState(null);

  useEffect(() => {
    if (!enlargedPhoto) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setEnlargedPhoto(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [enlargedPhoto]);

  return (
    <article className={smokehouse ? "recipe-content smokehouse-article" : "recipe-content"}>
      <p className={smokehouse ? "recipe-category article-category" : "recipe-category"}>{category}</p>

      <h1>{title}</h1>

      <button
        type="button"
        className="recipe-button print-recipe-button"
        onClick={() => window.print()}
      >
        🖨️ Print Recipe
      </button>

      <p className={smokehouse ? "recipe-intro article-intro" : "recipe-intro"}>{introduction}</p>

      {details.length > 0 && (
        <div className="recipe-info">
          {details.map(([label, value]) => (
            <div className="recipe-info-item" key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      )}

      {photos.length > 0 && (
        <section className="recipe-gallery kitchen-gallery">
          {photos.map((photo, index) => (
            <div className="recipe-gallery-item" key={photo.src}>
              <button
                type="button"
                className="kitchen-photo-button"
                onClick={() => setEnlargedPhoto(photo)}
                aria-label={`Enlarge photo of ${photo.alt || title}`}
              >
                <img src={photo.src} alt={photo.alt || title} loading="lazy" />
              </button>

              <div className="recipe-gallery-caption">
                <span>
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {photo.label || "FINISHED DISH"}
                </span>
                {photo.heading && <h3>{photo.heading}</h3>}
                {photo.description && <p>{photo.description}</p>}
              </div>
            </div>
          ))}
        </section>
      )}

      <section className={smokehouse ? "recipe-instructions recipe-details" : "recipe-instructions"}>
        <h2>What You'll Need</h2>

        {ingredientGroups.length > 0 ? (
          ingredientGroups.map(({ title, items }) => (
            <section key={title}>
              <h3>{title}</h3>
              <ul>
                {items.map((ingredient) => <li key={ingredient}>{ingredient}</li>)}
              </ul>
            </section>
          ))
        ) : (
          <ul>
            {ingredients.map((ingredient, index) => <li key={index}>{ingredient}</li>)}
          </ul>
        )}

        <h2>Let's Get Cooking</h2>

        <ol role={smokehouse ? "list" : undefined}>
          {steps.map(({ title, description }) => {
            const paragraphs = [description].flat();
            return (
              <li key={title}>
                <strong>{title}{smokehouse && "."}</strong>
                {smokehouse && <> {paragraphs.shift()}</>}
                {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </li>
            );
          })}
        </ol>

        {children}

        {tips.length > 0 && (
          <>
            <h2>{tipTitle}</h2>
            {tips.map((tip, index) => (
              <p key={index}>{tip}</p>
            ))}
          </>
        )}
        {closingNote && <p>{closingNote}</p>}
      </section>

      {enlargedPhoto && (
        <div
          className="bourbon-lightbox"
          role="presentation"
          onClick={() => setEnlargedPhoto(null)}
        >
          <div
            className="bourbon-lightbox-content"
            role="dialog"
            aria-modal="true"
            aria-label={`Enlarged ${title} photograph`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="bourbon-lightbox-close"
              onClick={() => setEnlargedPhoto(null)}
              aria-label="Close enlarged photograph"
            >
              ×
            </button>

            <img
              src={enlargedPhoto.src}
              alt={enlargedPhoto.alt || title}
            />
          </div>
        </div>
      )}
    </article>
  );
}

export function SmokehouseRecipe({ recipeNumber, ...props }) {
  return (
    <RecipeTemplate
      {...props}
      category={formatSmokehouseRecipeLabel(recipeNumber)}
      smokehouse
    />
  );
}
