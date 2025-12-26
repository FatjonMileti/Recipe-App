import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

function MealPage() {
  const { mealId } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`,
      );
      const mealData = await response.json();
      setMeal(mealData.meals[0]);
      setLoading(false);
    })();
  }, [mealId]);

  const getIngredients = () => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      if (!meal[`strIngredient${i}`]) {
        break
      }
      ingredients.push(`${meal[`strIngredient${i}`]} : ${meal[`strMeasure${i}`]}`)
    }
    return ingredients;
  }

  const getInstructions = () => {
    return meal.strInstructions.split('\r\n').filter(instruction => instruction)
  }

  if (loading) {
    return (
      <div className="loading">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="meal-details">
        <div className="image">
          <img src={meal.strMealThumb} alt={meal.strMeal} />
        </div>
        <div className="details">
          <h2>{meal.strMeal}</h2>
          <div className="pills">
            <div className="pill">{meal.strCategory}</div>
            {meal.strArea && <div className="pill">{meal.strArea}</div>}
            {meal.strYoutube && (
              <div className="pill watch-youtube-btn">
                <a href={meal.strYoutube} target="_blank">
                  Watch on YouTube
                </a>
              </div>
            )}
          </div>
          <div className="tabs">
            <div className="tab-headers">
              <div
                data-active={activeTab === 0}
                onClick={() => setActiveTab(0)}
                className="tab-header"
              >
                Ingredients
              </div>
              <div
                data-active={activeTab === 1}
                onClick={() => setActiveTab(1)}
                className="tab-header"
              >
                Instructions
              </div>
            </div>
            <div className="tab-body">
              {activeTab === 0 && (
                <ul>
                  {getIngredients().map((entry) => (
                    <li key={entry}>{entry}</li>
                  ))}
                </ul>
              )}
              {activeTab === 1 && (
                <ol>
                  {getInstructions().map((entry) => (
                    <li key={entry}>{entry}</li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default MealPage;
