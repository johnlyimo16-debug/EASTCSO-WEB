let gallery =

JSON.parse(

localStorage.getItem("gallery")

)

||

[];




// CREATE


function addImage(){



let image={


id:Date.now(),


title:

document.getElementById("imageTitle").value,


url:

document.getElementById("imageURL").value


};



gallery.push(image);



saveGallery();



displayGallery();



clearGalleryForm();


}




// SAVE


function saveGallery(){


localStorage.setItem(

"gallery",

JSON.stringify(gallery)

);


}



// READ


function displayGallery(){



let table=

document.getElementById(
"galleryTable"
);



if(!table)return;



table.innerHTML="";



gallery.forEach((item,index)=>{


table.innerHTML += `


<tr>


<td>


<img src="../${item.url}" width="80">


</td>


<td>

${item.title}

</td>



<td>



<button

class="action-btn"

onclick="editImage(${index})">

Edit

</button>



<button

class="action-btn"

onclick="deleteImage(${index})">

Delete

</button>



</td>



</tr>


`;



});


}






// UPDATE


function editImage(index){


let newTitle=

prompt(

"Edit Caption",

gallery[index].title

);



if(newTitle){


gallery[index].title=newTitle;


saveGallery();


displayGallery();


}


}





// DELETE


function deleteImage(index){



if(confirm("Delete image?")){


gallery.splice(index,1);


saveGallery();


displayGallery();


}



}







function clearGalleryForm(){


document.getElementById("imageTitle").value="";


document.getElementById("imageURL").value="";


}





displayGallery();