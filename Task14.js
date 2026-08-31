// Set2/Task14.js
// =============================================================================
// Task 14: Countdown Timer & Notification App — Recursive Functions, Event Loop
//          Execution Flow & EventEmitter
// =============================================================================
// (This file focuses on the EventEmitter portion of Task 14.)
// -> Create an EventEmitter named countdownEmitter that emits a 'timeUp'
//    event when the countdown reaches zero.
// -> Add a listener that logs "Notification: Time is up!" whenever 'timeUp'
//    fires.
// =============================================================================

const EventEmitter = require('events');

const countdownEmitter = new EventEmitter();

countdownEmitter.on('timeUp', () => {
  console.log('Notification: Time is up!');
});

let remaining = 2; // short duration for a quick, readable demo

console.log(`Emitter countdown starting from ${remaining}s`);

const id = setInterval(() => {
  console.log(`...${remaining}`);
  remaining--;
  if (remaining < 0) {
    clearInterval(id);
    countdownEmitter.emit('timeUp'); // fires the listener above
  }
}, 500);

// ---------------------------------------------------------------------------
// Expected sample console output (over ~2 seconds):
//
// Emitter countdown starting from 2s
// ...2
// ...1
// ...0
// Notification: Time is up!
// ---------------------------------------------------------------------------
