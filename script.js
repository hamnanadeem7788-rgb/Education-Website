console.log("Education Website Loaded Successfully");

/* ==========================
        HERO SLIDER
========================== */

const slides = document.querySelectorAll(".slide");

if (slides.length > 0) {

    let currentSlide = 0;

    function showSlide() {

        slides[currentSlide].classList.remove("active");

        currentSlide++;

        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        slides[currentSlide].classList.add("active");
    }

    setInterval(showSlide, 1500);
}


/* ==========================
        PARALLAX
========================== */

const parallaxImages = document.querySelectorAll(".parallax-img");

window.addEventListener("scroll", function () {

    let scrollValue = window.pageYOffset;

    parallaxImages.forEach(function(image) {

        image.style.transform = `translateY(${scrollValue * 0.3}px)`;

    });

});


/* ==========================
      EVENTS CALENDAR
========================== */

const monthYear = document.getElementById("monthYear");
const calendarDays = document.getElementById("calendarDays");

if (monthYear && calendarDays) {

    const today = new Date();

    const month = today.getMonth();
    const year = today.getFullYear();

    const months = [
        "January","February","March","April","May","June",
        "July","August","September","October","November","December"
    ];

    monthYear.textContent = months[month] + " " + year;

    const totalDays = new Date(year, month + 1, 0).getDate();

    for (let day = 1; day <= totalDays; day++) {

        const dayBox = document.createElement("div");

        dayBox.textContent = day;

        calendarDays.appendChild(dayBox);
    }

    

}
/* ==========================
      CONTACT FORM
========================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const successMsg = document.getElementById("successMsg");

        if (name === "" || email === "" || subject === "" || message === "") {

            alert("Please fill in all fields.");

            return;

        }

        successMsg.textContent = "Your message has been sent successfully!";

        contactForm.reset();

    });

}