import "../App.css";
import FoodImage from "../assets/image.png"
import Logo from "../assets/logo.png"

function Navbar(cart){
    return(
        <div>
             <div className="wrapper">
            <div className="nav-container">
                <img src={Logo} alt="logo"/>
                <div className="links">
                    <a href="">Menu</a>
                    <a href="">About</a>

            </div>
         <div className="search">
            <input type ="search" placeholder="search foods"/>

        </div>
         <div className="cart-icon">
            🛒 <span>{cart.length}</span>
          </div>
        </div>

        </div>
        <section className="landingpage">
            <div className="content">
                <div className="heading">
                    <h3>CHEIF'S SPECIAL</h3>
                    <h1>Freshness <br/> in every bites</h1>
                    <p>Healthy Sashimi Tuna Bites With Sashimi grade Tuna, 110 Calories and 13g protein </p>
                    <button>Download Reciper</button>
                </div>
                <div className="image">
                    <img src={FoodImage} alt="food"/>
                </div>
            </div>
        </section>



        </div>
            );
}
export default Navbar