(function () {
  "use strict";

  const STORAGE_KEY = "code-and-code-progress-v1";
  function getTodayISO() {
    return new Date().toISOString().slice(0, 10);
  }

  const course = {
    level: "Beginner",
    chapters: [
      {
        id: "python-intro",
        title: "Chapter 1: Introduction to Python",
        lessons: [
          {
            title: "Lesson 1: What is Python?",
            content: [
              "Python is a popular programming language. It was created by Guido van Rossum, and released in 1991.",
              "It is used for web development, software development, mathematics, and system scripting.",
              "Python can create web apps, automate workflows, connect to databases, handle files, big data, and complex mathematics.",
              "Python works on Windows, Mac, Linux, Raspberry Pi, etc.",
              "Python has simple readable syntax similar to English.",
              "Python uses new lines and indentation instead of semicolons and curly brackets.",
              "The tutorial uses Python 3."
            ]
          },
          {
            title: "Lesson 2: Variables",
            content: [
              "Variables store data values in memory.",
              "In Python, you create a variable by assigning a value: name = 'Ava'.",
              "You can store numbers, text, and more in variables.",
              "Clear variable names make your code easier to understand."
            ]
          },
          {
            title: "Lesson 3: print()",
            content: [
              "print() is used to show output on the screen.",
              "Example: print('Hello, Python!')",
              "You can print variables too: print(name).",
              "print() is one of the most important beginner tools."
            ]
          },
          {
            title: "Lesson 4: Strings",
            content: [
              "A string is text data, written inside quotes.",
              "Examples: 'Python', \"Learning\".",
              "Strings can be combined and formatted.",
              "Many beginner programs rely heavily on string operations."
            ]
          }
        ],
        quiz: [
          {
            q: "Who created Python?",
            options: ["Guido van Rossum", "Dennis Ritchie", "Bjarne Stroustrup", "James Gosling"],
            answer: 0
          },
          {
            q: "In which year was Python released?",
            options: ["1985", "1991", "2001", "2010"],
            answer: 1
          },
          {
            q: "Which Python version are we using in this tutorial?",
            options: ["Python 1", "Python 2", "Python 3", "Python 5"],
            answer: 2
          },
          {
            q: "Python is commonly used for:",
            options: ["Web development", "Mathematics", "Automation", "All of these"],
            answer: 3
          },
          {
            q: "Python syntax is similar to:",
            options: ["English language", "Alien language", "Only numbers", "Machine code"],
            answer: 0
          },
          {
            q: "Python uses what to define code blocks?",
            options: ["Curly brackets", "Indentation", "Emojis", "Semicolons only"],
            answer: 1
          },
          {
            q: "Which one is a variable example?",
            options: ["name = 'Dhruv'", "print", "Python", "1991"],
            answer: 0
          },
          {
            q: "Which function shows output on screen?",
            options: ["show()", "display()", "print()", "speak()"],
            answer: 2
          },
          {
            q: "Which one is a string?",
            options: ["123", "'Hello'", "True", "10.5"],
            answer: 1
          },
          {
            q: "Why is Python good for beginners?",
            options: ["Simple syntax", "Readable code", "Fast prototyping", "All of these"],
            answer: 3
          }
        ]
      },
      {
        id: "python-basic",
        title: "Chapter 2: Basic Python",
        lessons: [
          {
            title: "Lesson 1: print()",
            content: [
              "print() is used to display output on the screen."
            ]
          },
          {
            title: "Lesson 2: Strings",
            content: [
              "Strings are text written inside quotes like \"Hello\"."
            ]
          }
        ],
        quiz: [
          {
            q: "What does print() do in Python?",
            options: ["Deletes data", "Displays output", "Creates a loop", "Imports modules"],
            answer: 1
          },
          {
            q: "Which is a valid string?",
            options: ["123", "True", "\"Hello\"", "None"],
            answer: 2
          },
          {
            q: "How are strings usually written?",
            options: ["Inside quotes", "Inside brackets", "Without symbols", "Only in numbers"],
            answer: 0
          },
          {
            q: "Which function can show a string on screen?",
            options: ["input()", "print()", "len()", "type()"],
            answer: 1
          }
        ]
      },
      {
        id: "python-data-types",
        title: "Chapter 3: Python Data Types",
        lessons: [
          {
            title: "Lesson 1: Numbers",
            content: [
              "Numbers in Python can be integers or decimals.",
              "Example: age = 12, price = 99.5"
            ]
          },
          {
            title: "Lesson 2: Booleans",
            content: [
              "Booleans store True or False values.",
              "Example: is_student = True"
            ]
          },
          {
            title: "Lesson 3: Lists",
            content: [
              "Lists store multiple values in one variable.",
              "Example: fruits = [\"apple\", \"banana\", \"mango\"]"
            ]
          }
        ],
        quiz: [
          {
            q: "Which one is a number?",
            options: ["\"Hello\"", "25", "True", "\"Apple\""],
            answer: 1
          },
          {
            q: "What values can a Boolean store?",
            options: ["Yes/No", "True/False", "Big/Small", "Text/Number"],
            answer: 1
          },
          {
            q: "Which one is a list?",
            options: ["name = \"Dhruv\"", "age = 12", "fruits = [\"apple\", \"banana\"]", "is_ready = True"],
            answer: 2
          }
        ]
      }
    ]
  };

  const state = loadState();

  function defaultState() {
    return {
      studentName: "",
      xp: 0,
      streak: 0,
      lastStudyDate: "",
      lastDailyRewardDate: "",
      completedLessons: [],
      currentLessonIndex: 0,
      quiz: {
        active: false,
        index: 0,
        score: 0,
        answeredCurrent: false
      },
      chapterCompleted: false,
      currentChapter: 0,
      unlockedChapters: [0],
      lessonsView: "chapters",
      chapterProgress: course.chapters.map(function () {
        return {
          completedLessons: [],
          currentLessonIndex: 0,
          quiz: {
            active: false,
            index: 0,
            score: 0,
            answeredCurrent: false
          },
          completed: false
        };
      })
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return defaultState();
      }
      const parsed = JSON.parse(raw);
      return sanitizeState(parsed);
    } catch (error) {
      console.error("Failed to load saved state:", error);
      return defaultState();
    }
  }

  function sanitizeState(input) {
    const safe = defaultState();
    if (!input || typeof input !== "object") return safe;

    safe.studentName = typeof input.studentName === "string" ? input.studentName : "";
    safe.xp = Number.isFinite(input.xp) ? Math.max(0, input.xp) : 0;
    safe.streak = Number.isFinite(input.streak) ? Math.max(0, input.streak) : 0;
    safe.lastStudyDate = typeof input.lastStudyDate === "string" ? input.lastStudyDate : "";
    safe.lastDailyRewardDate = typeof input.lastDailyRewardDate === "string" ? input.lastDailyRewardDate : "";
    safe.completedLessons = Array.isArray(input.completedLessons)
      ? input.completedLessons.filter((n) => Number.isInteger(n) && n >= 0 && n < course.chapters[0].lessons.length)
      : [];
    safe.currentLessonIndex = Number.isInteger(input.currentLessonIndex)
      ? Math.min(Math.max(input.currentLessonIndex, 0), course.chapters[0].lessons.length - 1)
      : 0;
    safe.chapterCompleted = Boolean(input.chapterCompleted);
    safe.currentChapter = Number.isInteger(input.currentChapter)
      ? Math.min(Math.max(input.currentChapter, 0), course.chapters.length - 1)
      : 0;
    safe.lessonsView = input.lessonsView === "content" ? "content" : "chapters";

    const unlocked = Array.isArray(input.unlockedChapters)
      ? input.unlockedChapters.filter((n) => Number.isInteger(n) && n >= 0 && n < course.chapters.length)
      : [0];
    safe.unlockedChapters = unlocked.length ? Array.from(new Set(unlocked)) : [0];
    if (!safe.unlockedChapters.includes(0)) safe.unlockedChapters.unshift(0);

    if (input.quiz && typeof input.quiz === "object") {
      safe.quiz.active = Boolean(input.quiz.active);
      safe.quiz.index = Number.isInteger(input.quiz.index)
        ? Math.min(Math.max(input.quiz.index, 0), course.chapters[0].quiz.length - 1)
        : 0;
      safe.quiz.score = Number.isFinite(input.quiz.score)
        ? Math.min(Math.max(input.quiz.score, 0), course.chapters[0].quiz.length)
        : 0;
      safe.quiz.answeredCurrent = Boolean(input.quiz.answeredCurrent);
    }

    if (Array.isArray(input.chapterProgress)) {
      safe.chapterProgress = course.chapters.map(function (chapter, chapterIndex) {
        const source = input.chapterProgress[chapterIndex];
        if (!source || typeof source !== "object") {
          return safe.chapterProgress[chapterIndex];
        }
        const completedLessons = Array.isArray(source.completedLessons)
          ? source.completedLessons.filter((n) => Number.isInteger(n) && n >= 0 && n < chapter.lessons.length)
          : [];
        return {
          completedLessons: completedLessons,
          currentLessonIndex: Number.isInteger(source.currentLessonIndex)
            ? Math.min(Math.max(source.currentLessonIndex, 0), chapter.lessons.length - 1)
            : 0,
          quiz: {
            active: Boolean(source.quiz && source.quiz.active),
            index: Number.isInteger(source.quiz && source.quiz.index)
              ? Math.min(Math.max(source.quiz.index, 0), chapter.quiz.length - 1)
              : 0,
            score: Number.isFinite(source.quiz && source.quiz.score)
              ? Math.min(Math.max(source.quiz.score, 0), chapter.quiz.length)
              : 0,
            answeredCurrent: Boolean(source.quiz && source.quiz.answeredCurrent)
          },
          completed: Boolean(source.completed)
        };
      });
    } else {
      safe.chapterProgress[0] = {
        completedLessons: safe.completedLessons.slice(),
        currentLessonIndex: safe.currentLessonIndex,
        quiz: {
          active: safe.quiz.active,
          index: safe.quiz.index,
          score: safe.quiz.score,
          answeredCurrent: safe.quiz.answeredCurrent
        },
        completed: safe.chapterCompleted
      };
    }

    syncLegacyChapterFields(safe);
    return safe;
  }

  function getChapter(index) {
    return course.chapters[index] || course.chapters[0];
  }

  function getCurrentChapter() {
    return getChapter(state.currentChapter);
  }

  function getCurrentProgress() {
    if (!state.chapterProgress[state.currentChapter]) {
      state.chapterProgress[state.currentChapter] = defaultState().chapterProgress[state.currentChapter];
    }
    return state.chapterProgress[state.currentChapter];
  }

  function syncLegacyChapterFields(targetState) {
    const chapterOne = targetState.chapterProgress[0];
    targetState.completedLessons = chapterOne.completedLessons.slice();
    targetState.currentLessonIndex = chapterOne.currentLessonIndex;
    targetState.quiz = {
      active: chapterOne.quiz.active,
      index: chapterOne.quiz.index,
      score: chapterOne.quiz.score,
      answeredCurrent: chapterOne.quiz.answeredCurrent
    };
    targetState.chapterCompleted = chapterOne.completed;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error("Failed to save state:", error);
    }
  }

  function setPage(page) {
    const pages = ["about", "home", "xp", "lessons", "streak"];
    pages.forEach((id) => {
      const section = document.getElementById("page-" + id);
      const nav = document.querySelector('.nav-btn[data-page="' + id + '"]');
      if (section) section.classList.toggle("active", id === page);
      if (nav) nav.classList.toggle("active", id === page);
    });
  }

  function updateNavStats() {
    const navXp = document.getElementById("navXp");
    const navStreak = document.getElementById("navStreak");
    if (navXp) navXp.textContent = "XP: " + state.xp;
    if (navStreak) navStreak.textContent = "Streak: " + state.streak;
  }

  function progressPercent() {
    const chapter = getCurrentChapter();
    const progress = getCurrentProgress();
    const total = chapter.lessons.length;
    const complete = progress.completedLessons.length;
    return Math.round((complete / total) * 100);
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "floating-toast";
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(function () {
      toast.remove();
    }, 2200);
  }

  function showXpPopup(anchorEl, amount) {
    if (!anchorEl) return;
    const rect = anchorEl.getBoundingClientRect();
    const popup = document.createElement("div");
    popup.className = "xp-float-popup";
    popup.textContent = "+" + amount + " XP";
    popup.style.left = rect.left + rect.width / 2 + "px";
    popup.style.top = rect.top - 6 + "px";
    document.body.appendChild(popup);
    setTimeout(function () {
      popup.remove();
    }, 900);
  }

  function markStudySession() {
    const todayISO = getTodayISO();
    const result = { streakUpdated: false, dailyRewardGranted: false };
    if (state.lastStudyDate === todayISO) return result;
    if (!state.lastStudyDate) {
      state.streak = Math.max(state.streak, 1);
    } else {
      const prev = new Date(state.lastStudyDate + "T00:00:00");
      const curr = new Date(todayISO + "T00:00:00");
      const diffDays = Math.round((curr - prev) / 86400000);
      if (diffDays === 1) state.streak += 1;
      else if (diffDays > 1) state.streak = 1;
    }
    state.lastStudyDate = todayISO;
    result.streakUpdated = true;

    if (state.lastDailyRewardDate !== todayISO) {
      state.xp += 5;
      state.lastDailyRewardDate = todayISO;
      result.dailyRewardGranted = true;
      showToast("Daily streak reward: +5 XP 🔥");
    }

    saveState();
    return result;
  }

  function renderAboutPage() {
    const about = document.getElementById("page-about");
    about.innerHTML = `
      <div class="grid">
        <div class="card col-8">
          <h2>About Code and Code</h2>
          <p class="muted">Code and Code is a focused learning platform designed to help students master Python step by step.</p>
          <p class="muted">Learn through structured chapters, clear lessons, and interactive quizzes while tracking your progress with XP, streaks, and levels.</p>
          <p><span class="pill">Level: ${course.level}</span>${course.chapters.map((chapter) => '<span class="pill">' + escapeHtml(chapter.title) + '</span>').join("")}</p>
          <p class="muted">Start from Home, complete each lesson, take the quiz, and unlock your chapter dashboard.</p>
        </div>
        <div class="card col-4">
          <h3>Live Classes Coming Soon 🎥</h3>
          <p class="muted">Soon, you will be able to join live sessions with teachers, ask doubts, and learn together in real time.</p>
          <p><span class="pill">Coming Soon</span></p>
        </div>
      </div>
    `;
  }

  function renderHomePage() {
    const home = document.getElementById("page-home");
    const totalLessons = course.chapters.reduce((acc, chapter) => acc + chapter.lessons.length, 0);
    const completedLessons = state.chapterProgress.reduce((acc, chapterState) => acc + chapterState.completedLessons.length, 0);
    home.innerHTML = `
      <div class="grid">
        <div class="card col-8">
          <h2>Home</h2>
          <p class="muted">Enter your student name and continue your Python journey.</p>
          <label for="studentName">Student Name</label><br>
          <input class="input" id="studentName" type="text" placeholder="e.g. Aadhya Sharma" value="${escapeHtml(state.studentName)}">
          <div>
            <button class="button" id="saveNameBtn">Save Name</button>
            <button class="button secondary" id="resumeBtn">Resume Progress</button>
            <button class="button danger" id="resetBtn">Reset Progress</button>
          </div>
          <p id="homeMessage" class="muted"></p>
        </div>
        <div class="card col-4">
          <h3>Quick Stats</h3>
          <p>Student: <strong>${state.studentName ? escapeHtml(state.studentName) : "Not set"}</strong></p>
          <p>XP: <strong>${state.xp}</strong></p>
          <p>Lessons Complete: <strong>${completedLessons}/${totalLessons}</strong></p>
          <p>Streak: <strong>${state.streak} day(s)</strong></p>
        </div>
      </div>
    `;

    bindHomeEvents();
  }

  function renderXpPage() {
    const xp = document.getElementById("page-xp");
    const chapter = getCurrentChapter();
    xp.innerHTML = `
      <div class="grid">
        <div class="card col-8">
          <h2>XP Progress</h2>
          <p class="muted">Earn +10 XP per correct quiz answer.</p>
          <p>Total XP: <strong>${state.xp}</strong></p>
          <div class="progress-wrap">
            <div class="progress-fill" style="width:${progressPercent()}%"></div>
          </div>
          <p class="muted">${progressPercent()}% chapter completion</p>
        </div>
        <div class="card col-4">
          <h3>XP Formula</h3>
          <p class="muted">Correct answer = +10 XP</p>
          <p class="muted">Current chapter quiz has ${chapter.quiz.length} questions.</p>
        </div>
      </div>
    `;
  }

  function renderStreakPage() {
    const streak = document.getElementById("page-streak");
    streak.innerHTML = `
      <div class="grid">
        <div class="card col-8">
          <h2>Learning Streak</h2>
          <p class="muted">Study at least once each day to keep your streak alive.</p>
          <p>Current streak: <strong>${state.streak} day(s)</strong></p>
          <p>Last study date: <strong>${state.lastStudyDate || "No activity yet"}</strong></p>
        </div>
        <div class="card col-4">
          <h3>Tips</h3>
          <p class="muted">Complete one lesson or one quiz question daily.</p>
        </div>
      </div>
    `;
  }

  function renderLessonsPage() {
    const lessonsPage = document.getElementById("page-lessons");
    if (state.lessonsView === "chapters") {
      renderChapterSelection();
      return;
    }

    const chapter = getCurrentChapter();
    const progress = getCurrentProgress();
    const lesson = chapter.lessons[progress.currentLessonIndex];
    const inQuiz = progress.quiz.active;

    if (progress.completed) {
      renderDashboard();
      return;
    }

    if (!inQuiz) {
      const completed = progress.completedLessons.includes(progress.currentLessonIndex);
      lessonsPage.innerHTML = `
        <div class="grid">
          <div class="card col-8">
            <h2>${course.level} - ${chapter.title}</h2>
            <h3>${lesson.title}</h3>
            ${lesson.content.map((line) => "<p>" + escapeHtml(line) + "</p>").join("")}
            <div class="progress-wrap">
              <div class="progress-fill" style="width:${progressPercent()}%"></div>
            </div>
            <p class="muted">Progress: ${progress.completedLessons.length}/${chapter.lessons.length} lessons completed</p>
            <button class="button" id="completeLessonBtn">${completed ? "Lesson Completed" : "Mark Lesson Complete"}</button>
            <button class="button secondary" id="nextLessonBtn">Next Lesson</button>
            <button class="button secondary" id="backToChaptersBtn">Back to Chapters</button>
          </div>
          <div class="card col-4">
            <h3>Lesson Navigator</h3>
            ${chapter.lessons.map((l, i) => {
              const done = progress.completedLessons.includes(i) ? "Yes" : "No";
              return "<p class='muted'>" + escapeHtml(l.title) + " - Completed: " + done + "</p>";
            }).join("")}
          </div>
        </div>
      `;
      bindLessonEvents();
    } else {
      renderQuiz();
    }
  }

  function renderQuiz() {
    const lessonsPage = document.getElementById("page-lessons");
    const chapter = getCurrentChapter();
    const progress = getCurrentProgress();
    const q = chapter.quiz[progress.quiz.index];
    lessonsPage.innerHTML = `
      <div class="grid">
        <div class="card col-8">
          <h2>Chapter Quiz</h2>
          <p class="muted">Question ${progress.quiz.index + 1} of ${chapter.quiz.length}</p>
          <h3>${escapeHtml(q.q)}</h3>
          ${q.options.map((opt, idx) =>
            '<button class="button secondary quiz-option" data-option="' + idx + '">' + escapeHtml(opt) + "</button>"
          ).join("")}
          <div id="quizResult" class="result-text"></div>
          <button class="button" id="nextQuizBtn" style="display:none;">Next Question</button>
        </div>
        <div class="card col-4">
          <h3>Quiz Score</h3>
          <p><strong>${progress.quiz.score}</strong> correct so far</p>
          <p class="muted">+10 XP per correct answer</p>
        </div>
      </div>
    `;
    bindQuizEvents();
  }

  function renderDashboard() {
    const lessonsPage = document.getElementById("page-lessons");
    const chapter = getCurrentChapter();
    const progress = getCurrentProgress();
    lessonsPage.innerHTML = `
      <div class="grid">
        <div class="card col-8">
          <h2>Dashboard: Chapter Completed</h2>
          <p><span class="pill">${course.level}</span><span class="pill">${chapter.title}</span></p>
          <p>Student: <strong>${state.studentName ? escapeHtml(state.studentName) : "Learner"}</strong></p>
          <p>Quiz Score: <strong>${progress.quiz.score}/${chapter.quiz.length}</strong></p>
          <p>Current Level: <strong>${course.level}</strong></p>
          <p>Total XP: <strong>${state.xp}</strong></p>
          <p>Streak: <strong>${state.streak} day(s)</strong></p>
          <p>Unlocked Chapters: <strong>${state.unlockedChapters.length}/${course.chapters.length}</strong></p>
          <div class="progress-wrap"><div class="progress-fill" style="width:100%"></div></div>
          <p class="muted">100% complete</p>
          <button class="button secondary" id="goHomeFromDash">Go Home</button>
          <button class="button secondary" id="backToChaptersFromDash">Back to Chapters</button>
        </div>
        <div class="card col-4">
          <h3>Next Steps</h3>
          <p class="muted">You finished the beginner chapter. More chapters can be added in this same app structure.</p>
        </div>
      </div>
    `;
    const btn = document.getElementById("goHomeFromDash");
    if (btn) {
      btn.addEventListener("click", function () {
        setPage("home");
      });
    }
    const chapterBtn = document.getElementById("backToChaptersFromDash");
    if (chapterBtn) {
      chapterBtn.addEventListener("click", function () {
        state.lessonsView = "chapters";
        saveState();
        renderLessonsPage();
      });
    }
  }

  function renderChapterSelection() {
    const lessonsPage = document.getElementById("page-lessons");
    lessonsPage.innerHTML = `
      <div class="grid">
        <div class="card col-8">
          <h2>${course.level} - Chapter Selection</h2>
          ${course.chapters.map(function (chapter, index) {
            const unlocked = state.unlockedChapters.includes(index);
            const progress = state.chapterProgress[index];
            const isComplete = progress.completed;
            const actionText = isComplete ? "Continue" : (progress.completedLessons.length > 0 || progress.quiz.active ? "Continue" : "Start");
            return `
              <div style="margin-bottom:16px;">
                <h3>${escapeHtml(chapter.title)}</h3>
                <p class="muted">${progress.completedLessons.length}/${chapter.lessons.length} lessons completed</p>
                <button class="button ${unlocked ? "" : "secondary"} chapter-select-btn" data-chapter="${index}" ${unlocked ? "" : "disabled"}>
                  ${unlocked ? actionText : "🔒 Locked - Complete previous chapter first"}
                </button>
              </div>
            `;
          }).join("")}
        </div>
        <div class="card col-4">
          <h3>Chapter Flow</h3>
          <p class="muted">Start with Chapter 1. Complete each chapter quiz to unlock the next chapter.</p>
        </div>
      </div>
    `;
    bindChapterSelectionEvents();
  }

  function bindChapterSelectionEvents() {
    const chapterButtons = document.querySelectorAll(".chapter-select-btn");
    chapterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const chapterIndex = Number(button.getAttribute("data-chapter"));
        if (!state.unlockedChapters.includes(chapterIndex)) return;
        state.currentChapter = chapterIndex;
        state.lessonsView = "content";
        syncLegacyChapterFields(state);
        saveState();
        renderLessonsPage();
      });
    });
  }

  function bindHomeEvents() {
    const saveNameBtn = document.getElementById("saveNameBtn");
    const resumeBtn = document.getElementById("resumeBtn");
    const resetBtn = document.getElementById("resetBtn");
    const msg = document.getElementById("homeMessage");
    const input = document.getElementById("studentName");

    if (saveNameBtn) {
      saveNameBtn.addEventListener("click", function () {
        state.studentName = (input.value || "").trim();
        saveState();
        updateAll();
        msg.textContent = state.studentName ? "Name saved." : "Name cleared.";
      });
    }

    if (resumeBtn) {
      resumeBtn.addEventListener("click", function () {
        markStudySession();
        setPage("lessons");
        state.lessonsView = "chapters";
        renderLessonsPage();
        updateNavStats();
        msg.textContent = "Resumed your saved progress.";
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (!confirm("Reset all saved progress? This cannot be undone.")) return;
        const fresh = defaultState();
        Object.keys(fresh).forEach((key) => { state[key] = fresh[key]; });
        saveState();
        updateAll();
        msg.textContent = "Progress reset successfully.";
      });
    }
  }

  function bindLessonEvents() {
    const progress = getCurrentProgress();
    const chapter = getCurrentChapter();
    const completeBtn = document.getElementById("completeLessonBtn");
    const nextBtn = document.getElementById("nextLessonBtn");
    const backBtn = document.getElementById("backToChaptersBtn");

    if (completeBtn) {
      completeBtn.addEventListener("click", function () {
        markStudySession();
        const idx = progress.currentLessonIndex;
        if (!progress.completedLessons.includes(idx)) {
          progress.completedLessons.push(idx);
          progress.completedLessons.sort((a, b) => a - b);
          syncLegacyChapterFields(state);
          saveState();
          updateAll();
          renderLessonsPage();
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        const total = chapter.lessons.length;
        if (progress.currentLessonIndex < total - 1) {
          progress.currentLessonIndex += 1;
          syncLegacyChapterFields(state);
          saveState();
          renderLessonsPage();
        } else {
          progress.quiz.active = true;
          progress.quiz.index = 0;
          progress.quiz.score = 0;
          progress.quiz.answeredCurrent = false;
          syncLegacyChapterFields(state);
          saveState();
          renderLessonsPage();
        }
      });
    }

    if (backBtn) {
      backBtn.addEventListener("click", function () {
        state.lessonsView = "chapters";
        saveState();
        renderLessonsPage();
      });
    }
  }

  function bindQuizEvents() {
    const progress = getCurrentProgress();
    const chapter = getCurrentChapter();
    const optionButtons = document.querySelectorAll(".quiz-option");
    const resultEl = document.getElementById("quizResult");
    const nextBtn = document.getElementById("nextQuizBtn");
    const q = chapter.quiz[progress.quiz.index];

    optionButtons.forEach((button) => {
      button.addEventListener("click", function () {
        if (progress.quiz.answeredCurrent) return;
        progress.quiz.answeredCurrent = true;
        markStudySession();
        const selected = Number(button.getAttribute("data-option"));
        const correct = selected === q.answer;

        if (correct) {
          progress.quiz.score += 1;
          state.xp += 10;
          showXpPopup(button, 10);
          resultEl.textContent = "Correct! +10 XP";
          resultEl.className = "result-text good";
        } else {
          resultEl.textContent = "Not correct. Keep going!";
          resultEl.className = "result-text bad";
        }

        optionButtons.forEach((btn) => { btn.disabled = true; });
        nextBtn.style.display = "inline-block";
        syncLegacyChapterFields(state);
        saveState();
        updateNavStats();
      });
    });

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        if (progress.quiz.index < chapter.quiz.length - 1) {
          progress.quiz.index += 1;
          progress.quiz.answeredCurrent = false;
          syncLegacyChapterFields(state);
          saveState();
          renderLessonsPage();
        } else {
          progress.quiz.active = false;
          progress.quiz.answeredCurrent = false;
          progress.completed = true;
          progress.completedLessons = chapter.lessons.map((_, i) => i);

          const nextChapterIndex = state.currentChapter + 1;
          if (nextChapterIndex < course.chapters.length && !state.unlockedChapters.includes(nextChapterIndex)) {
            state.unlockedChapters.push(nextChapterIndex);
            state.unlockedChapters.sort((a, b) => a - b);
          }

          syncLegacyChapterFields(state);
          saveState();
          updateAll();
          renderLessonsPage();
        }
      });
    }
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function bindNavbar() {
    const navButtons = document.querySelectorAll(".nav-btn");
    navButtons.forEach((btn) => {
      btn.addEventListener("click", function () {
        const page = btn.getAttribute("data-page");
        setPage(page);
        if (page === "about") renderAboutPage();
        if (page === "home") renderHomePage();
        if (page === "xp") renderXpPage();
        if (page === "lessons") {
          state.lessonsView = "chapters";
          renderLessonsPage();
        }
        if (page === "streak") renderStreakPage();
      });
    });
  }

  function updateAll() {
    updateNavStats();
    renderAboutPage();
    renderHomePage();
    renderXpPage();
    renderLessonsPage();
    renderStreakPage();
  }

  function safeBoot() {
    try {
      bindNavbar();
      updateAll();
      setPage("about");
    } catch (error) {
      console.error("Render failed:", error);
      const fallback = document.body;
      fallback.innerHTML = '<div style="padding:24px;color:#fff;background:#111;">App failed to render. Please refresh the page.</div>';
    }
  }

  safeBoot();
})();
