
const correctPassword = "这里是你的密码";
let passwordEntered = false;
while (!passwordEntered) {
    const userPassword = prompt("请输入密码");
    if (userPassword === null) {
        break;
    }
    if (userPassword === correctPassword) {
        document.body.style.display = "block";
        passwordEntered = true;
    } else {
        alert("密码错误，请重新输入");
    }
}
if (!passwordEntered) {
    window.location.href = "https://www.oaoo.top/";  //取消后返回的页面
}

