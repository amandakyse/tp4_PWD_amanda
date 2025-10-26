const btnUp = document.getElementById("btnUp");

window.onscroll = function() {
  if (document.documentElement.scrollTop > 500) {
    btnUp.style.display = "block";
  } else {
    btnUp.style.display = "none";
  }
};

btnUp.onclick = function() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};
