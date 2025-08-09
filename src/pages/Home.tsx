import Sidebar from "../components/Sidebar";
import RecipeCard from "../components/RecipeCard";
import FilterPanel from "../components/filterPanel";

const Home = () => {
  return (
    <div className="flex bg-green-50 min-h-screen">
      <Sidebar />

      <main className="flex-grow p-8 space-y-8">
        {/* Search bar */}
        <input
          type="text"
          placeholder="What do you want to cook today?"
          className="w-full px-6 py-3 rounded-full border shadow-sm outline-green-400"
        />

        {/* Sections */}
        <section>
          <h2 className="text-2xl font-bold mb-4">Recommended Recipes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <RecipeCard title="Caesar Salad" time="20 min" rating={4.0} tag="Healthy" image="public/images/Caesar_salad.jpg" />
            <RecipeCard title="Garlic Salmon" time="35 min" rating={4.3} tag="Seafood" image="public/images/Garlic_salomon.jpg" />
            <RecipeCard title="Tomato Soup" time="55 min" rating={4.7} tag="Vegan" image="public/images/tomato_soup.jpg" />
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Trending Recipes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <RecipeCard title="Zucchini Lasagna" time="1 hr 35 min" rating={4.5} tag="Gluten Free" image="public/images/zucchini_lasagna.jpg" />
            <RecipeCard title="Keto Ice Cream" time="10 min" rating={4.2} tag="Dessert" image="public/images/keto_ice_cream.jpg" />
          </div>
        </section>
      </main>

      <FilterPanel />
    </div>
  );
};

export default Home;
