// ==============================
// EASTCSO SHARED COMPONENTS
// ==============================


// HEADER COMPONENT

document.getElementById("header").innerHTML = `

<header>

<div class="logo">


<img src="images/logo.png"
width="80">


<div>

<h1>EASTCSO</h1>

<p>
EASTC Students Organization
</p>


</div>


</div>


<nav>

<ul>

<li><a href="index.html">Home</a></li>

<li><a href="about.html">About</a></li>

<li><a href="leaders.html">Leadership</a></li>

<li><a href="events.html">Events</a></li>

<li><a href="announcements.html">Announcements</a></li>

<li><a href="services.html">Services</a></li>

<li><a href="gallery.html">Gallery</a></li>

<li><a href="contact.html">Contact</a></li>


</ul>

</nav>


<a class="admin-btn" href="admin/login.html">

Admin Login

</a>


</header>

`;



// SIDEBAR COMPONENT

let storedAnnouncements =
JSON.parse(
localStorage.getItem("announcements")
)
||
[];


let announcementHTML = "";


// Show latest 3 announcements

storedAnnouncements.slice(0,3).forEach(item=>{


announcementHTML += `

<div class="announcement">


<h4>

${item.title}

</h4>


<p>

${item.description.substring(0,80)}...

</p>



<a href="announcements.html">

More Info →

</a>


</div>


`;


});



// If there is no announcement

if(storedAnnouncements.length===0){


announcementHTML = `

<div class="announcement">

<h4>

No Announcements

</h4>


<p>

No new information available.

</p>


</div>


`;


}





document.getElementById("sidebar").innerHTML = `


<aside>


<h2>

Latest Announcements

</h2>



${announcementHTML}




<h2>

Upcoming Events

</h2>


<ul>

<li>Career Fair</li>

<li>Sports Day</li>

<li>ICT Workshop</li>

</ul>




<h2>

Quick Links

</h2>


<ul>

<li>Student Portal</li>

<li>Library</li>

<li>Academic Calendar</li>


</ul>


</aside>



`;



// FOOTER COMPONENT


document.getElementById("footer").innerHTML = `


<footer>


<p>

© 2026 EASTCSO | Eastern Africa Statistical Training Centre

</p>


</footer>


`;