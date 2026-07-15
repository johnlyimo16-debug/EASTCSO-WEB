let events =

JSON.parse(

localStorage.getItem("events")

)

||

[];




// CREATE


function addEvent(){



let event={


id:Date.now(),


title:

document.getElementById("eventTitle").value,


date:

document.getElementById("eventDate").value,


venue:

document.getElementById("eventVenue").value,


description:

document.getElementById("eventDescription").value,


image:

document.getElementById("eventImage").value


};



events.push(event);


saveEvents();


displayEvents();


clearEventForm();


}




// SAVE


function saveEvents(){


localStorage.setItem(

"events",

JSON.stringify(events)

);


}



// READ


function displayEvents(){


let table=

document.getElementById(
"eventTable"
);



if(!table)return;



table.innerHTML="";



events.forEach((event,index)=>{


table.innerHTML += `


<tr>


<td>

<img src="../${event.image}" width="70">

</td>



<td>

${event.title}

</td>



<td>

${event.date}

</td>



<td>


<button

class="action-btn"

onclick="editEvent(${index})">

Edit

</button>



<button

class="action-btn"

onclick="deleteEvent(${index})">

Delete

</button>


</td>



</tr>



`;



});


}





// UPDATE


function editEvent(index){


let newTitle =

prompt(

"Edit Event Title",

events[index].title

);



if(newTitle){


events[index].title=newTitle;


saveEvents();


displayEvents();


}



}







// DELETE


function deleteEvent(index){


if(confirm("Delete this event?")){


events.splice(index,1);


saveEvents();


displayEvents();


}



}







function clearEventForm(){


document.getElementById("eventTitle").value="";

document.getElementById("eventDate").value="";

document.getElementById("eventVenue").value="";

document.getElementById("eventDescription").value="";

document.getElementById("eventImage").value="";


}





displayEvents();