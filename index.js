// (hambuger icon)click to display and hide the mobile navbar links options 
function myFunction() {
  var hamburgerIcon = document.getElementById("mobileNav");
  if (hamburgerIcon.className === "mobileNav") {
    hamburgerIcon.className += " responsive";

  } else {
    hamburgerIcon.className = "mobileNav";
  }
 
}

// (mobile nav links)click any links to close the nav bar options
 function hideMobileNav() {
  var x = document.getElementById("mobileNav");
  if (x.className === "mobileNav") {
    x.className += " responsive";

  } else {
    x.className = "mobileNav";
  }
 }

