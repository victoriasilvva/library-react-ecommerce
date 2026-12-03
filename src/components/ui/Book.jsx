import React from 'react';
import Rating from './Rating.jsx';
import { Link } from 'react-router-dom';
import Pricing from './Pricing.jsx'


function Book({ book }) {
  return (<>
    <div className="book">
                        <Link to={`/books/${book.id}`}>
                            <figure className="book__img--wrapper">
                                <img src={ book.url } alt="front cover of book" className="book__img" />
                            </figure>
                        </Link>
                        <div className="book__title">
                            <Link to="/" className="book__title--link">{ book.title }</Link>
                        </div>
                        <div className="book__ratings">
                           {<Rating book={book} />}
                        </div>
                        <div className="book__price">
                           <Pricing book={ book } />
                            
                        </div>
                    </div></>
  )
}

export default Book