// SMOOTH SCROLL
document.querySelectorAll('.nav-link').forEach(link=>{
  link.addEventListener('click', function(e){
    e.preventDefault();

    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// ACTIVE NAV ON SCROLL
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if(pageYOffset >= sectionTop){
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if(link.getAttribute("href") === "#" + current){
      link.classList.add("active");
    }
  });
});

function openLink(url){
  const el = event.currentTarget;
  el.classList.add("clicked");

  setTimeout(()=>{
    window.open(url, "_blank");
    el.classList.remove("clicked");
  }, 200);
}

const form = document.querySelector(".contact-form");

form.addEventListener("submit", function(e){
  e.preventDefault();

  const name = form.querySelector("input").value;
  const message = form.querySelector("textarea").value;

  const msg = document.createElement("div");
  msg.classList.add("message-item");

  msg.innerHTML = `
    <h4>${name}</h4>
    <p>${message}</p>
  `;

  document.getElementById("messageList").appendChild(msg);

  form.reset();
});