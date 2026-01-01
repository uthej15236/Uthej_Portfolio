// ===========================
// PAGE LOADER
// ===========================
window.addEventListener("load", () => {
  const loader = document.getElementById("page-loader");
  loader.style.opacity = 1;
  loader.style.transition = "opacity 0.5s ease";
  loader.style.opacity = 0;
  setTimeout(() => { loader.style.display = "none"; }, 500);
});

// ===========================
// NAME TAG VANISH LOGIC
// ===========================
const nameTag = document.getElementById("name-tag");
let vanishTimeout;

function showName() {
  clearTimeout(vanishTimeout);
  nameTag.classList.remove("vanish");
  vanishTimeout = setTimeout(() => { nameTag.classList.add("vanish"); }, 2000);
}
window.addEventListener("load", showName);
document.addEventListener("mousemove", showName);

// ===========================
// SMILEY EYES FOLLOW CURSOR
// ===========================
document.addEventListener("mousemove", e => {
  document.querySelectorAll(".pupil").forEach(pupil => {
    const eye = pupil.parentElement.getBoundingClientRect();
    const x = e.clientX - (eye.left + eye.width / 2);
    const y = e.clientY - (eye.top + eye.height / 2);
    const angle = Math.atan2(y, x);
    const moveX = Math.cos(angle) * 5;
    const moveY = Math.sin(angle) * 5;
    pupil.style.transform = `translate(${moveX}px, ${moveY}px)`;
  });
});

// ===========================
// PANELS & MUTUAL EXCLUSION
// ===========================
const linksBtn = document.getElementById("links-btn");
const linksPanel = document.getElementById("links-panel");
const linksMessage = document.getElementById("links-message");

const projectsBtn = document.getElementById("projects-btn");
const projectsPanel = document.getElementById("projects-panel");
const projectsMessage = document.getElementById("projects-message");

const aboutBtn = document.getElementById("about-btn");
const aboutPanel = document.getElementById("about-panel");
const aboutMessage = document.getElementById("about-message");

const contactBtn = document.getElementById("contact-btn");
const contactPanel = document.getElementById("contact-panel");
const contactMessage = document.getElementById("contact-message");

// POPUPS
const projectPopup = document.getElementById("project-popup");
const projectPopupText = document.getElementById("popup-text");
const projectPopupClose = document.getElementById("popup-close");

const aboutPopup = document.getElementById("about-popup");
const aboutPopupText = document.getElementById("about-popup-text");
const aboutPopupClose = document.getElementById("about-popup-close");

const contactPopup = document.getElementById("contact-popup");
const contactPopupText = document.getElementById("contact-popup-text");
const contactPopupClose = document.getElementById("contact-popup-close");

// ===========================
// CLOSE ALL PANELS FUNCTION
// ===========================
function closeAllPanels() {
  const allPanels = [linksPanel, projectsPanel, aboutPanel, contactPanel];
  allPanels.forEach(panel => {
    if(panel){
      panel.classList.remove("show","crazy-show");
      panel.classList.add("hidden");
    }
  });
}

// ===========================
// OPEN PANEL WITH MESSAGE
// ===========================
function openPanel(panelBtn, panel, message){
  panelBtn.addEventListener("click", () => {
    closeAllPanels();
    message.classList.remove("hidden");
    message.classList.add("show");
    setTimeout(()=>{
      message.classList.remove("show");
      message.classList.add("hidden");
      panel.classList.remove("hidden");
      panel.classList.add("show","crazy-show");
    },2000);
  });
}

// Setup for all 4 grids
openPanel(linksBtn, linksPanel, linksMessage);
openPanel(projectsBtn, projectsPanel, projectsMessage);
openPanel(aboutBtn, aboutPanel, aboutMessage);
openPanel(contactBtn, contactPanel, contactMessage);

// ===========================
// PROJECTS POPUP LOGIC
// ===========================
document.querySelectorAll(".project-item").forEach(item => {
  item.addEventListener("click", () => {
    const type = item.dataset.project;
    if(type === "clara"){
      projectPopupText.innerHTML = `
        <h3>CLARA</h3>
        <p><b>University Project</b> · Python, Storage Manipulation, JSON Formatting</p>
        <p><b>Apr 2025 – Present</b> · Internet of Things</p>
        <p>
          CLARA is a personal safety device for women in India.
          It uses ESP32 with GSM/GPS/microphone to send alerts, share live location, and start covert calls.
          Features: geo-fencing, AI audio threat detection, plug-and-play usage.
        </p>
        <a href="https://www.linkedin.com/company/clara-connect/posts/?feedView=all" target="_blank">
          View CLARA on LinkedIn →
        </a>
      `;
      projectPopup.classList.remove("hidden");
    }
    if(type === "theera"){
      window.open("https://theera.netlify.app/", "_blank");
    }
    if(type === "ai"){
      projectPopupText.innerHTML = `
        <h3>AI-Powered Search Engine</h3>
        <p><b>University Project</b> · NextJS, Gemini-AI, RAG, Flask</p>
        <p><b>Mar 2024 – Present</b> · AI & Machine Learning</p>
        <p>AI-based search engine providing smart answers using multiple sources to save time and effort.</p>
      `;
      projectPopup.classList.remove("hidden");
    }
  });
});
projectPopupClose.addEventListener("click", () => projectPopup.classList.add("hidden"));

// ===========================
// ABOUT POPUP LOGIC
// ===========================
document.querySelectorAll(".about-item").forEach(item => {
  item.addEventListener("click", () => {
    const type = item.dataset.about;
    if(type==="education"){
      aboutPopupText.innerHTML = `
        <h3>Education</h3>
        <p><b>B.Tech - CSE (IoT)</b> · SRM IST-Ramapuram · CGPA: 8.74/10 (2027)</p>
        <p><b>Class XII - Edify</b> · 61.5% (2023)</p>
        <p><b>Class X - B.V.Reddy</b> · 66% (2021)</p>
      `;
    }
    if(type==="skills"){
      aboutPopupText.innerHTML = `
        <h3>Skills</h3>
        <ul>
          <li>Java</li>
          <li>Front-End (HTML/CSS/JS)</li>
          <li>Python</li>
          <li>IoT Development</li>
        </ul>
      `;
    }
    if(type==="volunteering"){
      aboutPopupText.innerHTML = `
        <h3>Volunteering</h3>
        <p>National Social Service (NSS) · Feb 2024 – May 2027</p>
        <p>Coordinator: Led community service initiatives. Demonstrated leadership, teamwork, and event management skills.</p>
      `;
    }
    if(type==="languages"){
      aboutPopupText.innerHTML = `
        <h3>Languages</h3>
        <ul>
          <li>English (Professional)</li>
          <li>Telugu (Native)</li>
          <li>Tamil (Intermediate)</li>
        </ul>
      `;
    }
    aboutPopup.classList.remove("hidden");
  });
});
aboutPopupClose.addEventListener("click", () => aboutPopup.classList.add("hidden"));

// ===========================
// CONTACT POPUP LOGIC
// ===========================
document.querySelectorAll(".contact-item").forEach(item => {
  item.addEventListener("click", () => {
    const type = item.dataset.contact;
    if(type==="phone"){
      contactPopupText.innerHTML=`<h3>Phone</h3><p>📞 +91 8309125805</p>`;
    }
    if(type==="email"){
      contactPopupText.innerHTML=`<h3>Email</h3><p>✉️ uthejs15236@gmail.com</p>`;
    }
    if(type==="linkedin"){
      contactPopupText.innerHTML=`<h3>LinkedIn</h3><a href="https://www.linkedin.com/in/uthej-s/" target="_blank">Visit LinkedIn →</a>`;
    }
    if(type==="github"){
      contactPopupText.innerHTML=`<h3>GitHub</h3><a href="https://github.com/uthej15236" target="_blank">Visit GitHub →</a>`;
    }
    if(type==="leetcode"){
      contactPopupText.innerHTML=`<h3>LeetCode</h3><a href="https://leetcode.com/u/UthejS/" target="_blank">Visit LeetCode →</a>`;
    }
    contactPopup.classList.remove("hidden");
  });
});
contactPopupClose.addEventListener("click",()=>contactPopup.classList.add("hidden"));
