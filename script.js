// ====== Course Data ======
const courses = [
  {
    id: 1,
    title: "Intro to Cybersecurity",
    description: "Learn the fundamentals of digital defense and threat awareness.",
    lessons: ["Cyber Threats", "Network Basics", "Security Tools"],
    completed: false
  },
  {
    id: 2,
    title: "Networking Foundations",
    description: "Understand how devices communicate securely over the internet.",
    lessons: ["OSI Model", "IP Addressing", "Routing Basics"],
    completed: false
  },
  {
    id: 3,
    title: "Ethical Hacking Essentials",
    description: "Dive into penetration testing and ethical hacking methodologies.",
    lessons: ["Reconnaissance", "Exploitation", "Post-Exploitation"],
    completed: false
  }
];

const courseList = document.getElementById("courseList");
const modal = document.getElementById("courseModal");
const closeModal = document.getElementById("closeModal");
const courseTitle = document.getElementById("courseTitle");
const courseDescription = document.getElementById("courseDescription");
const lessonList = document.getElementById("lessonList");
const completeCourseBtn = document.getElementById("completeCourseBtn");
const loginBtn = document.getElementById("loginBtn");
const authModal = document.getElementById("authModal");
const closeAuth = document.getElementById("closeAuth");

let currentCourseId = null;

// ====== Render Courses ======
function renderCourses() {
  courseList.innerHTML = "";
  courses.forEach(course => {
    const card = document.createElement("div");
    card.classList.add("course-card");

    const progress = course.completed ? 100 : 50 * Math.random();
    const statusBadge = course.completed ? "✅ Completed" : "";

    card.innerHTML = `
      <h3 class="course-title">${course.title}</h3>
      <p class="course-description">${course.description}</p>
      <div class="progress-bar"><div class="progress" style="width:${progress}%;"></div></div>
      <button class="btn" onclick="viewCourse(${course.id})">View Details</button>
      <p style="color:#00bfff;margin-top:5px;">${statusBadge}</p>
    `;
    courseList.appendChild(card);
  });
}

// ====== View Course ======
function viewCourse(id) {
  const course = courses.find(c => c.id === id);
  currentCourseId = id;
  courseTitle.textContent = course.title;
  courseDescription.textContent = course.description;
  lessonList.innerHTML = "";
  course.lessons.forEach(lesson => {
    const li = document.createElement("li");
    li.textContent = lesson;
    lessonList.appendChild(li);
  });
  modal.style.display = "flex";
}

// ====== Mark as Completed ======
completeCourseBtn.addEventListener("click", () => {
  const course = courses.find(c => c.id === currentCourseId);
  if (course) {
    course.completed = true;
    modal.style.display = "none";
    renderCourses();
  }
});

// ====== Modal Control ======
closeModal.onclick = () => modal.style.display = "none";
window.onclick = e => {
  if (e.target === modal) modal.style.display = "none";
  if (e.target === authModal) authModal.style.display = "none";
};

// ====== Auth Modal Control ======
loginBtn.onclick = () => authModal.style.display = "flex";
closeAuth.onclick = () => authModal.style.display = "none";

// ====== Init ======
renderCourses();
