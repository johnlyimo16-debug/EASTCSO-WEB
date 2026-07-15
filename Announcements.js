// GET DATA


let announcements =
JSON.parse(
localStorage.getItem("announcements")
)
||
[];




// CREATE


function addAnnouncement(){



let title =
document.getElementById("title").value;


let description =
document.getElementById("description").value;


let date =
document.getElementById("date").value;



let announcement={


id:Date.now(),

title:title,

description:description,

date:date


};



announcements.push(announcement);



saveData();


displayAnnouncements();


clearForm();



}




// SAVE


function saveData(){


localStorage.setItem(

"announcements",

JSON.stringify(announcements)

);


}



// READ


function displayAnnouncements(){



let table =
document.getElementById(
"announcementTable"
);



if(!table) return;



table.innerHTML="";



announcements.forEach((item,index)=>{



table.innerHTML += `


<tr>


<td>

${item.title}

</td>


<td>

${item.date}

</td>



<td>


<button 
class="action-btn"
onclick="editAnnouncement(${index})">

Edit

</button>



<button
class="action-btn"
onclick="deleteAnnouncement(${index})">

Delete

</button>



</td>


</tr>


`;



});


}





// UPDATE


function editAnnouncement(index){



let newTitle =
prompt(

"Edit Title",

announcements[index].title

);



if(newTitle){


announcements[index].title =
newTitle;



saveData();


displayAnnouncements();


}



}




// DELETE


function deleteAnnouncement(index){


let confirmDelete =
confirm(
"Delete this announcement?"
);



if(confirmDelete){


announcements.splice(index,1);


saveData();


displayAnnouncements();


}



}




function clearForm(){


document.getElementById("title").value="";


document.getElementById("description").value="";


document.getElementById("date").value="";


}





displayAnnouncements();