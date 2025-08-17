// Create floating hearts
function createFloatingHearts() {
  const heart = document.createElement("div");
  heart.className = "floating-heart";
  heart.innerHTML = "❤";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.top = Math.random() * 100 + "vh";
  heart.style.fontSize = Math.random() * 20 + 10 + "px";
  heart.style.opacity = Math.random() * 0.5 + 0.3;
  heart.style.animationDuration = Math.random() * 6 + 4 + "s";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 10000);
}

// Generate hearts periodically
setInterval(createFloatingHearts, 500);

// Kiss button interaction
const kissBtn = document.getElementById("kissBtn");
const kissMessage = document.getElementById("kissMessage");

kissBtn.addEventListener("click", function () {
  kissMessage.style.display = "block";

  // Create heart explosion
  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.className = "floating-heart";
      heart.innerHTML = "❤";
      heart.style.left = "50%";
      heart.style.top = "50%";
      heart.style.fontSize = Math.random() * 20 + 10 + "px";
      heart.style.opacity = 1;
      heart.style.animation = `heart-explode ${
        Math.random() * 2 + 1
      }s ease-out forwards`;
      document.body.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 1000);
    }, i * 100);
  }

  // Hide message after some time
  setTimeout(() => {
    kissMessage.style.display = "none";
  }, 5000);
});

// Add heart explode animation
const style = document.createElement("style");
style.innerHTML = `
            @keyframes heart-explode {
                0% {
                    transform: translate(-50%, -50%) scale(0);
                    opacity: 1;
                }
                100% {
                    transform: translate(${Math.random() * 200 - 100}px, ${
  Math.random() * 200 - 100
}px) scale(1);
                    opacity: 0;
                }
            }
        `;
document.head.appendChild(style);

// Make memory items interactive
const memoryItems = document.querySelectorAll(".memory-item");
memoryItems.forEach((item) => {
  item.addEventListener("click", function () {
    this.classList.toggle("zoomed");
  });
});

// Typewriter effect for love letter (optional)
function typeWriter(element, text, i = 0) {
  if (i < text.length) {
    element.innerHTML += text.charAt(i);
    i++;
    setTimeout(() => typeWriter(element, text, i), 20);
  }
}

// Uncomment to enable typewriter effect
/*const letterContent = document.querySelector('.letter-content');
 const originalText = letterContent.innerHTML;
letterContent.innerHTML = '';
 typeWriter(letterContent, originalText);
*/