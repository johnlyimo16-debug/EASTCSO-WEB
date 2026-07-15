let events =

JSON.parse(

localStorage.getItem("events")

)

||

[];



let container =

document.getElementById(
"eventsContainer"
);



if(container){



if(events.length===0){


container.innerHTML=

`

<div class="card">

<h3>
No events available
</h3>

</div>

`;



}

else{


events.forEach(event=>{


container.innerHTML += `


<div class="card">


<img src="${event.image}" width="200">


<h3>

${event.title}

</h3>



<p>

📅 ${event.date}

</p>



<p>

📍 ${event.venue}

</p>



<p>

${event.description}

</p>



</div>


`;



});


}



}