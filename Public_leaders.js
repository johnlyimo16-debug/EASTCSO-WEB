let leaders =

JSON.parse(

localStorage.getItem("leaders")

)

||

[];



let container =

document.getElementById(
"leadersContainer"
);



if(container){



if(leaders.length===0){


container.innerHTML=

`

<div class="card">

<h3>
No leaders added yet
</h3>

</div>

`;



}

else{


leaders.forEach(leader=>{


container.innerHTML += `


<div class="card">


<img src="${leader.image}" width="150">


<h3>

${leader.name}

</h3>


<h4>

${leader.position}

</h4>


<p>

${leader.bio}

</p>



<p>

Email: ${leader.email}

</p>



</div>


`;



});


}



}