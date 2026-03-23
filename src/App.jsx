import { useState } from "react"; 
import FoodList from "./components/FoodList";
import Cart from "./components/Cart";
import Navbar from "./components/Navbar";


function App(){


// static food list 
const foods =[{
  id:1,
  name:"Burger",
  price:120
},
{
  id:2,
  name:"Pizza",
  price:399
},
{ 
  id:3,
  name:"Coffee",
  price: 300
},
{
  id:4,
  name:"Panner kadhai",
  price:299
}
];
const [ cart, setCart] = useState([]);
function addToCart(food){
  setCart([...cart, food]);

}


return (
  <div>
    <Navbar/>
    <h1>Menu  </h1>
    <FoodList foods={foods} addToCart={addToCart}/>
    <Cart cart={cart}/>
  </div>
);

}

export default App;