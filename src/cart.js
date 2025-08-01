import { setCartCount } from "./increseCartCount";
import { removeFromCart } from "./removeFromCart";
import { setRecipt } from "./setRecipt";

let cartCon = document.querySelector("#cartItemCon");
let cartProdTemplate = document.querySelector("#cartProducts");

export const ShowCartProducts = () => {

    
    let prodStr = localStorage.getItem('cartItems');
    let cartItems = JSON.parse(prodStr);

    cartItems.forEach((ele) => {
        // console.log(ele)
        let {id,name,price,quan,catagory,img} = ele;

        let priceVal = parseFloat(price.substring(1,price.length));

        let cartItemClone = document.importNode(cartProdTemplate.content,true);

        cartItemClone.querySelector("#catagory").textContent = catagory;
        cartItemClone.querySelector("#name").textContent = name;
        cartItemClone.querySelector("#quantityNo").textContent = quan;
        cartItemClone.querySelector("#price").textContent ="₹"+ priceVal*quan;
        cartItemClone.querySelector("#prodImage").src = "../"+img;

        // adding removeEvent
        const removeButton = cartItemClone.querySelector("#removeBtn");
        removeButton.addEventListener("click",()=>{
            removeFromCart(id);
        })

        

        cartCon.append(cartItemClone);

        

    });


}
ShowCartProducts()
setCartCount()
setRecipt()