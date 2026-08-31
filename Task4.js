// Set2/Task4.js
// =============================================================================
// Task 4: Countdown Timer & Notification App — NodeJS REPL Introduction
// =============================================================================
// -> In the Node REPL, a small snippet was tested that calculates the seconds
//    remaining between two Date objects. The REPL session looked like this:
//
//      > const d1 = new Date();
//      undefined
//      > const d2 = new Date(d1.getTime() + 5000);
//      undefined
//      > Math.round((d2 - d1) / 1000)
//      5
//
// -> That working snippet has been moved into this file as a reusable
//    function, secondsBetween(startDate, endDate).
// =============================================================================

function secondsBetween(startDate, endDate) {
  return Math.round((endDate - startDate) / 1000);
}

const start = new Date();
const end = new Date(start.getTime() + 5000); // 5 seconds later

console.log(`Seconds between the two Date objects: ${secondsBetween(start, end)}`);

// ---------------------------------------------------------------------------
// Expected sample console output:
//
// Seconds between the two Date objects: 5
// ---------------------------------------------------------------------------
