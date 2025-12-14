let sidemenu = document.getElementById("sidemenu");

function openmenu() {
  sidemenu.style.right = "0";
}

function closemenu() {
  sidemenu.style.right = "-250px";
}


// -Featured Courses

const cards = document.querySelectorAll('.card_course');

  function revealOnScroll() {
    const windowHeight = window.innerHeight;

    cards.forEach(card => {
      const cardTop = card.getBoundingClientRect().top;

      if (cardTop < windowHeight - 100) { // card 100px dikhne par
        card.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll);
  window.addEventListener('load', revealOnScroll);