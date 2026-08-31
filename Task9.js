// Set2/Task9.js
// =============================================================================
// Task 9: Countdown Timer & Notification App — Node Timers & Global Objects
// =============================================================================
// -> Use setInterval to print the remaining seconds every second, stopping it
//    with clearInterval exactly when the countdown reaches zero.
// -> Use a separate setTimeout to trigger a "Time's up!" notification once
//    the countdown ends.
// =============================================================================

let remaining = 3; // short duration so the practical output stays quick to read

console.log(`Starting countdown from ${remaining}s`);

const intervalId = setInterval(() => {
  console.log(`Time remaining: ${remaining}s`);
  remaining--;

  if (remaining < 0) {
    clearInterval(intervalId); // stop the interval exactly at 0

    // Separate setTimeout used for the final notification
    setTimeout(() => {
      console.log("Time's up!");
    }, 300);
  }
}, 1000);

// ---------------------------------------------------------------------------
// Expected sample console output (over ~4 seconds):
//
// Starting countdown from 3s
// Time remaining: 3s
// Time remaining: 2s
// Time remaining: 1s
// Time remaining: 0s
// Time's up!
// ---------------------------------------------------------------------------
