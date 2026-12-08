import React, { useState, useEffect } from 'react';
import Rating from './Rating.jsx';
import { Link } from 'react-router-dom';
import Pricing from './Pricing.jsx';


function Book({ book }) {
    const [loaded, setLoaded] = useState(false)
return (
    <div className="book">{
        !loaded ? <><div className="book__img--skeleton"></div>
        <div className="skeleton book__title--skeleton"></div>
        <div className="skeleton book__rating--skeleton"></div>
        <div className="skeleton book__price--skeleton"></div>
        <img src={ book.url } alt="front cover of book" onLoad={ () => setTimeout(() => {setLoaded(true)}, 300)} style={{display: 'none'}}/>
        </> : <><Link to={`/books/${book.id}`}>
                            <figure className="book__img--wrapper">
                                <img src={ book.url } alt="front cover of book" className="book__img" onLoad={ () => setLoaded(true) }/>
                            </figure>
                        </Link>
                        <div className="book__title">
                            <Link to={`/books/${book.id}`}
                            className="book__title--link">{ book.title }</Link>
                        </div>
                        <div className="book__ratings">
                           {<Rating book={book} />}
                        </div>
                        <div className="book__price">
                           <Pricing book={ book } />
                            
                        </div></>}
                    </div>
  )
}

export default Book