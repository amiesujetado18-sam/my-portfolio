// Create drifting fireflies on each page.
const fireflyContainer = document.querySelector(".fireflies");
if (fireflyContainer) {
  for (let i = 0; i < 38; i++) {
    const dot = document.createElement("span");
    dot.className = "firefly";
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.top = `${Math.random() * 100}%`;
    dot.style.setProperty("--duration", `${6 + Math.random() * 10}s`);
    dot.style.setProperty("--dx", `${-45 + Math.random() * 90}px`);
    dot.style.setProperty("--dy", `${-50 + Math.random() * 100}px`);
    dot.style.animationDelay = `${Math.random() * 10}s`;
    fireflyContainer.appendChild(dot);
  }
}

// Mobile menu.
const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".navigation");
if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const open = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "✕" : "☰";
  });
}

// Contact form demo. Add your email below to open a pre-filled email.
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const feedback = document.getElementById("formMessage");
    const yourEmail = ""; // Example: "yourname@gmail.com"

    if (!name || !email || !message) {
      feedback.textContent = "Please complete every field.";
      return;
    }
    if (!yourEmail) {
      feedback.textContent = "Thank You";
      return;
    }
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\\n\\n${message}`);
    window.location.href = `mailto:${yourEmail}?subject=${subject}&body=${body}`;
    feedback.textContent = "Opening your email application...";
  });
}

// Sound button is intentionally a visual control until you add an audio file.
const soundButton = document.querySelector(".sound-toggle");
if (soundButton) {
  soundButton.addEventListener("click", () => {
    alert("Forest ambience can be added here when you have an audio file. Browsers require visitors to start sound themselves.");
  });
}
