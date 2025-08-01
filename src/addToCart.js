import { setCartCount } from "./increseCartCount";

let arr = []

export const addToStorage = (id, name, discPrice, quan, catagory, img) => {

    quan = parseInt(quan);
    discPrice = String(discPrice);

    let obj = {
        id: id,
        name: name,
        price: discPrice,
        quan: quan,
        catagory: catagory,
        img: img
    };
    if (!localStorage.getItem("cartItems")) {
        arr.push(obj);
        let stringArr = JSON.stringify(arr);
        localStorage.setItem('cartItems', stringArr);
        alert(`product with id: ${id} is added to cart!`)
    }
    else {
        let prevProd = JSON.parse(localStorage.getItem("cartItems"));

        let flag = true;
        prevProd.forEach(ele => {
            if(ele.id == obj.id){
                ele.quan = obj.quan;
                flag = false
                return;
            }
        });
        if(flag){prevProd.push(obj);}

            let stringArr = JSON.stringify(prevProd);
            localStorage.setItem('cartItems', stringArr);
            alert(`product with id: ${id} is added to cart!`)
    }

    setCartCount()
}