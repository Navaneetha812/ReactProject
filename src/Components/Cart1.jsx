
import React from 'react';
import './Cart1.css';

function Cart1({ cart, setCart }) {

    function increaseQuantity(id) {
        let updatedCart = cart.map((x) => x.id === id? { ...x, quantity: (x.quantity || 1) + 1 }: x);
        setCart(updatedCart);
    }

    function decreaseQuantity(id) {
        let updatedCart = cart.map((x) => x.id === id ? { ...x, quantity: Math.max(1, (x.quantity || 1) - 1) }: x);
        setCart(updatedCart);
    }

    function removeItem(id) {
        let updatedCart = cart.filter((x) => x.id !== id);
        setCart(updatedCart);
    }

    let grandTotal = cart.reduce((total, x) => total + x.price * (x.quantity || 1), 0);

    return (
        <div className="cart-container">
            {cart.length === 0 ? (
                <h2 className="cart-empty">Your Cart is Empty!</h2>) : (
                <>
                    <div className="cart-product-list">
                        {cart.map((x) => (
                            <div className="cart-product-card" key={x.id}>
                                <img src={x.image} alt={x.name} />
                                <h2>{x.name}</h2>
                                <h3>Price: ₹{x.price}</h3>
                                <p>{x.description}</p>
                                <div className="cart-quantity">
                                    <button onClick={() => decreaseQuantity(x.id)}> -</button>
                                     <span>{x.quantity || 1}</span>

                                    <button onClick={() => increaseQuantity(x.id)}>+</button>
                                </div>
                                <h3>Subtotal: ₹{x.price * (x.quantity || 1)}</h3>
                                <button className="cart-remove-btn" onClick={() => removeItem(x.id)}>Remove</button>
                            </div>
                        ))}
                    </div>
                    <div className="cart-grand-total">
                        <h2>Grand Total: ₹{grandTotal}</h2>
                    </div>
                </>
            )}

        </div>
    );
}

export default Cart1;
