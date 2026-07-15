let leaders =

JSON.parse(

localStorage.getItem("leaders")

)

||

[];




// CREATE


function addLeader(){


let leader={


id:Date.now(),


name:
document.getElementById("leaderName").value,


position:
document.getElementById("leaderPosition").value,


email:
document.getElementById("leaderEmail").value,


phone:
document.getElementById("leaderPhone").value,


bio:
document.getElementById("leaderBio").value,


image:
document.getElementById("leaderImage").value


};



leaders.push(leader);


saveLeaders();


displayLeaders();


clearLeaderForm();


}




// SAVE


function saveLeaders(){


localStorage.setItem(

"leaders",

JSON.stringify(leaders)

);


}



// READ


function displayLeaders(){



let table =

document.getElementById(
"leaderTable"
);



if(!table)return;



table.innerHTML="";



leaders.forEach((leader,index)=>{


table.innerHTML += `


<tr>


<td>

<img src="../${leader.image}" width="60">


</td>


<td>

${leader.name}

</td>



<td>

${leader.position}

</td>



<td>


<button 
class="action-btn"

onclick="editLeader(${index})">

Edit

</button>




<button

class="action-btn"

onclick="deleteLeader(${index})">

Delete

</button>



</td>



</tr>


`;



});



}





// UPDATE


function editLeader(index){


let newName =

prompt(

"Edit Leader Name",

leaders[index].name

);



if(newName){


leaders[index].name=newName;


saveLeaders();


displayLeaders();


}



}







// DELETE


function deleteLeader(index){


let confirmDelete =

confirm(

"Remove this leader?"

);



if(confirmDelete){


leaders.splice(index,1);


saveLeaders();


displayLeaders();


}


}






function clearLeaderForm(){


document.getElementById("leaderName").value="";

document.getElementById("leaderPosition").value="";

document.getElementById("leaderEmail").value="";

document.getElementById("leaderPhone").value="";

document.getElementById("leaderBio").value="";

document.getElementById("leaderImage").value="";


}




displayLeaders();