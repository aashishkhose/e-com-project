let items = JSON.parse(localStorage.getItem("cartItems"));
let recipt = document.querySelector("#summary");

let totalAmt =  recipt.querySelector("#totalAmt");
let tax =  recipt.querySelector("#tax");
let grandTotal =  recipt.querySelector("#grandTotal");

export const setRecipt = ()=>{
    let sum = items.reduce((acc,curr)=>{
        console.log(curr)
        return acc + (curr.quan * parseFloat(curr.price.substring(1,curr.price.length)))
    },0)
    console.log(sum)

    totalAmt.textContent = sum;
    tax.textContent = Number(0.18*sum).toFixed(2);
    grandTotal.textContent = Number(sum+(0.18*sum)).toFixed(2);

}