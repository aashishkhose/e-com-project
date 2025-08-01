import { addToStorage } from "./addToCart";


let prodCon = document.querySelector("#prodGrid");
let prodTemplate = document.querySelector("#template");

export const showProductContainer = (products) => {


    products.forEach((ele) => {
        const { id, name, desc, actPrice, discPrice, available, catagory, img, rating } = ele;
        console.log(img)

        let card = document.importNode(prodTemplate.content, true);
        card.querySelector("#catagory").textContent = catagory;
        card.querySelector("#prodImg").src = `../${img}`;
        card.querySelector("#prodName").textContent = name;
        card.querySelector("#rating").textContent = rating;
        card.querySelector("#desc").textContent = desc;
        card.querySelector("#discPrice").textContent = discPrice;
        card.querySelector("#actPrice").textContent = actPrice;
        card.querySelector("#stocks").textContent = available;
        let cardCart = card.querySelector("#cardCart");


        let quanEle = card.querySelector("#quantityNo");

        const increment = () => {

            let quan = parseInt(quanEle.textContent);
            if(quan >= available){
                return;
            }
            quanEle.textContent = quan + 1;
        }

        const decrement = () => {
            let quan = parseInt(quanEle.textContent);

            if(quan <= 0){
                return;
            }

            quanEle.textContent = quan - 1;
        }

        let plus = card.querySelector("#plusBtn");
        let minus = card.querySelector("#minusBtn");

        plus.addEventListener('click', increment);
        minus.addEventListener('click', decrement);

        prodCon.append(card);

        // addToStorage()
        cardCart.addEventListener('click',(event)=>{
            let quan = parseInt(quanEle.textContent);
            addToStorage(id,name,discPrice,quan,catagory,img);
        });

    });
}