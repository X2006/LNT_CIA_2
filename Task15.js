// Set2/Task15.js
// =============================================================================
// Task 15: Countdown Timer & Notification App — Node Modules — Types, Core/Local
//          Modules & Import-Export
// =============================================================================
// -> Move the countdown logic into a separate local module countdownModule.js,
//    exporting the relevant functions with module.exports (see
//    Set2/countdownModule.js).
// -> Import it into this file using require() and confirm the app still
//    works.
// =============================================================================

const { runCountdownAsync } = require('./countdownModule'); // local module import

async function main() {
  const result = await runCountdownAsync(5);
  console.log(result);
  console.log('countdownModule.js imported and working correctly.');
}

main();

// ---------------------------------------------------------------------------
// Expected sample console output:
//
// Countdown finished: 5 second(s) remaining
// countdownModule.js imported and working correctly.
// ---------------------------------------------------------------------------
