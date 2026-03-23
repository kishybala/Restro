import "../App.css"
function Cart({ cart}) {
    return (
        <div className="cart-container">
            <h2> 🛒 Your Cart</h2>

            {cart.map((item, index)=>(
                <p key={index}>{item.name}</p>
            ))}
        </div>
    )
}

export default Cart;