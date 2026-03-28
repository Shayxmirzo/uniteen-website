document.getElementById("showTeachersBtn").addEventListener("click", function () {
  document.getElementById("teachers").scrollIntoView({
    behavior: "smooth"
  });
});
// Carousel
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const carousel = document.querySelector('.teachers-carousel');

const cardsPerPage = 2;
const cardWidth = 480 + 40; // card width + gap
let currentPage = 0;

const carouselCards = document.querySelectorAll('.teacher-card');
const totalPages = Math.ceil(carouselCards.length / cardsPerPage);

function updateCarousel() {
  carousel.scrollTo({
    left: currentPage * cardWidth * cardsPerPage,
    behavior: 'smooth'
  });

  // Disable arrows at edges
  prevBtn.disabled = currentPage === 0;
  nextBtn.disabled = currentPage >= totalPages - 1;
}

// Arrow clicks
nextBtn.addEventListener('click', () => {
  if (currentPage < totalPages - 1) {
    currentPage++;
    updateCarousel();
  }
});

prevBtn.addEventListener('click', () => {
  if (currentPage > 0) {
    currentPage--;
    updateCarousel();
  }
});

// Start at first page
updateCarousel();


// Teacher card selection + big request button
const selectionCards = document.querySelectorAll('.teacher-card');
const bigRequestBtn = document.getElementById('bigRequestBtn');
let selectedTeacher = null;

selectionCards.forEach(card => {

  // Stop clicks on inputs and inner buttons from triggering card selection
  const inputsAndButtons = card.querySelectorAll('input, button');
  inputsAndButtons.forEach(el => {
    el.addEventListener('click', function(event) {
      event.stopPropagation();
    });
  });

  // Card click selection
  card.addEventListener('click', function() {
    if (this.classList.contains('selected')) {
      this.classList.remove('selected');
      selectedTeacher = null;
      bigRequestBtn.classList.remove('active');
      bigRequestBtn.disabled = true;
    } else {
      selectionCards.forEach(c => c.classList.remove('selected'));
      this.classList.add('selected');
      selectedTeacher = this;
      bigRequestBtn.classList.add('active');
      bigRequestBtn.disabled = false;
    }
  });
});


function showError(text) {
  const msg = document.getElementById('formMessage');
  msg.textContent = text;
  msg.classList.add('show');

  setTimeout(() => {
    msg.classList.remove('show');
  }, 2500);
}

bigRequestBtn.addEventListener('click', function () {

  if (!selectedTeacher) return;

  const inputs = selectedTeacher.querySelectorAll('input');

  const times = inputs[0].value.trim();
  const hours = inputs[1].value.trim();

  if (
    times === '' ||
    hours === '' ||
    times <= 0 ||
    hours <= 0
  ) {
    showError("Sorry, you did not write numbers");
    return;
  }

  // ✅ SUCCESS
 document.getElementById('successOverlay').classList.add('show');
document.body.style.overflow = 'hidden';
});

document.getElementById('stayHereBtn').addEventListener('click', () => {
  document.getElementById('successOverlay').classList.remove('show');
  document.body.style.overflow = 'auto';
});