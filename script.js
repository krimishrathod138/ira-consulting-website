console.log("Script working!");

document.addEventListener('DOMContentLoaded', () => {
  // mobile menu toggle
  const hamburger = document.getElementById('hamburger');
  const menu = document.getElementById('menu');
  hamburger?.addEventListener('click', (e) => {
    e.stopPropagation();
    menu?.classList.toggle('show');
  });
  // close menu on outside click
  document.addEventListener('click', (e) => {
    if (!menu) return;
    if (!menu.contains(e.target) && !hamburger.contains(e.target)) menu.classList.remove('show');
  });
  // close on link click
  menu?.querySelectorAll('a')?.forEach(a => a.addEventListener('click', () => menu.classList.remove('show')));

  // set footer year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // counters (achievements)
  const counters = document.querySelectorAll('.counter');
  const animateCounter = (el, target) => {
    let current = 0;
    const duration = 1400;
    const step = Math.max(1, Math.round(target / (duration / 20)));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = current;
      }
    }, 20);
  };

  if (counters.length) {
    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const t = parseInt(el.dataset.target || '0', 10);
          animateCounter(el, t);
          o.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => obs.observe(c));
  }

  // fade-in sections on scroll
  const sections = document.querySelectorAll('.section');
  if ('IntersectionObserver' in window) {
    const sObs = new IntersectionObserver((entries) => {
      entries.forEach(ent => {
        if (ent.isIntersecting) ent.target.classList.add('visible');
      });
    }, { threshold: 0.18 });
    sections.forEach(s => sObs.observe(s));
  } else {
    // fallback
    sections.forEach(s => s.classList.add('visible'));
  }

  // optional: basic contact form prevent default (demo)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you — message sent (demo).');
      contactForm.reset();
    });
  }
});
// Auto update year
document.getElementById("year").textContent = new Date().getFullYear();

// Animated counters
const counters = document.querySelectorAll(".counter");
const speed = 200;

counters.forEach(counter => {
  const animate = () => {
    const target = +counter.getAttribute("data-target");
    const count = +counter.innerText.replace("+", "");
    const increment = target / speed;

    if (count < target) {
      counter.innerText = Math.ceil(count + increment) + "+";
      setTimeout(animate, 20);
    } else {
      counter.innerText = target + "+";
    }
  };
  animate();
});
// ===== MOBILE MENU TOGGLE =====
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");
const closeMenu = document.getElementById("closeMenu");

hamburger.addEventListener("click", () => {
  mobileMenu.classList.add("active");
});

closeMenu.addEventListener("click", () => {
  mobileMenu.classList.remove("active");
});

// Close when clicking any link
document.querySelectorAll(".mobile-menu a").forEach(link => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
  });
});



// Highlight active menu link on scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".menu a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const top = window.scrollY;
    const offset = section.offsetTop - 120;
    const height = section.offsetHeight;
    if (top >= offset && top < offset + height) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(a => {
    a.classList.remove("active");
    if (a.getAttribute("href") === `#${current}`) {
      a.classList.add("active");
    }
  });
});

document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const formData = {
    name: e.target.name.value,
    email: e.target.email.value,
    message: e.target.message.value
  };

  fetch('YOUR_WEB_APP_URL_HERE', {
    method: 'POST',
    mode: 'no-cors',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(formData)
  });

  alert('Thank you! Your message has been submitted.');
  e.target.reset();
});


MailApp.sendEmail({
  to: "your-email@gmail.com",
  subject: "New Contact Form Submission",
  htmlBody:
    "<b>Name:</b> " + data.name +
    "<br><b>Email:</b> " + data.email +
    "<br><b>Message:</b><br>" + data.message
});


document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = {
    name: e.target.name.value,
    email: e.target.email.value,
    message: e.target.message.value
  };

  // Replace this with your Google Apps Script Web App URL
  const scriptURL = "YOUR_WEB_APP_URL_HERE";

  fetch(scriptURL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData)
  })
  .then(() => {
    alert("✅ Thank you! Your message has been submitted.");
    e.target.reset();
  })
  .catch((error) => {
    alert("❌ Something went wrong. Please try again.");
    console.error("Error!", error.message);
  });
});


function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    new Date(),
    data.name,
    data.email,
    data.message
  ]);

  return ContentService.createTextOutput(
    JSON.stringify({ result: 'success', message: 'Form data added successfully!' })
  ).setMimeType(ContentService.MimeType.JSON);
}


// Hero content animation on scroll
document.addEventListener("DOMContentLoaded", () => {
  const heroCard = document.querySelector(".hero-card");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          heroCard.classList.add("visible");
        }
      });
    },
    { threshold: 0.3 }
  );

  if (heroCard) {
    observer.observe(heroCard);
  }
});



// Continuous typing animation loop
setInterval(() => {
  const text = document.querySelector(".typing-text");
  if (text) {
    text.style.animation = "none";
    void text.offsetWidth; // trigger reflow (restart trick)
    text.style.animation =
      "typing 3.5s steps(32, end) forwards, fadeSlide 1s ease-out 3.5s forwards, hideText 0s 8s forwards";
  }
}, 9000);


// Continuous smooth typing animation loop
setInterval(() => {
  const text = document.querySelector(".typing-text");
  if (text) {
    text.style.animation = "none";
    void text.offsetWidth; // trigger reflow (restart trick)
    text.style.animation =
      "typing 4s steps(32, end) forwards, fadeSlide 1s ease-out 4s forwards, hold 1s 5s forwards, fadeOut 1s ease-in 6s forwards";
  }
}, 9000);


// Continuous typing animation with no pause
document.addEventListener("DOMContentLoaded", () => {
  const text = document.querySelector(".typing-text");

  if (text) {
    const restartAnimation = () => {
      text.style.animation = "none";
      void text.offsetWidth; // trigger reflow
      text.style.animation =
        "typing 3.5s steps(32, end) forwards, fadeSlide 0.6s ease-out 3.5s forwards, fadeOut 0.8s ease-in 4.2s forwards";
    };

    restartAnimation();
    setInterval(restartAnimation, 4600); // restart immediately after fade-out
  }
});



// Run typing animation once (continuous floating after)
document.addEventListener("DOMContentLoaded", () => {
  const text = document.querySelector(".typing-text");
  if (text) {
    text.style.animation =
      "typing 3.5s steps(32, end) forwards, fadeSlide 1s ease-out 3.5s forwards, floating 4s ease-in-out infinite 4.5s";
  }
});


// Floating Bottom Search
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("floatingSearchBtn");
  const panel = document.getElementById("bottomSearchPanel");
  const closeBtn = document.getElementById("closeSearchPanel");
  const input = document.getElementById("bottomSearchInput");
  const resultsEl = document.getElementById("bottomSearchResults");

  const data = [
    { name: "Krimish Rathod", role: "Founder & Managing Director", location: "Mumbai" },
    { name: "Raj Patel", role: "Investment Analyst", location: "Delhi" },
    { name: "Anita Rao", role: "Partner", location: "Bangalore" },
    { name: "Vikram Shah", role: "Financial Advisor", location: "Mumbai" },
  ];

  btn.addEventListener("click", () => {
    panel.classList.add("open");
    input.focus();
  });

  closeBtn.addEventListener("click", () => {
    panel.classList.remove("open");
    input.value = "";
    resultsEl.innerHTML = `<p class="empty-msg">Start typing to search...</p>`;
  });

  input.addEventListener("input", () => {
    const query = input.value.toLowerCase();
    const filtered = data.filter(item =>
      item.name.toLowerCase().includes(query) ||
      item.role.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query)
    );

    if (!query) {
      resultsEl.innerHTML = `<p class="empty-msg">Start typing to search...</p>`;
      return;
    }

    if (filtered.length === 0) {
      resultsEl.innerHTML = `<p class="empty-msg">No results found</p>`;
      return;
    }

    resultsEl.innerHTML = filtered.map(item => `
      <div class="result-card">
        <h4>${item.name}</h4>
        <p>${item.role} — ${item.location}</p>
      </div>
    `).join("");
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("accelSearchBtn");
  const box = document.getElementById("accelSearchBox");
  const close = document.getElementById("accelCloseBtn");
  const input = document.getElementById("accelSearchInput");
  const results = document.getElementById("accelResults");

  // Sample data — replace this with your actual team or people list
  const data = [
    { name: "Krimish Rathod", role: "Founder & Managing Director", location: "Mumbai" },
    { name: "Anita Rao", role: "Investment Partner", location: "Bangalore" },
    { name: "Raj Patel", role: "Analyst", location: "Delhi" },
    { name: "Vikram Shah", role: "Advisor", location: "Mumbai" },
  ];

  // Open search
  btn.addEventListener("click", () => {
    box.classList.add("open");
    input.focus();
  });

  // Close search
  close.addEventListener("click", () => {
    box.classList.remove("open");
    input.value = "";
    results.innerHTML = `<p class="empty-msg">Start typing to search...</p>`;
  });

  // Click outside to close
  document.addEventListener("click", (e) => {
    if (!box.contains(e.target) && !btn.contains(e.target)) {
      box.classList.remove("open");
    }
  });

  // Live search
  input.addEventListener("input", () => {
    const q = input.value.toLowerCase().trim();
    if (!q) {
      results.innerHTML = `<p class="empty-msg">Start typing to search...</p>`;
      return;
    }

    const filtered = data.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q)
    );

    if (filtered.length === 0) {
      results.innerHTML = `<p class="empty-msg">No results found</p>`;
      return;
    }

    results.innerHTML = filtered
      .map(
        (item) => `
        <div class="result-item">
          <h4>${item.name}</h4>
          <p>${item.role} — ${item.location}</p>
        </div>
      `
      )
      .join("");
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("searchButton");
  const box = document.getElementById("searchBox");
  const close = document.getElementById("closeSearch");
  const input = document.getElementById("searchInput");
  const results = document.getElementById("searchResults");

  // Example data (you can change names later)
  const data = [
    { name: "Krimish Rathod", role: "Founder & Managing Director", location: "Mumbai" },
    { name: "Anita Rao", role: "Partner", location: "Bangalore" },
    { name: "Raj Patel", role: "Analyst", location: "Delhi" },
    { name: "Vikram Shah", role: "Advisor", location: "Mumbai" }
  ];

  btn.addEventListener("click", () => {
    box.classList.add("open");
    input.focus();
  });

  close.addEventListener("click", () => {
    box.classList.remove("open");
    input.value = "";
    results.innerHTML = '<p class="empty">Start typing to search...</p>';
  });

  document.addEventListener("click", (e) => {
    if (!box.contains(e.target) && !btn.contains(e.target)) {
      box.classList.remove("open");
    }
  });

  input.addEventListener("input", () => {
    const q = input.value.toLowerCase().trim();
    if (!q) {
      results.innerHTML = '<p class="empty">Start typing to search...</p>';
      return;
    }

    const filtered = data.filter(
      item =>
        item.name.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q)
    );

    if (filtered.length === 0) {
      results.innerHTML = '<p class="empty">No results found</p>';
      return;
    }

    results.innerHTML = filtered.map(
      item => `<div class="result-item"><h4>${item.name}</h4><p>${item.role} — ${item.location}</p></div>`
    ).join("");
  });
});



// === Accel-style Floating Search ===
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("accelSearchBtn");
  const box = document.getElementById("accelSearchBox");
  const close = document.getElementById("accelCloseBtn");
  const input = document.getElementById("accelSearchInput");
  const results = document.getElementById("accelResults");

  const data = [
    { name: "Krimish Rathod", role: "Founder & Managing Director", location: "Mumbai" },
    { name: "Anita Rao", role: "Partner", location: "Bangalore" },
    { name: "Raj Patel", role: "Analyst", location: "Delhi" },
    { name: "Vikram Shah", role: "Advisor", location: "Mumbai" }
  ];

  btn.addEventListener("click", () => {
    box.classList.add("open");
    input.focus();
  });

  close.addEventListener("click", () => {
    box.classList.remove("open");
    input.value = "";
    results.innerHTML = `<p class='empty-msg'>Start typing to search...</p>`;
  });

  document.addEventListener("click", (e) => {
    if (!box.contains(e.target) && !btn.contains(e.target)) box.classList.remove("open");
  });

  input.addEventListener("input", () => {
    const q = input.value.toLowerCase().trim();
    if (!q) {
      results.innerHTML = `<p class='empty-msg'>Start typing to search...</p>`;
      return;
    }
    const filtered = data.filter(
      item =>
        item.name.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q)
    );
    results.innerHTML =
      filtered.length === 0
        ? `<p class='empty-msg'>No results found</p>`
        : filtered
            .map(
              item =>
                `<div class='result-item'><h4>${item.name}</h4><p>${item.role} — ${item.location}</p></div>`
            )
            .join("");
  });
});


// === Accel-style Floating Search ===
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("accelSearchBtn");
  const box = document.getElementById("accelSearchBox");
  const close = document.getElementById("accelCloseBtn");
  const input = document.getElementById("accelSearchInput");
  const results = document.getElementById("accelResults");

  const data = [
    { name: "Krimish Rathod", role: "Founder & Managing Director", location: "Mumbai" },
    { name: "Anita Rao", role: "Partner", location: "Bangalore" },
    { name: "Raj Patel", role: "Analyst", location: "Delhi" },
    { name: "Vikram Shah", role: "Advisor", location: "Mumbai" }
  ];

  btn.addEventListener("click", () => {
    box.classList.add("open");
    input.focus();
  });

  close.addEventListener("click", () => {
    box.classList.remove("open");
    input.value = "";
    results.innerHTML = `<p class='empty-msg'>Start typing to search...</p>`;
  });

  document.addEventListener("click", (e) => {
    if (!box.contains(e.target) && !btn.contains(e.target)) {
      box.classList.remove("open");
    }
  });

  input.addEventListener("input", () => {
    const q = input.value.toLowerCase().trim();
    if (!q) {
      results.innerHTML = `<p class='empty-msg'>Start typing to search...</p>`;
      return;
    }
    const filtered = data.filter(
      item =>
        item.name.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q)
    );
    results.innerHTML =
      filtered.length === 0
        ? `<p class='empty-msg'>No results found</p>`
        : filtered
            .map(
              item =>
                `<div class='result-item'><h4>${item.name}</h4><p>${item.role} — ${item.location}</p></div>`
            )
            .join("");
  });
});


window.addEventListener("scroll", () => {
  document.querySelector(".header").classList.toggle("scrolled", window.scrollY > 10);
});



// --- continuous industries marquee (paste into script.js or before </body>) ---
document.addEventListener('DOMContentLoaded', () => {
  const wrapper = document.querySelector('.industries-wrapper');
  if (!wrapper) return;

  // If already converted, stop
  if (wrapper.dataset.marquee === 'true') return;

  // Create marquee container and track
  const marquee = document.createElement('div');
  marquee.className = 'industries-marquee';

  const track = document.createElement('div');
  track.className = 'marquee-track';

  // Move all industry boxes into the track
  const boxes = Array.from(wrapper.querySelectorAll('.industry-box'));
  if (boxes.length === 0) return;

  boxes.forEach(box => {
    // remove inline overflow/scroll behaviours that conflict
    box.style.flex = '0 0 auto';
    box.style.display = 'inline-flex';
    track.appendChild(box);
  });

  // Append track to marquee, and replace wrapper in DOM with marquee
  marquee.appendChild(track);
  wrapper.parentNode.replaceChild(marquee, wrapper);

  // Clone the track so content repeats seamlessly
  const trackClone = track.cloneNode(true);
  marquee.appendChild(trackClone);

  // Force layout then measure width
  // We need total width of one track (sum of child widths + gaps)
  requestAnimationFrame(() => {
    // ensure styles computed
    const trackWidth = track.getBoundingClientRect().width;

    // avoid zero or tiny widths
    if (!trackWidth || trackWidth < 10) return;

    // create a unique keyframe name
    const animName = 'marqueeScroll';

    // remove previous style tag if exists for this marquee
    const existingStyle = document.getElementById('marquee-style');
    if (existingStyle) existingStyle.remove();

    // duration: adjust pixels->seconds ratio (you can tweak pxPerSec to change speed)
    const pxPerSec = 120; // 120 px per second => bigger = faster
    const duration = Math.max(10, Math.round(trackWidth / pxPerSec));

    // inject keyframes that move the track left by its width
    const styleEl = document.createElement('style');
    styleEl.id = 'marquee-style';
    styleEl.innerHTML = `
      @keyframes ${animName} {
        0% { transform: translateX(0); }
        100% { transform: translateX(-${trackWidth}px); }
      }
      .marquee-track {
        animation: ${animName} ${duration}s linear infinite;
        will-change: transform;
      }
    `;
    document.head.appendChild(styleEl);

    // Mark as converted
    marquee.dataset.marquee = 'true';

    // Pause animation on visibility change to save CPU (optional)
    document.addEventListener('visibilitychange', () => {
      const tracks = document.querySelectorAll('.marquee-track');
      tracks.forEach(t => {
        t.style.animationPlayState = document.hidden ? 'paused' : 'running';
      });
    });
  });
});



// ===== Continuous Typing Animation =====
document.addEventListener("DOMContentLoaded", () => {
  const textElement = document.getElementById("typing-text");
  const phrases = [
    "Where Indian Innovation Meets Global Ambition",
    "Empowering Growth Through Financial Expertise",
    "Building Bridges Between Capital and Creativity"
  ];
  const typingSpeed = 100; // ms per letter
  const erasingSpeed = 50; // ms per letter
  const delayBetween = 2000; // pause before erasing

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const current = phrases[phraseIndex];
    if (!isDeleting) {
      // typing
      textElement.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(type, delayBetween);
        return;
      }
    } else {
      // deleting
      textElement.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }
    setTimeout(type, isDeleting ? erasingSpeed : typingSpeed);
  }

  type();
});



document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".counter");

  counters.forEach(counter => {
    counter.innerText = "0";

    const updateCounter = () => {
      const target = +counter.getAttribute("data-target");
      const current = +counter.innerText;

      const increment = target / 200; // smoother speed

      if (current < target) {
        counter.innerText = `${Math.ceil(current + increment)}`;
        setTimeout(updateCounter, 10);
      } else {
        counter.innerText = `${target}+`; // add plus sign
      }
    };

    updateCounter();
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".counter");

  counters.forEach(counter => {
    counter.innerText = "0";

    const updateCounter = () => {
      const target = +counter.getAttribute("data-target");
      const current = +counter.innerText;
      const increment = target / 200;

      if (current < target) {
        counter.innerText = `${Math.ceil(current + increment)}`;
        setTimeout(updateCounter, 10);
      } else {
        counter.innerText = `${target}+`; // add the PLUS SIGN
      }
    };

    updateCounter();
  });
});



document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".counter");

  counters.forEach(counter => {
    counter.innerText = "0";

    const updateCounter = () => {
      const target = parseInt(counter.getAttribute("data-target"));
      const current = parseInt(counter.innerText);

      const increment = Math.ceil(target / 100);

      if (current < target) {
        counter.innerText = current + increment;
        setTimeout(updateCounter, 20);
      } else {
        counter.innerText = target + "+"; // show PLUS sign
      }
    };

    updateCounter();
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".counter");

  counters.forEach(counter => {
    const target = Number(counter.dataset.target);
    let current = 0;

    const step = Math.max(1, Math.ceil(target / 50));

    const update = () => {
      current += step;

      if (current < target) {
        counter.textContent = current;
        requestAnimationFrame(update);
      } else {
        counter.textContent = target + "+"; // ✅ ALWAYS ADD +
      }
    };

    update();
  });
});


