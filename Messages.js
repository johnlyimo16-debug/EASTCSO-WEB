let messages =

JSON.parse(

localStorage.getItem("messages")

)

||

[];





function displayMessages(){



let table =

document.getElementById(
"messageTable"
);



if(!table)return;



table.innerHTML="";




messages.forEach((msg,index)=>{


table.innerHTML += `


<tr>


<td>

${msg.name}

</td>



<td>

${msg.email}

</td>



<td>

${msg.message}

</td>



<td>

${msg.date}

</td>



<td>


<button

class="action-btn"

onclick="deleteMessage(${index})">

Delete

</button>



</td>


</tr>


`;



});


}






function deleteMessage(index){



if(confirm("Delete message?")){


messages.splice(index,1);



localStorage.setItem(

"messages",

JSON.stringify(messages)

);



displayMessages();


}


}




displayMessages();