import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const [categories, setCategories] = useState([]);
  const [meals, setMeals] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      setLoading(true);
      const response = await fetch(
        "https://www.themealdb.com/api/json/v1/1/categories.php",
      );
      const categoriesData = await response.json();
      setCategories(categoriesData.categories);
      setSelectedCategory(categoriesData.categories[0]);
      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    if (!selectedCategory) return;
    (async () => {
      setLoading(true);
      setMeals([]);
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${selectedCategory.strCategory}`,
      );
      const mealsData = await response.json();
      setMeals(mealsData.meals);
      setLoading(false);
    })();
  }, [selectedCategory]);

   const gotoRecipe = (id) => {
      navigate(`/meal/${id}`);
   }

  if (categories.length === 0 && loading) {
    return (
      <div className="loading">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="container homepage">
      <header>
        <h1>Discover your new favorite dish with our Tasty meals</h1>
        <p>Find recipes from all over the world</p>
      </header>

      <div className="categories">
        {categories.map((category) => (
          <button
            className={category === selectedCategory ? "active" : ""}
            onClick={() => setSelectedCategory(category)}
            key={category.idCategory}
          >
            {category.strCategory}
          </button>
        ))}
      </div>

      {meals?.length === 0 && loading && (
        <div className="loading">
          <div className="loader"></div>
        </div>
      )}

      <div className="meals">
        {meals?.map((meal) => (
          <div className="meal" key={meal.idMeal} onClick={() => gotoRecipe(meal.idMeal)}>
            <img src={meal.strMealThumb} alt={meal.strMeal} width={200}/>
            <h2>{meal.strMeal}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}
export default HomePage;
