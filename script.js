/* ============================================
   CONFIG — YOUR DETAILS (KEYS ADDED)
   ============================================ */
const GITHUB_USERNAME = "abdube1"; 

const EMAILJS_CONFIG = {
  PUBLIC_KEY: "iFf_Eq5To1Qz0df1P",     // ✅ Your Public Key
  SERVICE_ID: "service_bp0uxfp",       // ✅ Your Service ID
  TEMPLATE_ID: "template_0kzy9m7",     // ✅ Your Template ID
  TO_EMAIL: "dubeabas4@gmail.com",     // ✅ Your Email
};

if (window.emailjs) {
  emailjs.init({ publicKey: EMAILJS_CONFIG.PUBLIC_KEY });
}

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- 1. PRELOADER ---------- */
  const preloader = document.getElementById("preloader");
  window.addEventListener("load", () => {
    preloader.classList.add("hidden");
    setTimeout(() => preloader.remove(), 600);
  });

  /* ---------- 2. DYNAMIC YEAR ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- 3. DARK / LIGHT THEME ---------- */
  const themeBtn = document.getElementById("themeBtn");
  const themeIcon = themeBtn.querySelector("i");
  const root = document.documentElement;

  if (localStorage.getItem("portfolio-theme") === "dark") {
    root.setAttribute("data-theme", "dark");
    themeIcon.className = "fa-solid fa-sun";
  }

  themeBtn.addEventListener("click", () => {
    const isDark = root.getAttribute("data-theme") === "dark";
    if (isDark) {
      root.removeAttribute("data-theme");
      themeIcon.className = "fa-solid fa-moon";
      localStorage.setItem("portfolio-theme", "light");
    } else {
      root.setAttribute("data-theme", "dark");
      themeIcon.className = "fa-solid fa-sun";
      localStorage.setItem("portfolio-theme", "dark");
    }
  });

  /* ---------- 4. MOBILE MENU ---------- */
  const menuBtn = document.getElementById("menuBtn");
  const menuIcon = menuBtn.querySelector("i");
  const nav = document.getElementById("nav");

  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("open");
    menuIcon.className = nav.classList.contains("open")
      ? "fa-solid fa-xmark"
      : "fa-solid fa-bars";
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuIcon.className = "fa-solid fa-bars";
    });
  });

  /* ---------- 5. HEADER SCROLL EFFECT ---------- */
  const header = document.getElementById("header");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 50);
  });

  /* ---------- 6. ACTIVE NAV LINK ON SCROLL ---------- */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function updateActiveLink() {
    const scrollPos = window.scrollY + 120;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (scrollPos >= top && scrollPos < bottom) {
        const id = section.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  }
  window.addEventListener("scroll", updateActiveLink);
  updateActiveLink();

  /* ---------- 7. TYPING EFFECT ---------- */
  const typedElement = document.getElementById("typed");
  const roles = [
    "3rd Year CS Student",
    "Front-End Developer",
    "UI/UX Enthusiast",
    "Problem Solver",
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typedElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentRole.length) {
      speed = 1800; 
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 400; 
    }

    setTimeout(typeEffect, speed);
  }
  typeEffect();

  /* ---------- 8. SCROLL REVEAL ANIMATION ---------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  /* ---------- 9. SKILL BAR ANIMATION ---------- */
  const barObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.width = `${entry.target.dataset.progress}%`;
          barObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  document.querySelectorAll(".bar-fill").forEach((bar) => barObserver.observe(bar));

  /* ---------- 10. BACK TO TOP ---------- */
  const backTop = document.getElementById("backTop");
  window.addEventListener("scroll", () => {
    backTop.classList.toggle("show", window.scrollY > 400);
  });
  backTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- 11. CONTACT FORM ---------- */
  const form = document.getElementById("contactForm");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const formStatus = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");
  const originalBtnHTML = submitBtn.innerHTML;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function clearErrors() {
    [nameInput, emailInput, messageInput].forEach((i) => i.classList.remove("invalid"));
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    formStatus.className = "form-status";
    formStatus.textContent = "";
  }

  function showStatus(type, message, icon) {
    formStatus.className = `form-status show ${type}`;
    formStatus.innerHTML = `<i class="${icon}"></i> ${message}`;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearErrors();

    let isValid = true;

    if (nameInput.value.trim() === "") {
      nameError.textContent = "Please enter your name.";
      nameInput.classList.add("invalid");
      isValid = false;
    }

    if (!emailRegex.test(emailInput.value.trim())) {
      emailError.textContent = "Please enter a valid email address.";
      emailInput.classList.add("invalid");
      isValid = false;
    }

    if (messageInput.value.trim().length < 10) {
      messageError.textContent = "Message must be at least 10 characters.";
      messageInput.classList.add("invalid");
      isValid = false;
    }

    if (!isValid) return;

    // Check if EmailJS is configured (this is now successfully bypassed)
    if (
      EMAILJS_CONFIG.PUBLIC_KEY === "YOUR_PUBLIC_KEY" ||
      EMAILJS_CONFIG.SERVICE_ID === "YOUR_SERVICE_ID" ||
      EMAILJS_CONFIG.TEMPLATE_ID === "YOUR_TEMPLATE_ID"
    ) {
      showStatus("error", "Form not configured yet. Add your EmailJS keys in abas.js.", "fa-solid fa-triangle-exclamation");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
    showStatus("sending", "Sending your message...", "fa-solid fa-paper-plane");

    try {
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        {
          from_name: nameInput.value.trim(),
          from_email: emailInput.value.trim(),
          subject: subjectInput.value.trim() || "Portfolio Contact",
          message: messageInput.value.trim(),
          to_email: EMAILJS_CONFIG.TO_EMAIL,
        }
      );
      showStatus("success", "Message sent successfully! I'll get back to you soon.", "fa-solid fa-circle-check");
      form.reset();
    } catch (error) {
      console.error("EmailJS error:", error);
      showStatus("error", "Something went wrong. Please try again or email me directly.", "fa-solid fa-circle-xmark");
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHTML;
    }
  });

  [nameInput, emailInput, messageInput].forEach((input) => {
    input.addEventListener("input", () => input.classList.remove("invalid"));
  });

  /* ---------- 12. CV / RESUME PDF DOWNLOAD ---------- */
  (function initCvDownload() {
    const btn = document.getElementById("downloadCvBtn");
    const cv = document.getElementById("cvTemplate");
    if (!btn || !cv) return;

    btn.addEventListener("click", async () => {
      if (typeof html2pdf === "undefined") {
        alert("PDF library still loading. Try again in a moment.");
        return;
      }
      const original = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Generating...';

      try {
        await html2pdf()
          .set({
            margin: 0,
            filename: "ABAS-DUBE-CV.pdf",
            image: { type: "jpeg", quality: 0.98 },
            html2canvas: { scale: 3, useCORS: true },
            jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
          })
          .from(cv)
          .save();
      } catch (err) {
        console.error(err);
        alert("Could not generate PDF. Try again.");
      } finally {
        btn.disabled = false;
        btn.innerHTML = original;
      }
    });
  })();

  /* ---------- 13. GITHUB WIDGETS (with fallback) ---------- */
  (function initGitHub() {
    const statsEl = document.getElementById("githubStats");
    const langsEl = document.getElementById("githubLangs");

    if (!GITHUB_USERNAME || GITHUB_USERNAME === "yourusername") return;

    function loadImage(img, url) {
      if (!img) return;
      const testImg = new Image();
      testImg.onload = () => {
        img.src = url;
        img.classList.add("loaded");
      };
      testImg.onerror = () => {
        console.warn(`GitHub widget failed to load: ${url}`);
      };
      testImg.src = url;
    }

    function update() {
      const theme = document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light";
      const u = encodeURIComponent(GITHUB_USERNAME);

      [statsEl, langsEl].forEach((img) => {
        if (img) img.classList.remove("loaded");
      });

      loadImage(
        statsEl,
        `https://github-readme-stats.vercel.app/api?username=${u}&show_icons=true&theme=${theme}&hide_border=true&count_private=true`
      );

      loadImage(
        langsEl,
        `https://github-readme-stats.vercel.app/api/top-langs/?username=${u}&layout=compact&theme=${theme}&hide_border=true&langs_count=8`
      );
    }

    update();

    new MutationObserver(update).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
  })();

  /* ---------- 14. BLOG ---------- */
  (function initBlog() {
    const grid = document.getElementById("blogGrid");
    const modal = document.getElementById("blogModal");
    const modalBody = document.getElementById("modalBody");
    if (!grid || !modal || !modalBody) return;

    const blogPosts = [
      {
        id: 1,
        title: "Why I Chose Computer Science",
        date: "Nov 15, 2024",
        category: "Personal",
        icon: "fa-solid fa-graduation-cap",
        excerpt: "My journey into CS and what keeps me motivated every day.",
        content: `
          <p>Choosing Computer Science wasn't obvious for me. Growing up in Jimma, I was always curious about how things worked.</p>
          <p>When I first wrote "Hello, World!" in C++, I felt like I discovered a superpower.</p>
          <h3>What motivates me</h3>
          <p>Beyond the code, what keeps me going is the impact. Websites and apps can solve real problems.</p>
          <p>At Jimma University, every course adds a new tool to my toolbox.</p>
        `,
      },
      {
        id: 2,
        title: "Learning JavaScript in 2024",
        date: "Oct 28, 2024",
        category: "Tutorial",
        icon: "fa-brands fa-js",
        excerpt: "How I went from zero to building real projects with JavaScript.",
        content: `
          <p>Here's the roadmap I followed to learn JavaScript.</p>
          <h3>Phase 1: Fundamentals</h3>
          <ul>
            <li>Variables, data types, operators</li>
            <li>Functions, scope, closures</li>
            <li>Arrays and objects</li>
            <li>DOM manipulation</li>
          </ul>
          <h3>Phase 2: Practice projects</h3>
          <ul>
            <li>To-do list</li>
            <li>Weather app with API</li>
            <li>Quiz game</li>
          </ul>
          <h3>Phase 3: Modern JavaScript</h3>
          <p>ES6+, async/await, Fetch API, modules, then React.</p>
        `,
      },
      {
        id: 3,
        title: "Building My First Portfolio",
        date: "Oct 10, 2024",
        category: "Project",
        icon: "fa-solid fa-laptop-code",
        excerpt: "What I learned designing and coding my personal portfolio.",
        content: `
          <p>Every developer needs a portfolio. Here's how I built mine.</p>
          <h3>Design first</h3>
          <p>I started with a wireframe in Figma. Sketching saved hours of refactoring later.</p>
          <h3>Mobile-first CSS</h3>
          <p>Starting with small screens made responsive design easier.</p>
          <h3>Accessibility matters</h3>
          <p>Alt text, semantic HTML, keyboard navigation.</p>
          <p>The biggest lesson: done is better than perfect.</p>
        `,
      },
      {
        id: 4,
        title: "Understanding Data Structures",
        date: "Sep 22, 2024",
        category: "Computer Science",
        icon: "fa-solid fa-sitemap",
        excerpt: "A beginner-friendly look at arrays, linked lists, stacks and trees.",
        content: `
          <p>Data structures are the foundation of CS.</p>
          <h3>Arrays</h3>
          <p>Fast access by index (O(1)), slow insert/delete in the middle (O(n)).</p>
          <h3>Linked Lists</h3>
          <p>Great for frequent insert/delete, no random access.</p>
          <h3>Stacks and Queues</h3>
          <p>LIFO and FIFO structures used for undo systems, task scheduling, and BFS.</p>
          <h3>Trees</h3>
          <p>Hierarchical structures. BSTs give O(log n) search. Used in file systems and databases.</p>
        `,
      },
      {
        id: 5,
        title: "My Internship Hunt",
        date: "Sep 5, 2024",
        category: "Career",
        icon: "fa-solid fa-briefcase",
        excerpt: "What I learned applying for tech internships as a CS student.",
        content: `
          <p>Applying for internships as a student can feel overwhelming.</p>
          <h3>Start early</h3>
          <p>Don't wait until you graduate. Apply during 2nd or 3rd year.</p>
          <h3>Build a portfolio</h3>
          <p>Recruiters want proof, not claims. Two or three solid GitHub projects say more than a list of courses.</p>
          <h3>Tailor your CV</h3>
          <p>One generic CV for every application doesn't work.</p>
          <h3>Network</h3>
          <p>LinkedIn, Telegram groups, university clubs — opportunities come from people you know.</p>
        `,
      },
      {
        id: 6,
        title: "Responsive Design: Mobile-First",
        date: "Aug 18, 2024",
        category: "Tutorial",
        icon: "fa-solid fa-mobile-screen",
        excerpt: "Why mobile-first design makes your CSS cleaner and users happier.",
        content: `
          <p>Mobile-first design means writing CSS for small screens first.</p>
          <h3>Why mobile-first?</h3>
          <ul>
            <li>Most traffic is mobile</li>
            <li>Forces you to prioritize content</li>
            <li>Lighter base CSS</li>
            <li>Easier to scale up than down</li>
          </ul>
          <h3>Tips</h3>
          <p>Use <code>min-width</code>, not <code>max-width</code>. Test on a real phone.</p>
        `,
      },
    ];

    grid.innerHTML = blogPosts
      .map(
        (post) => `
        <article class="blog-card" data-post-id="${post.id}">
          <div class="blog-thumb"><i class="${post.icon}"></i></div>
          <div class="blog-body">
            <div class="blog-meta">
              <span class="blog-category">${post.category}</span>
              <span class="blog-date">${post.date}</span>
            </div>
            <h3>${post.title}</h3>
            <p>${post.excerpt}</p>
            <button class="blog-read-btn" type="button">
              Read More <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </article>
      `
      )
      .join("");

    function openPost(id) {
      const post = blogPosts.find((p) => p.id === id);
      if (!post) return;
      modalBody.innerHTML = `
        <div class="modal-meta">
          <span class="blog-category">${post.category}</span>
          <span class="blog-date">${post.date}</span>
        </div>
        <h2>${post.title}</h2>
        ${post.content}
      `;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closePost() {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    grid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-post-id]");
      if (card) openPost(parseInt(card.dataset.postId, 10));
    });

    modal.querySelectorAll("[data-close]").forEach((el) =>
      el.addEventListener("click", closePost)
    );

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) closePost();
    });
  })();

});