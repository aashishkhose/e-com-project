export const welcome = () => {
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
