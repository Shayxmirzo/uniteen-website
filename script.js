const aboutLink = document.getElementById('about-link');
const aboutSection = document.getElementById('about-section');

if (aboutLink && aboutSection) {
  aboutLink.addEventListener('click', function (e) {
    e.preventDefault();

    const targetPosition = aboutSection.offsetTop;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const duration = 1200; // increase = slower
    let start = null;

    function animationScroll(timestamp) {
      if (!start) start = timestamp;
      const progress = timestamp - start;
      const progressRatio = Math.min(progress / duration, 1);

      // ease-in-out
      const ease =
        progressRatio < 0.5
          ? 2 * progressRatio * progressRatio
          : 1 - Math.pow(-2 * progressRatio + 2, 2) / 2;

      window.scrollTo(0, startPosition + distance * ease);

      if (progress < duration) {
        requestAnimationFrame(animationScroll);
      }
    }

    requestAnimationFrame(animationScroll);
  });
}

const teacherCards = document.querySelector('.teacher-cards');
const slides = document.querySelectorAll('.teacher-cards .academy-card');
const nextBtn = document.querySelector('.arrow.right');
const prevBtn = document.querySelector('.arrow.left');

let currentIndex = 0;

function updateSlider() {
  const width = slides[0].offsetWidth + 20; // include margin-right
  teacherCards.style.transform = `translateX(-${currentIndex * width}px)`;
}

// Next button
nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlider();
});

// Previous button
prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateSlider();
});

// Adjust slider on window resize
window.addEventListener('resize', updateSlider);


const scrollUp = document.querySelector('.scroll-up');
const scrollDown = document.querySelector('.scroll-down');

const header = document.querySelector('header'); // fixed navbar
const headerHeight = header.offsetHeight;

// Collect all blocks to scroll
const scrollBlocks = [
  document.querySelector('.hero'),       // Home
  document.querySelector('.about'),      // About + Courses
  document.querySelector('.frontend'),   // Frontend part
  document.querySelector('.backend'),    // Backend part
  document.querySelector('.blue_purple'),// Teachers
  document.querySelector('.Students'),   // Students
  document.querySelector('footer')       // Footer
];


let sectionIndex = 0;

function scrollToBlock(index) {
  if (index < 0) index = 0;
  if (index >= scrollBlocks.length) index = scrollBlocks.length - 1;

  const blockTop = scrollBlocks[index].offsetTop - headerHeight; // offset for navbar
  window.scrollTo({ top: blockTop, behavior: 'smooth' });
  sectionIndex = index;
}

// Scroll down
scrollDown.addEventListener('click', () => {
  scrollToBlock(sectionIndex + 1);
});

// Scroll up
scrollUp.addEventListener('click', () => {
  scrollToBlock(sectionIndex - 1);
});

// Update sectionIndex on manual scroll
window.addEventListener('scroll', () => {
  scrollBlocks.forEach((block, i) => {
    const rect = block.getBoundingClientRect();
    if (rect.top <= headerHeight + 10 && rect.bottom >= headerHeight + 10) {
      sectionIndex = i;
    }
  });
});



const controls = document.querySelectorAll(".control");

const photo = document.querySelector(".student-photo");
const info = document.querySelector(".student-info");

const students = [
  {
    name: "Ali Valiyev",
    role: "Frontend student",
    text: "Eng yaxshi stidentlardan biri, 4 oy ichida HTML va CSSni katta qismini o`rgana oldi.",
    img: "https://th.bing.com/th/id/OIP.xvHTx-2Hl0dGQbdx7dH2mQHaE8?w=247&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    name: "Madina Karimova",
    role: "Backend student",
    text: "AI ga qiziqish katta, lekin uni juda ko`p ishlatyapti.",
    img: "https://tse3.mm.bing.net/th/id/OIP.7XpK60vEgweNkXoxwhh4swHaE7?pid=ImgDet&w=184&h=122&c=7&dpr=1.3&o=7&rm=3"
  },
  {
    name: "Sardor Aliyev",
    role: "Backend student",
    text: "Asosiy kursni tugatib, back end ni o`rganishga kirishgan.",
    img: "https://www.bing.com/th/id/OIP.Zqsg7zmPp15aMrc-EPBqFQHaLH?w=192&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2"
  },
    {
    name: "Aziz Nurmatov",
    role: "Frontend student",
    text: "IT ni universitetga kirish uchun boshlagan, lekin katta yutuqlarga erishishni boshlayapti.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvlzDdJW7iADRN1_MsMPuyOJKMO7z0X_qVbw&s"
  },
  {
    name: "Jasur Karimov",
    role: "Backend student",
    text: "Node.js bilan junior darajasida ishlay oladi.",
    img: "https://th.bing.com/th/id/OIP.aKJfWab_nITKJ5Jh6tAXQAHaHa?w=208&h=208&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    name: "Umid Rahimov",
    role: "Fullstack student",
    text: "Frilansda ishlashni boshlagan.",
    img: "https://th.bing.com/th/id/OIP.j1dsf6uoi1rWaFX5Wgy_uQHaE8?w=276&h=184&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    name: "Malika Saidova",
    role: "Frontend student",
    text: "Expert in UI/UX and modern CSS.",
    img: "https://th.bing.com/th?id=OIF.k%2fBGTaAPWmJbfHylzGcCxA&w=235&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
  name: "Dilshod Rakhimov",
  role: "Frontend student",
  text: "Frontend bilan ishlaydigan eng yaxshi student.",
  img: "https://th.bing.com/th/id/OIP.TwmR-BKT4M3LKatT7Vl6rQHaE8?w=249&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
}
];

function changeStudent(index) {

  // change active square
  document.querySelector(".control.active")
    .classList.remove("active");

  controls[index].classList.add("active");

  // change photo
  photo.style.backgroundImage = `url(${students[index].img})`;

  // change text
  info.innerHTML = `
    <h2>${students[index].name}</h2>
    <p>${students[index].role}</p>
    <p>${students[index].text}</p>
  `;
}

// click events
controls.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    changeStudent(index);
  });
});

const contactLink = document.getElementById('contact-link');
const contactSection = document.getElementById('contact-section');

if (contactLink && contactSection) {
    contactLink.addEventListener('click', function(e) {
        e.preventDefault(); // prevent default jump
        contactSection.scrollIntoView({ behavior: 'smooth' });
    });
}


// ===== CAPTCHA & Show Content =====
document.addEventListener("DOMContentLoaded", () => {
  const checkbox = document.getElementById("robotCheck");
  const button = document.getElementById("captchaContinue");
  const overlay = document.getElementById("captchaOverlay");
  const siteContent = document.getElementById("siteContent");

  // If CAPTCHA already done in this session
  if (sessionStorage.getItem("captchaDone") === "true") {
    overlay.style.display = "none";
    siteContent.classList.add("visible");
    AOS.init({ duration: 1200, once: true });
    return;
  }

  // Enable button only when checkbox is checked
  checkbox.addEventListener("change", () => {
    button.disabled = !checkbox.checked;
  });

  // Handle Continue button click
  button.addEventListener("click", () => {
    sessionStorage.setItem("captchaDone", "true"); // save in session
    overlay.style.display = "none";
    siteContent.classList.add("visible");
    AOS.init({ duration: 1200, once: true });
  });
});

// Wait until everything is loaded
window.addEventListener("load", () => {
  // Check if URL has a hash
  if (window.location.hash) {
    const targetId = window.location.hash; // e.g., "#about-section"
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      // Scroll smoothly to the element
      targetEl.scrollIntoView({ behavior: "smooth" });
    }
  }
});

function logoutUser() {
  alert("You are now logged out.");
  // Example: clear login state
  // localStorage.removeItem('userToken');
  window.location.href = 'index.html';
}

// // Show logout button if logged in
// const isLoggedIn = false; // Replace with real login check
// if (isLoggedIn) {
//   document.getElementById('logoutBtn').style.display = 'block';
//   document.querySelectorAll('.contact-actions .btn-main').forEach(btn => {
//     if (btn.innerText === 'Sign In' || btn.innerText === 'Sign Up') {
//       btn.style.display = 'none';
//     }
//   });
// }
