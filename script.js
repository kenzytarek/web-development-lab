/* ==========================
   TOP OFFER
========================== */
document.getElementById("top-offer").innerHTML = `
  <div class="offer-wrapper">

    <div class="offer-text">
      <strong>New-learner offer</strong> | Courses from £259.99. Click button to see savings.<br>
      <span class="offer-end">Ends in 3h 52m 5s.</span>
    </div>

    <button class="offer-btn">Click to redeem</button>

  </div>
`;


/* ==========================
   NAVBAR
========================== */
document.getElementById("navbar").innerHTML = `
  <div class="nav-left">

    <img src="images/udemy_img.png" class="logo">

    <span class="nav-link">Explore</span>

    <div class="search-container">
        <img src="images/search.png" class="search-icon">
        <input type="text" placeholder="Search for anything">
    </div>

  </div>

  <div class="nav-right">

    <span class="nav-link">Plans & Pricing</span>
    <span class="nav-link">Udemy Business</span>
    <span class="nav-link">Teach on Udemy</span>

    <img src="images/cart.png" class="nav-icon">

    <button class="btn-outline">Log in</button>
    <button class="btn-filled">Sign up</button>

    <button class="btn-icon">
      <img src="images/global.png">
    </button>
    
  </div>
`;


/* ==========================
   HERO
========================== */
document.getElementById("hero").innerHTML = `
  <div class="hero-wrapper">
    
    <div class="hero-left">
      <h1>Jump into learning — for less</h1>
      <p>If you're new to Udemy, we've got good news. For a limited time, courses start at
      just £9.99 for new learners!</p>
      <button>Sign up now</button>
    </div>

    <div class="hero-right"></div>

  </div>
`;


/* ==========================
   SKILLS SECTION
========================== */
const skills = [
  { title: "Generative AI", img: "images/generative-ai.webp" ,users: "1.7M+"},
  { title: "IT Certifications", img: "images/certifications.webp",users: "14M+" },
  { title: "Data Science", img: "images/data-science.webp" ,users: "8.1M+" }
];

let skillsHTML = "";
skills.forEach(s => {
  skillsHTML += `
    <div class="skill-card">
      <img src="${s.img}" />
      <div class="skill-card-title">${s.title}</div>
    </div>
  `;
});

document.getElementById("skills").innerHTML = `
  <div class="skills-wrapper">

    <div class="skills-text">
      <h2>Learn essential career and life skills</h2>
      <p>Udemy helps you build in-demand skills fast and advance your career in a changing job market.</p>
    </div>

    <div class="skills-cards">
      ${skills.map(s => `
        <div class="skill-card">
          <img src="${s.img}" class="skill-img">

          <div class="skill-bottom">
            <div class="skill-users">
              <img src="images/user.png">
              <span>${s.users}</span>
            </div>

            <h3>${s.title}</h3>

            <div class="skill-arrow">➔</div>
          </div>
        </div>
      `).join("")}
    </div>

  </div>
`;


/* ==========================
   AI PROMO
========================== */
document.getElementById("ai-promo").innerHTML = `
  <div class="ai-wrapper">

    <div class="ai-left">
      <h2>Reimagine your career in the<br>AI era</h2>

      <p>Future-proof your skills with Personal Plan. Get access to a variety of
      fresh content from real-world experts.</p>

      <div class="ai-bullets">

        <div class="ai-bullet">
          <span>Learn AI and more</span>
        </div>

        <div class="ai-bullet">
          <span>Prep for a certification</span>
        </div>

        <div class="ai-bullet">
          <span>Practice with AI coaching</span>
        </div>

        <div class="ai-bullet">
          <span>Advance your career</span>
        </div>

      </div>

      <button class="ai-btn">Learn more</button>
      <p class="ai-price">Starting at £204.00/month</p>
    </div>

    <div class="ai-right"></div>

  </div>
`;


/* ==========================
   COURSES SECTION
========================== */
const aiCourses = [
  {
    img: "images/course1.png",
    title: "The AI Engineer Course 2025: Complete AI Engineer Bootcamp",
    instructor: "365 Careers",
    badge: "Bestseller",
    rating: 4.6,
    ratingsCount: "11,661",
    price: "£349.99"
  },
  {
    img: "images/course2.png",
    title: "Intro to AI Agents and Agentic AI",
    instructor: "365 Careers",
    badge: "Bestseller",
    rating: 4.4,
    ratingsCount: "1,647",
    price: "£349.99"
  },
  {
    img: "images/course3.png",
    title: "The Complete Guide To AI Powered Salesforce Development",
    instructor: "Matt Gerry",
    badge: "Bestseller",
    rating: 4.8,
    ratingsCount: "84",
    price: "£349.99"
  },
  {
    img: "images/course4.png",
    title: "Artificial Intelligence for Business + ChatGPT Prize [2025]",
    instructor: "Hadelin de Ponteves, Kirill Eremenko",
    badge: "Premium",
    rating: 4.4,
    ratingsCount: "4,856",
    price: "£719.99"
  }
];


document.getElementById("courses").innerHTML = `
  <div class="courses-wrapper">

    <h2 class="courses-title">Skills to transform your career and life</h2>
    <p class="courses-subtitle">
      From critical skills to technical topics, Udemy supports your professional development.
    </p>

    <div class="courses-tabs">
      <span class="active-tab">Artificial Intelligence (AI)</span>
      <span>Python</span>
      <span>Microsoft Excel</span>
      <span>AI Agents & Agentic AI</span>
      <span>Digital Marketing</span>
      <span>Amazon AWS</span>
    </div>

    <div class="courses-grid">
      ${aiCourses.map(course => `
        <div class="course-card">
          <img class="course-img" src="${course.img}">

          <div class="course-info">
            <h3 class="course-name">${course.title}</h3>
            <p class="course-instructor">${course.instructor}</p>

            <div class="course-badges">
              <span class="badge">${course.badge}</span>
              <span class="rating">⭐ ${course.rating}</span>
              <span class="ratings-count">${course.ratingsCount} ratings</span>
            </div>

            <div class="course-price">${course.price}</div>
          </div>
        </div>
      `).join("")}
    </div>

    <a class="show-all">Show all Artificial Intelligence (AI) courses →</a>

  </div>
`;


/* ==========================
   TRUSTED COMPANIES
========================== */
document.getElementById("trusted").innerHTML = `
  <div class="trusted-wrapper">

    <p class="trusted-text">
      Trusted by over 17,000 companies and millions of learners around the world
    </p>

    <div class="trusted-logos">
      <img src="images/trusted.png" alt="Trusted companies">
    </div>

  </div>
`;
