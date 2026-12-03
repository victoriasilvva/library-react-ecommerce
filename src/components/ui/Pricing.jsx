import React from 'react'

function Pricing({book}) {
    return (
        <div className="book__price">
            {book.salePrice && <span className="book__price--normal">${book.originalPrice.toFixed(2)}</span>}
            ${(book.salePrice || book.originalPrice).toFixed(2)}
        </div>
    )
}

export default Pricing