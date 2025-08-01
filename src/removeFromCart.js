import { ShowCartProducts } from "./cart";

let items = JSON.parse(localStorage.getItem("cartItems"));

export const removeFromCart = (id)=>{
    console.log(id);
    let newItems = items.filter((ele,idx)=>{
        if(ele.id != id) return true;
    })
    let newItemsStr = JSON.stringify(newItems);
    localStorage.setItem("cartItems",newItemsStr);
    location.reload();
}
