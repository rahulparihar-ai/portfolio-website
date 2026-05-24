
// AOS ANIMATION //

AOS.init({
  duration: 800,
  easing: "ease-in-out",
  once: true,
  offset: 50
});

const hamburger =
document.getElementById("hamburger");
const navLinks =
document.getElementById("navLinks");
if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
  document
  .querySelectorAll(".nav-links a")
  .forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}


// THEME TOGGLE

const themeToggle =
document.getElementById("themeToggle");
const body = document.body;
if (themeToggle) {
  const themeIcon =
  themeToggle.querySelector("i");
  const savedTheme =
  localStorage.getItem("theme");
  if (savedTheme === "light") {
    body.classList.add("light-mode");
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
  }
  themeToggle.addEventListener("click", () => {
    body.classList.toggle("light-mode");
    if (body.classList.contains("light-mode")) {
      themeIcon.classList.remove("fa-moon");
      themeIcon.classList.add("fa-sun");
      localStorage.setItem("theme", "light");
    }
    else {
      themeIcon.classList.remove("fa-sun");
      themeIcon.classList.add("fa-moon");
      localStorage.setItem("theme", "dark");
    }
  });
}

const contactForm =
document.getElementById("contactForm");


if(contactForm){

  contactForm.addEventListener("submit",
  async function(e){

    e.preventDefault();

    const formData =
    new FormData(contactForm);

    const response =
    await fetch(contactForm.action, {

      method: "POST",

      body: formData,

      headers: {
        'Accept': 'application/json'
      }

    });


    if(response.ok){

      alert("Message sent successfully.");

      contactForm.reset();

    }

    else{

      alert("Something went wrong.");

    }

  });

}

// // CONTACT FORM
// const contactForm =
// document.getElementById("contactForm");
// if (contactForm) {
//   contactForm.addEventListener("submit", function (e) {
//     e.preventDefault();
//     alert("Message sent successfully.");
//     this.reset();
//   });
// }