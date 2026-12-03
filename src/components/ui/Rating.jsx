import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

function Rating({ book }) {
   return (<>
    {new Array( Math.floor(book.rating) ).fill(0).map((_, index) => <FontAwesomeIcon icon="star" key={ index }/>)}
                          {!Number.isInteger(book.rating) &&<FontAwesomeIcon icon="star-half-alt" /> }
    </>
    
  )
}

export default Rating