// Set2/Task11.js
// =============================================================================
// Task 11: Countdown Timer & Notification App — Try/Catch Error Handling & Async-Await Concepts
// =============================================================================
// -> Write an async function runCountdownAsync(seconds) that awaits
//    checkTimeLeftPromise(seconds) inside a try/catch block.
// -> Demonstrate the catch block firing by passing an invalid (negative)
//    duration.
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

async function runCountdownAsync(seconds) {
  try {
    const result = await checkTimeLeftPromise(seconds);
    console.log('Success:', result);
  } catch (err) {
    console.error('Caught an error ->', err.message);
  }
}

async function main() {
  await runCountdownAsync(3);   // valid duration -> success path
  await runCountdownAsync(-5);  // invalid duration -> triggers catch block
}

main();

// ---------------------------------------------------------------------------
// Expected sample console output:
//
// Success: 3 second(s) remaining
// Caught an error -> Invalid duration: seconds cannot be negative
// ---------------------------------------------------------------------------
