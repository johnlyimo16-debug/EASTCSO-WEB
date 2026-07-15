document
.getElementById("contactForm")
.addEventListener(
"submit",
function(e){


e.preventDefault();



let messages =

JSON.parse(

localStorage.getItem("messages")

)

||

[];





let message={


id:Date.now(),


name:

document.getElementById("senderName").value,


email:

document.getElementById("senderEmail").value,


message:

document.getElementById("senderMessage").value,


date:

new Date().toLocaleDateString()


};



messages.push(message);



localStorage.setItem(

"messages",

JSON.stringify(messages)

);





document.getElementById(
"successMessage"
).innerHTML=

"Message sent successfully";




document
.getElementById("contactForm")
.reset();



});