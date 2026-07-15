function searchAnnouncements(){


let input =

document
.getElementById(
"searchAnnouncement"
)
.value
.toLowerCase();



let cards =

document.querySelectorAll(
".card"
);



cards.forEach(card=>{


let text =

card.innerText.toLowerCase();



if(text.includes(input)){


card.style.display="block";


}

else{


card.style.display="none";


}


});


}