function login(){


let username =
document.getElementById("username").value;


let password =
document.getElementById("password").value;



if(username==="Group5C" && password==="EASTC123"){


localStorage.setItem(
"adminLogin",
"true"
);


window.location.href="dashboard.html";


}

else{


document.getElementById("message").innerHTML=

"Invalid Username or Password";


}


}
// CHECK ADMIN LOGIN


function checkAdmin(){


let loggedIn = 

localStorage.getItem("adminLogin");



if(loggedIn !== "true"){


window.location.href="login.html";


}



}



// LOGOUT FUNCTION


function logout(){


localStorage.removeItem("adminLogin");


window.location.href="login.html";


}