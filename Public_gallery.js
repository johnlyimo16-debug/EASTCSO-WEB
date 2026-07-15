let gallery =

JSON.parse(

localStorage.getItem("gallery")

)

||

[];



let container =

document.getElementById(
"galleryContainer"
);



if(container){



if(gallery.length===0){


container.innerHTML=

`

<div class="card">

<h3>
No images available
</h3>

</div>

`;



}

else{


gallery.forEach(item=>{


container.innerHTML += `


<div>


<img src="${item.url}">


<h3>

${item.title}

</h3>


</div>


`;



});


}


}