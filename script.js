const toggleBtn = document.getElementById("toggleBtn");
const sidebar = document.getElementById("sidebar");

toggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("hide");
});

document.querySelectorAll(".stat-card").forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-10px) scale(1.02)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0) scale(1)";
  });
});

document.querySelectorAll(".sidebar .nav-link").forEach(link => {
  link.addEventListener("click", function () {

    document.querySelectorAll(".sidebar .nav-link").forEach(el => {
      el.classList.remove("active");
    });

    this.classList.add("active");

  });
});

function login(){
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if(email && password){
    localStorage.setItem("crmUser", email);
    window.location.href = "dashboard.html";
  }
  else{
    alert("Please fill all fields");
  }
}
function logout(){
  localStorage.removeItem("crmUser");
  window.location.href = "index.html";
}




