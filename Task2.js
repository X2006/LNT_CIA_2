// Set2/Task2.js
// =============================================================================
// Task 2: Countdown Timer & Notification App — Understanding How Node.js Works & Node.js Architecture
// =============================================================================
// -> Comment explaining how V8 and libuv let countdown.js keep accepting
//    terminal input while a timer runs in the background:
//
// Node.js runs JavaScript using Google's V8 engine, which compiles and
// executes our JS code (parses the script, runs functions, manages the call
// stack and heap memory). V8 by itself is synchronous and single-threaded —
// it has no built-in concept of timers, files, or networking.
//
// libuv is a C library that Node uses underneath V8 to provide the event
// loop, a thread pool, and access to OS-level async operations (timers, file
// I/O, DNS, networking, etc.). When our code calls setTimeout(), V8 hands the
// timer off to libuv, which tracks it in the background using the OS's timer
// facilities — NOT on the JS call stack. Because that waiting happens outside
// V8's call stack, Node's single JS thread is immediately free to keep
// running other code, including reading from process.stdin (terminal input)
// while the timer is still counting down in the background. Once the timer
// expires, libuv queues the callback and the event loop pushes it onto the
// call stack to run.
//
// -> Demonstration: start a setTimeout and immediately print another message
//    before the timer fires.
// =============================================================================

setTimeout(() => {
  console.log('[Timer] This message prints AFTER ~1000ms, once libuv reports the timer has expired.');
}, 1000);

console.log('[Immediate] This message prints right away — Node did not wait for the timer above, so it could just as easily be reading terminal input here instead.');

// ---------------------------------------------------------------------------
// Expected sample console output:
//
// [Immediate] This message prints right away — Node did not wait for the timer above, so it could just as easily be reading terminal input here instead.
// [Timer] This message prints AFTER ~1000ms, once libuv reports the timer has expired.
// ---------------------------------------------------------------------------
