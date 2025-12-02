const email = document.getElementById("email");
const pass = document.getElementById("pass");
const btn = document.getElementById("login-btn");
const error = document.getElementById("error");
const login = document.getElementById("login")
const goback = document.getElementById("home");

goback.addEventListener("click",()=>{
    window.location.href = "/index.html";
})
function gernateToken(){
    return Math.random(0,10000).toString();
}
btn.addEventListener("click",()=>{

    if(email.value === "" || pass.value === ""){
        login.innerHTML = ""
    error.innerHTML = "Please enter all rquired field";
}else{
    let users = JSON.parse(localStorage.getItem("users") ?? "[]")
     if(users.length > 0){
        let user = users.filter((user)=> user.email == email.value);
        if(user.length > 0){
            let obj = user[0];
            if(obj.pass == pass.value){
                localStorage.setItem("currUser",JSON.stringify({
                    email:email.value,
                    password:pass.value,
                    token:gernateToken()
                }))
                error.innerHTML ="";
                login.innerHTML = "Sucessesfully login...!!";
                window.location.href = "/shop/index.html";

            }else{
                login.innerHTML = "";
                error.innerHTML = "Password inncorrect"
            }
        }
     }
}

})

