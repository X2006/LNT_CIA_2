// Set2/Task13.js
// =============================================================================
// Task 13: Countdown Timer & Notification App — Callback Examples & the Event Loop, Job Queue
// =============================================================================
// -> Write a snippet combining a setTimeout, a resolved Promise .then(), and
//    a synchronous console.log, predicting the output order in a comment
//    first.
//
// PREDICTION (written BEFORE running the snippet):
//   1. "Sync log"            -> runs immediately on the call stack
//   2. "Promise .then() log" -> microtask/job queue, drained before any
//                                macrotask
//   3. "setTimeout log"      -> macrotask/callback queue, runs last even
//                                with a 0ms delay
// Expected order: Sync -> Promise -> Timeout
// =============================================================================

setTimeout(() => {
  console.log('3) setTimeout log (macrotask / callback queue)');
}, 0);

Promise.resolve().then(() => {
  console.log('2) Promise .then() log (microtask / job queue)');
});

console.log('1) Sync log (runs first on the call stack)');

// -> Run the snippet and confirm in a comment whether the predicted order
//    was correct.
//
// CONFIRMATION (written AFTER running): the actual printed order matched the
// prediction exactly — Sync -> Promise -> Timeout. This confirms that the
// microtask queue (Promises) is always fully drained before the event loop
// moves on to the macrotask/callback queue (timers), even when the timer
// delay is 0ms.

// ---------------------------------------------------------------------------
// Expected sample console output:
//
// 1) Sync log (runs first on the call stack)
// 2) Promise .then() log (microtask / job queue)
// 3) setTimeout log (macrotask / callback queue)
// ---------------------------------------------------------------------------
