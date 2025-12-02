const fname = document.getElementById("name");
const lname = document.getElementById("lname");
const pass = document.getElementById("pass");
const cpass = document.getElementById("cpass");
const email = document.getElementById("email");
const btn = document.getElementById("btn");
const error = document.getElementById("error");
const sucess = document.getElementById("sucesses");

const goback = document.getElementById("home");

goback.addEventListener("click",()=>{
    window.location.href = "/index.html";
})

btn.addEventListener("click",()=>{
    if(pass.value === "" || lname.value === "" || pass.value === "" || cpass.value === "" || email.value === ""){
        sucess.innerHTML="";
        error.innerHTML = "Please enter all rquired field";
    }else if(pass.value === cpass.value){
        let users = JSON.parse(localStorage.getItem('users') ?? "[]");
         let userfilter = users.filter((user)=> user.email === email.value)
         if(userfilter.length > 0){
            error.innerHTML = "User already exists!!"
            sucess.innerHTML="";
         }else{
            users.push({
                    pass:pass.value,
                    fname:fname.value,
                    lname:lname.value,
                    pass:pass.value,
                    cpass:cpass.value,
                    email:email.value,
                    createAt:new Date()
            });
            localStorage.setItem("users",JSON.stringify(users));
            error.textContent = "";
                pass.value="";
                lname.value="";
                pass.value="";
                cpass.value="";
                email.value="";
                sucess.innerHTML = "succesfully Added"
                window.location.href = "login.html";
         }


    }else{
        error.innerHTML = "Please make sure the passsword and confirm password are equal!!"
    }
})