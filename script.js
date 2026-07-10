const sideBar = document.querySelector(".side-bar");
const hamburger = document.querySelector(".hamburger");

hamburger.addEventListener("click", toggleSidebar);

function toggleSidebar() {
  console.log("button clicked");
  if (sideBar.style.display == "block") {
    console.log("display: none");
    sideBar.style.display = "none";
  } else {
    console.log("display: block");
    sideBar.style.display = "block";
  }
}
