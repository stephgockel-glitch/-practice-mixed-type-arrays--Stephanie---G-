// profile.js

// Task 1: Create the Profile
let profile = [
  "Avery Johnson",       // name
  28,                    // age
  true,                  // subscription status
  "St. Louis, MO",       // location
  ["reading", "hiking"]  // hobbies
];

console.log("Initial profile:", profile);

// Task 2: Access and Log Profile Details
console.log("User's name:", profile[0]);        // first element
console.log("Second hobby:", profile[4][1]);    // second hobby

// Task 3: Modify the Profile
profile[1] = 29;                  // update age
profile[4].push("photography");   // add new hobby

// Task 4: Display the Updated Profile
console.log("Updated profile:", profile);
