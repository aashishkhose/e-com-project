const cartCount = document.querySelector("#cartCount");

export const setCartCount = ()=>{
    if(localStorage.getItem("cartItems")==null) return
    const products = JSON.parse(localStorage.getItem("cartItems"));
    cartCount.textContent = products.length;
}
setCartCount()