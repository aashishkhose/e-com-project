const authenticate = () => {
    let inputUserName = document.querySelector("#userName").value;
    let inputPassword = document.querySelector("#password").value;

    if (!localStorage.getItem("akUser")) {
        alert("firstly sign up to login!");
        return;
    }

    let userData = JSON.parse(localStorage.getItem("akUser"));
    let actualUserName = userData.userName;
    let actualPassword = userData.password;

    if (inputUserName !== actualUserName || inputPassword !== actualPassword) {
        alert("wrong username or password!");
        document.querySelector("form").action = "";
    } else {
        // alert("login successful!");
        let userData = JSON.parse(localStorage.getItem("akUser"));
        if (!localStorage.getItem("akUser")) {
            alert("🎉Hi User! 👋🏻 welcome to AK's atore 🎉");
            return;
        }
        else {
            let userName = userData.userName;
            alert(`🎉Hi ${userName}! 👋🏻 welcome to AK's atore 🎉`);
        }
    }
}

document.querySelector(".loginForm").addEventListener("submit", function (event) {
    authenticate();
});

