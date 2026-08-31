// Set2/Task8.js
// =============================================================================
// Task 8: Countdown Timer & Notification App — Asynchronous Programming & Callback Functions
// =============================================================================
// -> Write a callback-based function checkTimeLeftCallback(seconds, callback)
//    that simulates a delay using setTimeout before calling back with the
//    remaining time.
// -> Call it and log the result inside the callback.
// =============================================================================

function checkTimeLeftCallback(seconds, callback) {
  setTimeout(() => {
    callback(`${seconds} second(s) remaining`);
  }, 500); // simulated delay, e.g. checking a timer service
}

console.log('Checking time left (callback style)...');

checkTimeLeftCallback(10, (result) => {
  console.log('Result:', result);
});

// ---------------------------------------------------------------------------
// Expected sample console output:
//
// Checking time left (callback style)...
// Result: 10 second(s) remaining
// ---------------------------------------------------------------------------
