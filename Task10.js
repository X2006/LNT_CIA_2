// Set2/Task10.js
// =============================================================================
// Task 10: Countdown Timer & Notification App — JavaScript Promises — Introduction, Detail & Revisited
// =============================================================================
// -> Rewrite checkTimeLeftCallback (Task 8) as a Promise-based function
//    checkTimeLeftPromise(seconds).
// -> Chain .then()/.catch() to log the result or any error.
// =============================================================================

function checkTimeLeftPromise(seconds) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (seconds < 0) {
        reject(new Error('Invalid duration: seconds cannot be negative'));
      } else {
        resolve(`${seconds} second(s) remaining`);
      }
    }, 500);
  });
}

console.log('Checking time left (promise style)...');

checkTimeLeftPromise(7)
  .then((result) => console.log('Result:', result))
  .catch((err) => console.error('Error:', err.message));

// ---------------------------------------------------------------------------
// Expected sample console output:
//
// Checking time left (promise style)...
// Result: 7 second(s) remaining
// ---------------------------------------------------------------------------
