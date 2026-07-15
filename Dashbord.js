function loadStatistics(){


let announcements =

JSON.parse(

localStorage.getItem("announcements")

)

||

[];



let events =

JSON.parse(

localStorage.getItem("events")

)

||

[];



let leaders =

JSON.parse(

localStorage.getItem("leaders")

)

||

[];



let messages =

JSON.parse(

localStorage.getItem("messages")

)

||

[];





document.getElementById(
"announcementCount"
)
.innerHTML =
announcements.length;




document.getElementById(
"eventCount"
)
.innerHTML =
events.length;



document.getElementById(
"leaderCount"
)
.innerHTML =
leaders.length;



document.getElementById(
"messageCount"
)
.innerHTML =
messages.length;



}


loadStatistics();