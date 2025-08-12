function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    const revealPoint = 150;

    if (elementTop < windowHeight - revealPoint) {
      reveals[i].classList.add('active');
    } else {
      reveals[i].classList.remove('active');
    }
  }
}

// #iletisim elementine reveal class ekle (HTML veya JS ile)
document.getElementById('iletisim').classList.add('reveal');

// Scroll ve load eventlerine bağla
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);