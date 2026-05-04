(function () {
  "use strict";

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

  window.COURSE_DATA = course;
})();
