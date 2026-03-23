import FoodCard from "./FoodCard";
import "../App.css"


function FoodList({foods, addToCart}){
    return(
        <div className="food-container">
            {foods.map((food)=>(
                <FoodCard
                key={food.id}
                food={food}
                addToCart={addToCart}
                />
            ))}
        </div>
    );
}

export default FoodList;