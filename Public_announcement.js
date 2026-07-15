let announcements =

JSON.parse(

localStorage.getItem("announcements")

)

||

[];



let container =

document.getElementById(
"announcementContainer"
);



if(container){



if(announcements.length===0){


container.innerHTML=

`

<div class="card">

<h3>
No announcements available
</h3>

</div>

`;



}

else{


announcements.forEach(item=>{


container.innerHTML += `


<div class="card">


<h3>

${item.title}

</h3>



<p>

${item.description}

</p>



<small>

Posted: ${item.date}

</small>


</div>


`;



});



}


}