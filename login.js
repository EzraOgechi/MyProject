


function verify(){
    let username=document.getElementById("username").value;
    let password=document.getElementById("password").value;
    let isLoggedIn=false;





    if(username==="Ezra" && password==="2025"){
        isLoggedIn=true;
        window.location.href="navigation.html";
    }
    else{
       window.alert("please try again!");
    }
}


 
