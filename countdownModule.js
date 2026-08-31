// Set2/countdownModule.js
// =============================================================================
// Task 15 (supporting file): local module holding the countdown logic,
// exported with module.exports so it can be imported elsewhere with
// require().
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
  const result = await checkTimeLeftPromise(seconds);
  return `Countdown finished: ${result}`;
}

module.exports = {
  checkTimeLeftPromise,
  runCountdownAsync,
};
