const giftButton = document.getElementById('giftButton');
const intro = document.getElementById('intro');
const reveal = document.getElementById('reveal');
const clickHint = document.getElementById('clickHint');
const confettiLayer = document.getElementById('confettiLayer');

function celebrate() {
  const pieces = ['🎀', '✦', '♡', '●', '▰', '✧'];
  const colors = ['#e78eaa', '#f2c66d', '#c8a8dc', '#f5b9c9', '#d96f91', '#fff0e3'];
  for (let i = 0; i < 90; i++) {
    const bit = document.createElement('span');
    bit.className = 'confetti-piece';
    bit.textContent = pieces[Math.floor(Math.random() * pieces.length)];
    bit.style.left = `${Math.random() * 100}vw`;
    bit.style.color = colors[Math.floor(Math.random() * colors.length)];
    bit.style.fontSize = `${10 + Math.random() * 13}px`;
    bit.style.setProperty('--drift', `${Math.random() * 220 - 110}px`);
    bit.style.animationDuration = `${2.2 + Math.random() * 2.8}s`;
    bit.style.animationDelay = `${Math.random() * 0.8}s`;
    confettiLayer.appendChild(bit);
    window.setTimeout(() => bit.remove(), 6000);
  }
}

giftButton.addEventListener('click', () => {
  giftButton.classList.add('opened');
  celebrate();
  window.setTimeout(() => {
    intro.hidden = true;
    reveal.hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    celebrate();
  }, 450);
});
