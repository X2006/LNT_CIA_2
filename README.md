# CIA-2 Practical — Set 2 — Countdown Timer & Notification App

**Attempted Tasks: Task 1, Task 2, Task 4, Task 8, Task 9, Task 10, Task 11, Task 13, Task 14, Task 15**

Course: Node.js & Asynchronous JavaScript | CIA-2 | Practical Question Paper — Set 2
Christ University | L&T EduTech

## Structure

Per the exam submission instructions, code is organized in a folder named after
the assigned practical set, with one file per attempted task:

```
Set2/
├── Task1.js
├── Task2.js
├── Task4.js
├── Task8.js
├── Task9.js
├── Task10.js
├── Task11.js
├── Task13.js
├── Task14.js
├── Task15.js
└── countdownModule.js   # supporting local module for Task 15
package.json
.gitignore
README.md
```

Each `TaskN.js` file is self-contained and runnable on its own, and includes
the expected sample console output as a comment at the bottom of the file.

## How to run

```bash
npm install        # no external dependencies required, matches Task 1's setup step
node Set2/Task1.js
node Set2/Task2.js
node Set2/Task4.js
node Set2/Task8.js
node Set2/Task9.js     # runs for ~4 seconds (timers)
node Set2/Task10.js
node Set2/Task11.js
node Set2/Task13.js
node Set2/Task14.js    # runs for ~2 seconds (timers)
node Set2/Task15.js
```

## Notes

- Tasks 3, 5, 6, 7, 12 were not attempted (10 of 15 required, per the exam
  instructions). Tasks 5, 6, 7, and 12's stack-overflow portion involve
  live/interactive elements (typed terminal input mid-run, installing and
  watching `nodemon` restart the app, attaching the VS Code/Chrome debugger
  step-by-step) that are best demonstrated in person during a live terminal
  session rather than as static submitted files.
- Every file above was executed with `node <file>.js` and its real output
  verified before being committed — the comment block at the bottom of each
  file reflects actual observed output, not assumed output.
