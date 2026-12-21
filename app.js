/* ==========================================
   SAMIGOLD EDUCATIONAL HUB
   Frontend application logic
   ========================================== */

const $ = id => document.getElementById(id);

const USERS_KEY = "samigold_users_v1";
const CURRENT_USER_KEY = "samigold_current_user_v1";
const PROGRESS_KEY = "samigold_progress_v1";
const RESULTS_KEY = "samigold_results_v1";
const ACTIVITIES_KEY = "samigold_activities_v1";

let currentUser = null;
let currentQuestions = [];
let currentQuestionIndex = 0;
let selectedAnswers = {};
let examTimer = null;
let remainingSeconds = 600;

const subjects = {
  Biology: [
    {
      title: "The Cell",
      content: "The cell is the basic structural and functional unit of life. All living organisms are made up of cells.",
      points: ["Cells contain cytoplasm.", "The nucleus controls cell activities.", "The cell membrane controls movement of substances."]
    },
    {
      title: "Photosynthesis",
      content: "Photosynthesis is the process by which green plants manufacture food using sunlight, carbon dioxide and water.",
      points: ["It takes place mainly in leaves.", "Chlorophyll absorbs sunlight.", "Oxygen is released during the process."]
    }
  ],
  Chemistry: [
    {
      title: "Atomic Structure",
      content: "An atom is the smallest unit of an element that retains its chemical properties.",
      points: ["Protons have positive charges.", "Electrons have negative charges.", "Neutrons have no electrical charge."]
    },
    {
      title: "Acids and Bases",
      content: "Acids and bases are important classes of chemical substances with different properties.",
      points: ["Acids have pH below 7.", "Bases have pH above 7.", "Neutral substances have a pH of 7."]
    }
  ],
  Mathematics: [
    {
      title: "Linear Equations",
      content: "A linear equation is an equation in which the highest power of the variable is one.",
      points: ["Example: 2x + 4 = 10.", "Subtract 4 from both sides.", "Divide by 2 to obtain x = 3."]
    },
    {
      title: "Percentages",
      content: "Percentage means a number expressed as a fraction of 100.",
      points: ["25% means 25 out of 100.", "Percentage = (part ÷ whole) × 100.", "Percentages are useful in everyday calculations."]
    }
  ],
  English: [
    {
      title: "Parts of Speech",
      content: "Parts of speech are categories of words according to their functions in sentences.",
      points: ["Nouns name people, places and things.", "Verbs express actions or states.", "Adjectives describe nouns."]
    },
    {
      title: "Subject-Verb Agreement",
      content: "Subject-verb agreement means that the verb must agree with its subject in number and person.",
      points: ["A singular subject takes a singular verb.", "A plural subject takes a plural verb.", "Example: She writes every day."]
    }
  ],
  Physics: [
    {
      title: "Motion",
      content: "Motion is the change in position of an object with time.",
      points: ["Speed = Distance ÷ Time.", "Velocity has direction.", "Acceleration is the rate of change of velocity."]
    }
  ]
};

const questions = {
  Biology: [
    {
      q: "The basic structural unit of life is the:",
      options: ["Tissue", "Cell", "Organ", "System"],
      answer: 1,
      explanation: "The cell is the basic structural and functional unit of life."
    },
    {
      q: "Which organelle controls cell activities?",
      options: ["Ribosome", "Vacuole", "Nucleus", "Cell wall"],
      answer: 2,
      explanation: "The nucleus contains genetic material and controls cell activities."
    },
    {
      q: "Photosynthesis mainly takes place in the:",
      options: ["Root", "Leaf", "Stem", "Flower"],
      answer: 1,
      explanation: "Leaves contain chloroplasts that carry out photosynthesis."
    },
    {
      q: "Which gas is released during photosynthesis?",
      options: ["Nitrogen", "Carbon dioxide", "Oxygen", "Hydrogen"],
      answer: 2,
      explanation: "Oxygen is released during photosynthesis."
    },
    {
      q: "The green pigment in plants is:",
      options: ["Haemoglobin", "Chlorophyll", "Melanin", "Keratin"],
      answer: 1,
      explanation: "Chlorophyll absorbs light energy."
    }
  ],

  Chemistry: [
    {
      q: "The positively charged particle in an atom is the:",
      options: ["Electron", "Neutron", "Proton", "Molecule"],
      answer: 2,
      explanation: "Protons carry a positive electrical charge."
    },
    {
      q: "The chemical symbol for oxygen is:",
      options: ["Ox", "O", "Og", "On"],
      answer: 1,
      explanation: "O is the chemical symbol for oxygen."
    },
    {
      q: "A substance with pH 3 is:",
      options: ["Acidic", "Neutral", "Alkaline", "Basic"],
      answer: 0,
      explanation: "Values below 7 indicate acidity."
    },
    {
      q: "Water has the chemical formula:",
      options: ["CO2", "H2O", "NaCl", "O2"],
      answer: 1,
      explanation: "Water contains two hydrogen atoms and one oxygen atom."
    },
    {
      q: "Which particle has no electrical charge?",
      options: ["Proton", "Electron", "Neutron", "Ion"],
      answer: 2,
      explanation: "Neutrons have no electrical charge."
    }
  ],

  Mathematics: [
    {
      q: "Solve: 2x + 4 = 10.",
      options: ["2", "3", "4", "5"],
      answer: 1,
      explanation: "2x = 6, therefore x = 3."
    },
    {
      q: "What is 25% of 200?",
      options: ["25", "40", "50", "75"],
      answer: 2,
      explanation: "25/100 × 200 = 50."
    },
    {
      q: "What is the square of 8?",
      options: ["16", "32", "64", "80"],
      answer: 2,
      explanation: "8 × 8 = 64."
    },
    {
      q: "Simplify 5 + 3 × 2.",
      options: ["16", "11", "13", "10"],
      answer: 1,
      explanation: "Multiplication comes first: 5 + 6 = 11."
    },
    {
      q: "What is the value of 100 ÷ 4?",
      options: ["20", "25", "30", "40"],
      answer: 1,
      explanation: "100 divided by 4 equals 25."
    }
  ],

  English: [
    {
      q: "A noun is a word that names a:",
      options: ["Person, place or thing", "Action only", "Description only", "Sound only"],
      answer: 0,
      explanation: "Nouns name people, places, things or ideas."
    },
    {
      q: "Which of these is a verb?",
      options: ["Beautiful", "Quickly", "Run", "House"],
      answer: 2,
      explanation: "Run is an action word."
    },
    {
      q: "Choose the correct sentence:",
      options: ["She go to school.", "She goes to school.", "She going school.", "She gone school."],
      answer: 1,
      explanation: "A singular subject takes the singular verb 'goes'."
    },
    {
      q: "The opposite of 'ancient' is:",
      options: ["Old", "Modern", "Historic", "Past"],
      answer: 1,
      explanation: "Modern is the opposite of ancient."
    },
    {
      q: "An adjective describes a:",
      options: ["Noun", "Verb", "Conjunction", "Preposition"],
      answer: 0,
      explanation: "An adjective describes or modifies a noun."
    }
  ],

  Physics: [
    {
      q: "The SI unit of force is:",
      options: ["Joule", "Watt", "Newton", "Metre"],
      answer: 2,
      explanation: "Force is measured in newtons."
    },
    {
      q: "Speed is calculated as:",
      options: ["Distance × Time", "Distance ÷ Time", "Time ÷ Distance", "Mass × Acceleration"],
      answer: 1,
      explanation: "Speed equals distance divided by time."
    },
    {
      q: "The SI unit of mass is:",
      options: ["Kilogram", "Metre", "Second", "Newton"],
      answer: 0,
      explanation: "Mass is measured in kilograms."
    },
    {
      q: "Which instrument measures temperature?",
      options: ["Barometer", "Thermometer", "Ammeter", "Voltmeter"],
      answer: 1,
      explanation: "A thermometer measures temperature."
    },
    {
      q: "Energy can neither be created nor:",
      options: ["Measured", "Transferred", "Destroyed", "Stored"],
      answer: 2,
      explanation: "This is the law of conservation of energy."
    }
  ]
};

function getData(key, fallback = []) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function notify(message) {
  const toast = $("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => toast.classList.remove("show"), 3000);
}

function recordActivity(message) {
  const activities = getData(ACTIVITIES_KEY);
  activities.unshift({
    message,
    date: new Date().toLocaleString()
  });

  saveData(ACTIVITIES_KEY, activities.slice(0, 20));
  renderActivities();
}

function showAuth() {
  $("authScreen").style.display = "flex";
  $("app").style.display = "none";
}

function showApp() {
  $("authScreen").style.display = "none";
  $("app").style.display = "block";

  updateUserInterface();
  renderDashboard();
}

function switchAuth(type) {
  $("loginForm").style.display = type === "login" ? "block" : "none";
  $("registerForm").style.display = type === "register" ? "block" : "none";
}

$("showRegister")?.addEventListener("click", () => switchAuth("register"));
$("showLogin")?.addEventListener("click", () => switchAuth("login"));

$("registerForm")?.addEventListener("submit", event => {
  event.preventDefault();

  const name = $("regName").value.trim();
  const email = $("regEmail").value.trim().toLowerCase();
  const phone = $("regPhone").value.trim();
  const school = $("regSchool").value.trim();
  const studentClass = $("regClass").value;
  const password = $("regPassword").value;
  const confirm = $("regConfirm").value;

  if (!name || !email || !password) {
    return notify("Please complete the required fields.");
  }

  if (password.length < 6) {
    return notify("Password must contain at least 6 characters.");
  }

  if (password !== confirm) {
    return notify("Passwords do not match.");
  }

  const users = getData(USERS_KEY);

  if (users.some(user => user.email === email)) {
    return notify("This email is already registered.");
  }

  const user = {
    id: Date.now().toString(),
    name,
    email,
    phone,
    school,
    studentClass,
    password,
    joined: new Date().toLocaleDateString()
  };

  users.push(user);
  saveData(USERS_KEY, users);

  currentUser = user;
  saveData(CURRENT_USER_KEY, user.id);

  recordActivity("Your account was created.");

  notify("Welcome to SAMIGOLD EDUCATIONAL HUB!");
  showApp();
});

$("loginForm")?.addEventListener("submit", event => {
  event.preventDefault();

  const email = $("loginEmail").value.trim().toLowerCase();
  const password = $("loginPassword").value;

  const users = getData(USERS_KEY);

  const user = users.find(
    item => item.email === email && item.password === password
  );

  if (!user) {
    return notify("Incorrect email or password.");
  }

  currentUser = user;
  saveData(CURRENT_USER_KEY, user.id);

  recordActivity("You logged into your account.");

  notify("Login successful!");
  showApp();
});

$("logoutBtn")?.addEventListener("click", () => {
  localStorage.removeItem(CURRENT_USER_KEY);
  currentUser = null;

  clearInterval(examTimer);
  showAuth();

  notify("You have logged out.");
});

function updateUserInterface() {
  if (!currentUser) return;

  const name = currentUser.name || "Student";

  $("welcomeName").textContent = name;
  $("topUserName").textContent = name;

  $("profileName").value = name;
  $("profileEmail").value = currentUser.email || "";
  $("profilePhone").value = currentUser.phone || "";
  $("profileSchool").value = currentUser.school || "";
  $("profileClass").value = currentUser.studentClass || "";

  $("profileDisplayName").textContent = name;
  $("profileDisplayEmail").textContent = currentUser.email || "";
}

$("profileForm")?.addEventListener("submit", event => {
  event.preventDefault();

  const users = getData(USERS_KEY);

  const updated = {
    ...currentUser,
    name: $("profileName").value.trim(),
    phone: $("profilePhone").value.trim(),
    school: $("profileSchool").value.trim(),
    studentClass: $("profileClass").value
  };

  const index = users.findIndex(user => user.id === currentUser.id);

  if (index === -1) return;

  users[index] = updated;
  saveData(USERS_KEY, users);

  currentUser = updated;
  updateUserInterface();

  recordActivity("You updated your profile.");

  notify("Profile updated successfully.");
});

function navigate(page) {
  document.querySelectorAll(".page").forEach(section => {
    section.classList.remove("active");
  });

  const target = $(page + "Page");

  if (target) {
    target.classList.add("active");
  }

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.page === page);
  });

  $("pageTitle").textContent =
    page.charAt(0).toUpperCase() + page.slice(1);

  $("sidebar")?.classList.remove("open");

  if (page === "dashboard") renderDashboard();
  if (page === "learning") renderSubjects();
  if (page === "arena") renderExamHistory();
  if (page === "reading") renderGroups();
}

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => navigate(link.dataset.page));
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => navigate(button.dataset.go));
});

$("menuBtn")?.addEventListener("click", () => {
  $("sidebar")?.classList.toggle("open");
});

function renderDashboard() {
  const results = getData(RESULTS_KEY).filter(
    result => result.userId === currentUser?.id
  );

  const progress = getData(PROGRESS_KEY)[currentUser?.id] || [];

  $("completedLessons").textContent = progress.length;
  $("completedExams").textContent = results.length;

  const average = results.length
    ? Math.round(results.reduce((sum, result) => sum + result.percentage, 0) / results.length)
    : 0;

  $("averageScore").textContent = average + "%";

  renderActivities();
}

function renderActivities() {
  const container = $("recentActivity");
  if (!container) return;

  const activities = getData(ACTIVITIES_KEY);

  if (!activities.length) {
    container.innerHTML = "<p>No recent activity yet.</p>";
    return;
  }

  container.innerHTML = activities.slice(0, 5).map(activity => `
    <div class="activity-item">
      <strong>${escapeHTML(activity.message)}</strong>
      <small>${escapeHTML(activity.date)}</small>
    </div>
  `).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function renderSubjects() {
  const container = $("subjectGrid");
  if (!container) return;

  container.innerHTML = Object.keys(subjects).map(subject => `
    <button class="subject-card" data-subject="${subject}">
      <h3>${subject}</h3>
      <p>${subjects[subject].length} available lessons</p>
      <span>Start learning →</span>
    </button>
  `).join("");

  container.querySelectorAll("[data-subject]").forEach(button => {
    button.addEventListener("click", () => {
      openSubject(button.dataset.subject);
    });
  });
}

function openSubject(subject) {
  const container = $("lessonArea");

  container.innerHTML = `
    <h2>${subject} Lessons</h2>
    <div class="lesson-list">
      ${subjects[subject].map((lesson, index) => `
        <button class="lesson-card" data-lesson="${index}">
          <strong>${lesson.title}</strong>
          <span>Open lesson →</span>
        </button>
      `).join("")}
    </div>
  `;

  container.querySelectorAll("[data-lesson]").forEach(button => {
    button.addEventListener("click", () => {
      openLesson(subject, Number(button.dataset.lesson));
    });
  });
}

function openLesson(subject, index) {
  const lesson = subjects[subject][index];

  $("lessonArea").innerHTML = `
    <button id="backLessons" class="secondary-btn">← Back to lessons</button>

    <h2>${lesson.title}</h2>

    <p class="lesson-description">${lesson.content}</p>

    <h3>Important points</h3>

    <ul>
      ${lesson.points.map(point => `<li>${point}</li>`).join("")}
    </ul>

    <button id="completeLesson" class="primary-btn">
      Mark lesson as completed
    </button>
  `;

  $("backLessons").addEventListener("click", () => openSubject(subject));

  $("completeLesson").addEventListener("click", () => {
    const progress = getData(PROGRESS_KEY);
    progress[currentUser.id] = progress[currentUser.id] || [];

    const lessonId = subject + "-" + index;

    if (!progress[currentUser.id].includes(lessonId)) {
      progress[currentUser.id].push(lessonId);
      saveData(PROGRESS_KEY, progress);
      recordActivity("Completed " + lesson.title);
    }

    notify("Lesson completed!");
    renderDashboard();
  });
}

function startExam() {
  const subject = $("cbtSubject").value;
  const count = Number($("cbtCount").value);

  const available = questions[subject];

  if (!available || !available.length) {
    return notify("No questions available.");
  }

  currentQuestions = [...available]
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.min(count, available.length));

  currentQuestionIndex = 0;
  selectedAnswers = {};
  remainingSeconds = 600;

  $("arenaSetup").style.display = "none";
  $("cbtResult").style.display = "none";
  $("cbtArea").style.display = "block";

  showQuestion();

  clearInterval(examTimer);

  examTimer = setInterval(() => {
    remainingSeconds--;

    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;

    $("cbtTimer").textContent =
      `${minutes}:${String(seconds).padStart(2, "0")}`;

    if (remainingSeconds <= 0) {
      finishExam();
    }
  }, 1000);
}

$("startExamBtn")?.addEventListener("click", startExam);

function showQuestion() {
  const question = currentQuestions[currentQuestionIndex];

  $("questionNumber").textContent =
    `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;

  $("questionText").textContent = question.q;

  $("questionOptions").innerHTML = question.options.map((option, index) => `
    <button class="option-btn ${selectedAnswers[currentQuestionIndex] === index ? "selected" : ""}"
      data-option="${index}">
      <span>${String.fromCharCode(65 + index)}.</span>
      ${option}
    </button>
  `).join("");

  $("questionOptions").querySelectorAll("[data-option]").forEach(button => {
    button.addEventListener("click", () => {
      selectedAnswers[currentQuestionIndex] = Number(button.dataset.option);
      showQuestion();
    });
  });

  $("previousQuestion").disabled = currentQuestionIndex === 0;

  $("nextQuestion").textContent =
    currentQuestionIndex === currentQuestions.length - 1
      ? "Submit exam"
      : "Next question";
}

$("previousQuestion")?.addEventListener("click", () => {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    showQuestion();
  }
});

$("nextQuestion")?.addEventListener("click", () => {
  if (currentQuestionIndex < currentQuestions.length - 1) {
    currentQuestionIndex++;
    showQuestion();
  } else {
    finishExam();
  }
});

function finishExam() {
  clearInterval(examTimer);

  let score = 0;

  currentQuestions.forEach((question, index) => {
    if (selectedAnswers[index] === question.answer) {
      score++;
    }
  });

  const percentage = Math.round(
    score / currentQuestions.length * 100
  );

  const result = {
    id: Date.now().toString(),
    userId: currentUser.id,
    subject: $("cbtSubject").value,
    score,
    total: currentQuestions.length,
    percentage,
    date: new Date().toLocaleString()
  };

  const results = getData(RESULTS_KEY);
  results.unshift(result);

  saveData(RESULTS_KEY, results);

  $("cbtArea").style.display = "none";
  $("cbtResult").style.display = "block";

  $("resultScore").textContent = `${score}/${currentQuestions.length}`;
  
