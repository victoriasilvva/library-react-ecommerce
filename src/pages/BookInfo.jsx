import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Book from '../components/ui/Book.jsx';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Rating from '../components/ui/Rating.jsx';
import Pricing from '../components/ui/Pricing.jsx'; 

function BookInfo({ books, addToCart, cart, isBookInCart }) {
    const { id } = useParams();
    const book = books.find(book => +book.id === +id)

function isBookInCart(book){
    console.log("Go to cart");
    return cart.find(item => +item.id === +book.id);

}

    return (
        <div id="books__body">
            <main id="books__main">
                <div className="books__container">
                    <div className="row">
                        <div className="book__selected--top">
                            <Link to="/books" className="book__link"><FontAwesomeIcon icon="arrow-left" />
                            </Link>
                            <Link to="/books" className="book__link">
                                <h2 className="book__selected--title--top">Books</h2>
                            </Link>
                        </div>
                        <div className="book__selected">
                            <figure className="book__selected--figure">
                                <img className="book__selected--img" src={book.url} alt="Book cover" />
                            </figure>
                            <div className="book__selected--description">
                                <h2 className="book__selected--title">{book.title}</h2>
                                <div className="book__ratings">
                                    {<Rating book={book} />}
                                </div>
                                <div className="book__selected--price">
                                {<Pricing book={book} />}
                                </div>
                                <div className="book__summary">
                                    <h3 className="book__summary--title">Summary</h3>
                                    <p className="book__summary--para">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aspernatur amet tempora fuga aliquid blanditiis laboriosam, assumenda illum sapiente accusamus architecto, voluptatem suscipit beatae est vitae soluta alias nam impedit dolorem?</p>
                                    <p className="book__summary--para">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Reiciendis quos commodi omnis dolorem, veniam accusamus sit odio labore a reprehenderit odit eos ullam debitis enim? Eveniet quae minus reprehenderit magnam?</p>
                                </div>
                                {isBookInCart(book) ? <Link to="/cart"><button className="btn">View Cart</button></Link> : <button className="btn" onClick={ () => addToCart(book)} >Add to cart</button>
                                }
                                
                            </div>
                        </div>
                    </div>
                </div>
                <div className="books__container">
                    <div className="row">
                        <div className="book__selected--top">
                            <h2 className="book__selected--title--top">Recommended Books</h2>
                        </div>
                        <div className="books">
                            {books.filter(book => +book.id !== +id && book.rating === 5).slice(0, 4).map(book =>
                                <Book book={book} key={book.id} />
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default BookInfo