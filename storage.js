(function () {
  "use strict";

  const course = window.COURSE_DATA;
  const STORAGE_KEY = "code-and-code-progress-v1";

  function getTodayISO() {
    return new Date().toISOString().slice(0, 10);
  }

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

  const state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error("Failed to save state:", error);
    }
  }

  window.appState = state;
  window.defaultState = defaultState;
  window.loadState = loadState;
  window.saveState = saveState;
  window.sanitizeState = sanitizeState;
  window.getTodayISO = getTodayISO;
  window.syncLegacyChapterFields = syncLegacyChapterFields;
})();
