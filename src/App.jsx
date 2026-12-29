
import './App.css'
import './NewYear.css';

import { useLayoutEffect } from 'react'
import useNewYearTheme from './useNewYearTheme'
import Fireworks from "./components/Fireworks";
import NewYear from "./components/NewYear";
import GrillAmbience from "./components/GrillAmbience";

import { Link, useNavigate, useLocation } from "react-router-dom";
import SpareRibs from "./pages/SpareRibs";
import StLouisCherryColaRibs from "./pages/StLouisCherryColaRibs";
import PecanSmokedBirriaPulledPork from "./pages/PecanSmokedBirriaPulledPork";
import CheesySausagePotatoes from "./pages/CheesySausagePotatoes";
import CheesyBeefRice from "./pages/CheesyBeefRice";
import SouthernCheesyCottagePie from "./pages/SouthernCheesyCottagePie";
import KoreanBeefBowl from "./pages/KoreanBeefBowl";
import MexicanPizza from "./pages/MexicanPizza";
import Esquites from "./pages/Esquites";
import BirdDogSelectReserve from "./pages/BirdDogSelectReserve";
import PenelopeBarrelStrength from "./pages/PenelopeBarrelStrength";
import FlightLQRHouse from "./pages/FlightLQRHouse";
import EagleRare10 from "./pages/EagleRare10";
import GreenRiverWheated from "./pages/GreenRiverWheated";
import Footer from "./components/Footer";
import CollectionPage from "./components/CollectionPage";
import About from "./pages/About";
import { birriaPulledPork, recipes, southernCheesyCottagePie } from "./data/recipes";
import { bourbonReviews } from "./data/bourbonReviews";
import RecipeHeader from "./components/RecipeHeader";
import ContentWithReactions from "./components/ContentWithReactions";

// Automatically find the newest published recipe in a collection.
const getLatestRecipe = (category) => {
  return recipes
    .filter((recipe) => recipe.category === category)
    .sort((a, b) => b.publishOrder - a.publishOrder)[0];
};

const latestSmokehouseRecipe = getLatestRecipe("smokehouse");
const latestKitchenRecipe = getLatestRecipe("kitchen");
// Automatically find the newest published bourbon review.
const latestBourbonReview = [...bourbonReviews].sort(
  (a, b) => b.publishOrder - a.publishOrder
)[0];
function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();


  const collections = {
    smokehouse: {
      title: "The Smokehouse",
      description:
        "Real backyard BBQ, smoked low and slow. Browse the cooks, recipes, and lessons learned around the pit.",
      items: recipes.filter(
        (recipe) => recipe.category === "smokehouse"
      ),
    },

    kitchen: {
      title: "The Kitchen",
      description:
        "Easy, affordable, and delicious meals for the whole family. Welcome to the Pit & Pour digital cookbook.",
      items: recipes.filter(
        (recipe) => recipe.category === "kitchen"
      ),
    },

    "weekend-pour": {
  title: "The Weekend Pour",
  description:
    "A casual look at bourbon, from the first aroma to the final sip. Real bottles, real tasting notes, and personal reviews.",
  items: bourbonReviews,
},
  };

  // About page
  if (location.pathname === "/about") {
    return (
      <>
        <div className="about-back-container">
          <button
            type="button"
            className="recipe-button recipe-back-button"
            onClick={() => {
              navigate("/");
              window.scrollTo(0, 0);
            }}
          >
            ← Back to Pit &amp; Pour
          </button>
        </div>

        <About />
        <Footer />
      </>
    );
  }

  // Collection pages
  const collectionKey =
    location.pathname === "/kitchen"
      ? "kitchen"
      : location.pathname === "/smokehouse"
      ? "smokehouse"
      : location.pathname === "/weekend-pour"
      ? "weekend-pour"
      : null;

  if (collectionKey && collections[collectionKey]) {
    const collection = collections[collectionKey];

    return (
      <div>
        <CollectionPage
          title={collection.title}
          description={collection.description}
          items={collection.items}
          onBack={() => {
            navigate("/");
            window.scrollTo(0, 0);
          }}
          onSelect={(id) => {
            if (id === birriaPulledPork.id) {
              navigate(birriaPulledPork.url);
              window.scrollTo(0, 0);
            }

            if (id === "spare-ribs") {
              navigate("/smokehouse/spare-ribs");
              window.scrollTo(0, 0);
            }

            if (id === "st-louis-cherry-cola-spare-ribs") {
              navigate("/smokehouse/st-louis-cherry-cola-spare-ribs");
              window.scrollTo(0, 0);
            }

            if (id === southernCheesyCottagePie.id) {
              navigate(southernCheesyCottagePie.url);
              window.scrollTo(0, 0);
            }

            if (id === "cheesy-sausage-potatoes") {
              navigate("/kitchen/cheesy-sausage-potatoes");
              window.scrollTo(0, 0);
            }

            if (id === "cheesy-beef-rice") {
              navigate("/kitchen/cheesy-beef-rice");
              window.scrollTo(0, 0);
            }
            if (id === "korean-beef-bowl") {
  navigate("/kitchen/korean-beef-bowl");
  window.scrollTo(0, 0);
}

if (id === "mexican-pizza") {
  navigate("/kitchen/mexican-pizza");
  window.scrollTo(0, 0);
}

if (id === "esquites") {
  navigate("/kitchen/esquites");
  window.scrollTo(0, 0);
}


            const review = bourbonReviews.find((item) => item.id === id);
            if (review) {
              navigate(review.url);
              window.scrollTo(0, 0);
            }
          }}
        />
        <Footer />
      </div>
    );
  }
if (
  location.pathname ===
  "/weekend-pour/penelope-barrel-strength"
) {
  return (
    <div>
      <div
        className="recipe-page-container"
        style={{
          paddingTop: "30px",
          paddingBottom: "0",
        }}
      >
        <button
          type="button"
          className="recipe-button recipe-back-button"
          onClick={() => {
            navigate("/weekend-pour");
            window.scrollTo(0, 0);
          }}
        >
          ← Back to The Weekend Pour
        </button>
      </div>

      <PenelopeBarrelStrength />
      <Footer />
    </div>
  );
}
  // Bourbon review page
  if (
    location.pathname ===
    "/weekend-pour/bird-dog-select-reserve"
  ) {
    return (
      <div>
        <div
          className="recipe-page-container"
          style={{
            paddingTop: "30px",
            paddingBottom: "0",
          }}
        >
          <button
            type="button"
            className="recipe-button recipe-back-button"
            onClick={() => {
              navigate("/weekend-pour");
              window.scrollTo(0, 0);
            }}
          >
            ← Back to The Weekend Pour
          </button>
        </div>
  <BirdDogSelectReserve />
        <Footer />
      </div>
    );
  }

  // Cheesy Sausage & Potatoes recipe
  if (
    location.pathname ===
    "/kitchen/cheesy-sausage-potatoes"
  ) {
    return (
      <div className="recipe-page">
        <div className="recipe-page-container">
          <RecipeHeader />
          <button
            type="button"
            className="recipe-button recipe-back-button"
            onClick={() => {
              navigate("/kitchen");
              window.scrollTo(0, 0);
            }}
          >
            ← Back to The Kitchen
          </button>

          <ContentWithReactions>
            <CheesySausagePotatoes />
          </ContentWithReactions>
        </div>
        <Footer />
      </div>
    );
  }

  const BourbonReview = {
    "/weekend-pour/eagle-rare-10-year": EagleRare10,
    "/weekend-pour/flight-lqr-house": FlightLQRHouse,
    "/weekend-pour/green-river-wheated": GreenRiverWheated,
  }[location.pathname];

  if (BourbonReview) {
    return (
      <div>
        <div
          className="recipe-page-container"
          style={{
            paddingTop: "30px",
            paddingBottom: "0",
          }}
        >
          <button
            type="button"
            className="recipe-button recipe-back-button"
            onClick={() => {
              navigate("/weekend-pour");
              window.scrollTo(0, 0);
            }}
          >
            ← Back to The Weekend Pour
          </button>
        </div>

        <BourbonReview />
        <Footer />
      </div>
    );
  }

  // Cheesy Beef & Rice recipe
  if (
    location.pathname ===
    "/kitchen/cheesy-beef-rice"
  ) {
    return (
      <div className="recipe-page">
        <div className="recipe-page-container">
          <RecipeHeader />
          <button
            type="button"
            className="recipe-button recipe-back-button"
            onClick={() => {
              navigate("/kitchen");
              window.scrollTo(0, 0);
            }}
          >
            ← Back to The Kitchen
          </button>

          <ContentWithReactions>
            <CheesyBeefRice />
          </ContentWithReactions>
        </div>
        <Footer />
      </div>
    );
  }

  // Southern Cheesy Cottage Pie recipe
  if (location.pathname === southernCheesyCottagePie.url) {
    return (
      <div className="recipe-page">
        <div className="recipe-page-container">
          <RecipeHeader />
          <button
            type="button"
            className="recipe-button recipe-back-button"
            onClick={() => {
              navigate("/kitchen");
              window.scrollTo(0, 0);
            }}
          >
            ← Back to The Kitchen
          </button>

          <ContentWithReactions>
            <SouthernCheesyCottagePie />
          </ContentWithReactions>
        </div>

        <Footer />
      </div>
    );
  }

  // Korean Beef Bowls recipe
  if (location.pathname === "/kitchen/korean-beef-bowl") {
    return (
      <div className="recipe-page">
        <div className="recipe-page-container">
          <RecipeHeader />
          <button
            type="button"
            className="recipe-button recipe-back-button"
            onClick={() => {
              navigate("/kitchen");
              window.scrollTo(0, 0);
            }}
          >
            ← Back to The Kitchen
          </button>

          <ContentWithReactions>
            <KoreanBeefBowl />
          </ContentWithReactions>
        </div>

        <Footer />
      </div>
    );
  }

  // Mexican Pizza recipe
  if (location.pathname === "/kitchen/mexican-pizza") {
    return (
      <div className="recipe-page">
        <div className="recipe-page-container">
          <RecipeHeader />

          <button
            type="button"
            className="recipe-button recipe-back-button"
            onClick={() => {
              navigate("/kitchen");
              window.scrollTo(0, 0);
            }}
          >
            ← Back to The Kitchen
          </button>

          <ContentWithReactions>
            <MexicanPizza />
          </ContentWithReactions>
        </div>

        <Footer />
      </div>
    );
  }

  // Homemade Esquites recipe
  if (location.pathname === "/kitchen/esquites") {
    return (
      <div className="recipe-page">
        <div className="recipe-page-container">
          <RecipeHeader />

          <button
            type="button"
            className="recipe-button recipe-back-button"
            onClick={() => {
              navigate("/kitchen");
              window.scrollTo(0, 0);
            }}
          >
            ← Back to The Kitchen
          </button>

          <ContentWithReactions>
            <Esquites />
          </ContentWithReactions>
        </div>

        <Footer />
      </div>
    );
  }

  const SmokehouseRecipe = {
    [birriaPulledPork.url]: PecanSmokedBirriaPulledPork,
    "/smokehouse/st-louis-cherry-cola-spare-ribs": StLouisCherryColaRibs,
  }[location.pathname];

  if (SmokehouseRecipe) {
    return (
      <div className="recipe-page">
        <div className="recipe-page-container">
          <RecipeHeader />
          <button
            type="button"
            className="recipe-button recipe-back-button"
            onClick={() => {
              navigate("/smokehouse");
              window.scrollTo(0, 0);
            }}
          >
            ← Back to The Smokehouse
          </button>

          <ContentWithReactions>
            <SmokehouseRecipe />
          </ContentWithReactions>
        </div>
        <Footer />
      </div>
    );
  }

  // Backyard Smoked Spare Ribs recipe
  if (location.pathname === "/smokehouse/spare-ribs") {
    return (
      <div className="recipe-page">
        <div className="recipe-page-container">
          <RecipeHeader />
          <button
            type="button"
            className="recipe-button recipe-back-button"
            onClick={() => {
              navigate("/smokehouse");
              window.scrollTo(0, 0);
            }}
          >
            ← Back to The Smokehouse
          </button>
<ContentWithReactions>
            <SpareRibs />
          </ContentWithReactions>
        </div>
        <Footer />
      </div>
    );
  }

  // Homepage
  return (
    <>
      <header className="site-header">
        <div className="header-container">
          <a href="#home" className="site-name">
            PIT <span>&amp;</span> POUR
          </a>

          <nav
            className="main-nav"
            aria-label="Main navigation"
          >
            <a href="#home">Home</a>
            <a href="#smokehouse">The Smokehouse</a>
            <a href="#kitchen">The Kitchen</a>
            <a href="#weekend-pour">The Weekend Pour</a>

            <button
              type="button"
              className="nav-link-button"
              onClick={() => {
                navigate("/about");
                window.scrollTo(0, 0);
              }}
            >
              About
            </button>
          </nav>

          <div className="header-grill-ambience">
            <GrillAmbience />
          </div>
        </div>
      </header>

      <main id="home" className="welcome">
        <div className="welcome-content">
          <NewYear home />

          <p className="tagline">
            Smoke Has a Story. So Does Every Pour.
          </p>

          <p className="description">
            From the backyard smoker to the family
            dinner table, with a little bourbon
            along the way.
          </p>

          <div className="welcome-links">
            <a href="#smokehouse">The Smokehouse</a>
            <a href="#kitchen">The Kitchen</a>
            <a href="#weekend-pour">
              The Weekend Pour
            </a>
          </div>

          <p className="coming-soon">
            Something delicious is cooking...
          </p>
        </div>
      </main>

      <section className="homepage-sections">
        <div className="sections-container">
          <p className="section-eyebrow">
            EXPLORE PIT &amp; POUR
          </p>

          <h2>
            There's Always Something Cooking
          </h2>

          <p className="sections-intro">
            Whether it's a long day at the smoker,
            a quick family dinner, or a relaxing
            weekend pour, there's always something
            worth sharing.
          </p>

          <div className="feature-grid">
            {/* THE SMOKEHOUSE */}
            <article
              id="smokehouse"
              className="feature-card"
            >
              <img
                src={
                  latestSmokehouseRecipe?.image ||
                  "/images/food/spare-ribs-after.jpeg"
                }
                alt={
                  latestSmokehouseRecipe?.title ||
                  "The Smokehouse"
                }
                className={latestSmokehouseRecipe?.uncroppedImage
                  ? "feature-photo uncropped-recipe-thumbnail"
                  : "feature-photo"}
              />

              <h3>The Smokehouse</h3>

              <p>
                Real backyard BBQ, smoking
                techniques, recipes, and lessons
                learned around the pit.
              </p>

              <span>BBQ &amp; Smoking</span>

              <button
                type="button"
                className="recipe-button"
                onClick={() => {
                  navigate("/smokehouse");
                  window.scrollTo(0, 0);
                }}
              >
                View Recipes →
              </button>
            </article>

            {/* THE KITCHEN */}
            <article
              id="kitchen"
              className="feature-card"
            >
              <img
                src={
                  latestKitchenRecipe?.image ||
                  "/images/food/cheesy-potatoes-sausage.jpeg"
                }
                alt={
                  latestKitchenRecipe?.title ||
                  "The Kitchen"
                }
                className={latestKitchenRecipe?.uncroppedImage
                  ? "feature-photo uncropped-recipe-thumbnail"
                  : "feature-photo"}
              />

              <h3>The Kitchen</h3>

              <p>
                Easy, affordable, and delicious
                meals for the whole family.
                Explore the Pit &amp; Pour cookbook.
              </p>

              <span>Recipes &amp; Cooking</span>

              <button
                type="button"
                className="recipe-button"
                onClick={() => {
                  navigate("/kitchen");
                  window.scrollTo(0, 0);
                }}
              >
                View Recipes →
              </button>
            </article>

            {/* THE WEEKEND POUR */}
            <article
              id="weekend-pour"
              className="feature-card"
            >
              <Link
                to={latestBourbonReview?.url || "/weekend-pour"}
                onClick={() => window.scrollTo(0, 0)}
              >
                <img
                  src={latestBourbonReview?.image || "/images/bourbon/birddog-bourbon.jpeg"}
                  alt={latestBourbonReview?.title || "The Weekend Pour"}
                  className="feature-photo"
                />
              </Link>

              <h3>The Weekend Pour</h3>

              <p>
                Real bottles, real tasting notes,
                and real honest reviews.
              </p>

              <span>Bourbon Reviews</span>

              <button
                type="button"
                className="recipe-button"
                onClick={() => {
                  navigate("/weekend-pour");
                  window.scrollTo(0, 0);
                }}
              >
                View Reviews →
              </button>
            </article>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

function App() {
  const seasonal = useNewYearTheme()
  useLayoutEffect(() => {
    document.body.classList.toggle('new-year', seasonal)
    return () => document.body.classList.remove('new-year')
  }, [seasonal])

  return (
    <>
      <AppContent />
      {seasonal && <Fireworks />}
    </>
  );
}



export default App;
