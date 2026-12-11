import { useEffect } from 'react';
import { useLocation } from "react-router-dom";

function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({top: 0, left: 0, behavior: "instant"});document.documentElement.scrollTop = 0; document.body.scrollTop = 0;
    const booksBody = document.getElementById("books__body");
if(booksBody){booksBody.scrollTop = 0;}}, [pathname]);

  return(null)
}

export default ScrollToTop