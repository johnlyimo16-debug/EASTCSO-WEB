// ==========================
// LATEST ANNOUNCEMENTS SIDEBAR
// ==========================

function loadLatestAnnouncements(){

    const container = document.getElementById("latest-announcements");

    if(!container) return;

    let announcements =
    JSON.parse(localStorage.getItem("announcements")) || [];

    announcements.sort((a,b)=>b.id-a.id);

    let latest = announcements.slice(0,3);

    container.innerHTML="";

    if(latest.length===0){

        container.innerHTML="<p>No announcements available.</p>";

        return;
    }

    latest.forEach(item=>{

        container.innerHTML += `

        <div class="announcement">

            <h4>${item.title}</h4>

            <small>${item.date}</small>

            <p>${item.description.substring(0,60)}...</p>

            <a href="announcements.html?id=${item.id}">
                More Info
            </a>

        </div>

        `;

    });

}

loadLatestAnnouncements();