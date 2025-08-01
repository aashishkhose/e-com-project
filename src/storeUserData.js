
let Data = {
    userName: "",
    password: "",
};

const storeUser = () => {
    let userName = document.querySelector("#userName").value;
    let password = document.querySelector("#password").value;
    
    Data.userName = userName;
    Data.password = password;

    let userData = JSON.stringify(Data);
    localStorage.setItem("akUser", userData);
}

const isSame = () => {
    let op = document.querySelector(".password");
    let cp = document.querySelector(".conPass");

    return op.value === cp.value;
}

document.querySelector(".signUp-form").addEventListener("submit", function(event) {
    if (!isSame()) {
        alert("failed to confirm password");
        event.preventDefault();
    } else {
        storeUser();
    }
});
