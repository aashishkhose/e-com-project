import "./style.css";
import products from "./products.json";
import { showProductContainer } from "./showProdCards";
import { setCartCount } from "./increseCartCount";


if(localStorage.getItem("cartItems") == null){
    localStorage.setItem("cartItems",JSON.stringify([]));
}

console.log(products);
// for showing dynamic product cards using json
showProductContainer(products);
setCartCount();
