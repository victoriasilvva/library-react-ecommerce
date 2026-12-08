import React from 'react';
import EmptyCart from '../assets/empty_cart.svg';

function Cart({ cart, cartQuantity, changeQuantity, removeBook }) {
    function subtotal(){
        let price = 0;
        cart.forEach(item => price += +((item.salePrice || item.originalPrice) * item.quantity)) ;
        return price
    }
    return (
        <div id="books__body">
            <main id="books__main">
                <div className="books__container">
                    <div className="row">
                        <div className="book__selected--top">
                            <h2 className="cart__title">Cart</h2>
                        </div>
                        <div className="cart">
                            <div className="cart__header">
                                <span className="cart__book">Book</span>
                                <span className="cart__quantity">Quantity</span>
                                <span className="cart__total">Price</span>
                            </div>
                            <div className="cart__body">
                                {cart.length > 0 ? 
                                        cart.map(book => 
                                            <React.Fragment key={book.id}>
                                                <div className="cart__item">
                                                <div className="cart__book">
                                                    <img className="cart__book--img" src={book.url} alt="book cover" />
                                                    <div className="cart__book--info">
                                                        <span className="cart__book--title">{book.title}</span>
                                                        <span className="cart__book--price">
                                                            ${book.salePrice ? book.salePrice : book.originalPrice}
                                                        </span>
                                                        <button className="cart__book--remove" onClick={ () => removeBook(book) }>Remove</button>
                                                    </div>
                                                </div>
                                                <div className="cart__quantity">
                                                    <input
                                                        quantity={ cartQuantity }
                                                        type="number"
                                                        min="0"
                                                        max="99"
                                                        value={book.quantity}
                                                        className="cart__input"
                                                        onChange={ (event) => changeQuantity(book, event.target.value) }
                                                    />
                                                </div>
                                                <div className="cart__total">
                                                    ${((book.salePrice || book.originalPrice) * book.quantity).toFixed(2)}
                                                </div>
                                                </div>
                                            </React.Fragment>
                                        )
                                 : (
                                    <div className="cart__empty">
                                        <img src={EmptyCart} className="cart__empty--img" alt="man standing next to an empty shopping cart" />
                                        <h2>You don't have any books in your cart!</h2>
                                        <a href="/books">
                                            <button className="btn">Browse books</button>
                                        </a>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="total">
                            {cart.length > 0 && <>
                            <div className="total__item total__sub-total">
                                <span>Subtotal</span>
                                <span>${ subtotal().toFixed(2) }</span>
                            </div>
                            <div className="total__item total__tax">
                                <span>Tax</span>
                                <span>${ (subtotal() * .1).toFixed(2) }</span>
                            </div>
                             <div className="total__item total__price">
                                <span>Total</span>
                                <span>${ (subtotal() * 1.1).toFixed(2) }</span>
                            </div>
                            <button className="btn btn__checkout no-cursor" onClick={() => alert("Haven't gotten around to the checkout for this project yet!")} >Proceed to checkout</button>
                            </>
                            }
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default Cart