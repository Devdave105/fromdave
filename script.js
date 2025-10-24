// Floating hearts animation
const heartsContainer = document.querySelector('.hearts');
setInterval(() => {
  const heart = document.createElement('span');
  heart.style.left = Math.random() * window.innerWidth + 'px';
  heart.style.background = Math.random() > 0.5 ? '#ff6fa3' : '#b983ff';
  heart.style.animationDuration = (5 + Math.random() * 5) + 's';
  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 8000);
}, 400);

// Hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('open');
});

// Animate hamburger lines
hamburger.addEventListener('click', () => {
  const spans = hamburger.querySelectorAll('span');
  spans[0].classList.toggle('rotate-down');
  spans[1].classList.toggle('fade-out');
  spans[2].classList.toggle('rotate-up');
});


// Love Note Generator
const generateBtn = document.getElementById('generateBtn');
const noteText = document.getElementById('noteText');

const notes = [
  "You're my favorite reason to smile 💕",
  "Every moment with you feels like magic ✨",
  "You're not just my love, you're my world 🌍",
  "Your heart is my favorite place to be 💖",
  "When I see you, I see my forever 💫",
  "You are my sunshine on cloudy days ☀️",
  "My heart beats your name, Blessing 💗"
];

generateBtn.addEventListener('click', () => {
  const randomNote = notes[Math.floor(Math.random() * notes.length)];
  noteText.classList.remove('hidden');
  noteText.classList.add('show');
  noteText.textContent = "";
  
  // Typing effect
  let i = 0;
  function typeEffect() {
    if (i < randomNote.length) {
      noteText.textContent += randomNote.charAt(i);
      i++;
      setTimeout(typeEffect, 50);
    }
  }
  typeEffect();
});


// Scroll reveal animation for Our Story section
const storyItems = document.querySelectorAll('.story');

window.addEventListener('scroll', () => {
  const triggerBottom = window.innerHeight * 0.8;
  
  storyItems.forEach(story => {
    const storyTop = story.getBoundingClientRect().top;
    
    if (storyTop < triggerBottom) {
      story.classList.add('show');
    } else {
      story.classList.remove('show');
    }
  });
});
// Fade-in gallery on scroll
const gallerySection = document.querySelector('.gallery');
window.addEventListener('scroll', () => {
  const sectionTop = gallerySection.getBoundingClientRect().top;
  if (sectionTop < window.innerHeight * 0.8) {
    gallerySection.classList.add('visible');
  }
});


// Fade-in animation for Reasons section
const reasons = document.querySelectorAll('.reason');

window.addEventListener('scroll', () => {
  const triggerBottom = window.innerHeight * 0.8;
  reasons.forEach(reason => {
    const reasonTop = reason.getBoundingClientRect().top;
    if (reasonTop < triggerBottom) {
      reason.classList.add('show');
    }
  });
});
// Optional floating hearts effect
const showcase = document.querySelector('.blessing-showcase');

setInterval(() => {
  const heart = document.createElement('span');
  heart.classList.add('heart');
  heart.innerHTML = '💗';
  heart.style.left = Math.random() * 100 + '%';
  showcase.appendChild(heart);

  setTimeout(() => heart.remove(), 4000);
}, 600);

// Thought input interaction
const thoughtInput = document.getElementById('blessingThought');
const sendBtn = document.getElementById('sendThought');
const displayThought = document.getElementById('displayThought');

sendBtn.addEventListener('click', () => {
  const message = thoughtInput.value.trim();
  if (message) {
    displayThought.innerHTML = `<span>💞 Blessing says:</span> "${message}"`;
    thoughtInput.value = '';
  } else {
    displayThought.innerHTML = `<span>💬</span> Please type something first, beautiful.`;
  }
});
// Auto year update
document.getElementById("year").textContent = new Date().getFullYear();
