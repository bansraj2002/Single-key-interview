// // Section 4 - JavaScript

// // ====================================================================================================
// // 4.1 What does this code print to the console? You may run it. Then, in one line, say WHY.
// // ====================================================================================================

// // Output: NaN
// // Why?: The loop condition `i <= arr.length` causes the loop to run one extra iteration where `arr[3]` is `undefined`, and adding `undefined` to `total` results in `NaN`.

// function check(arr) {
//   let total = 0;
//   for (let i = 0; i <= arr.length; i++) {
//     total += arr[i];
//   }
//   return total;
// }


// // ====================================================================================================
// // 4.2 The function below should add up amounts from an array of expense objects, filtered by category. 
// //     It has a bug. Identify the bug and write the corrected line.
// // ====================================================================================================

// // Bug: The condition in the `if` statement uses the assignment operator `=` instead of a comparison operator (`===` or `==`).
// // Corrected line: if (e.category === category) {

// function totalByCategory(expenses, category) {
//   let total = 0;
//   for (const e of expenses) {
//     if (e.category === category) { // Corrected line
//       total += e.amount;
//     }
//   }
//   return total;
// }


// // ====================================================================================================
// // 4.3 Write a function groupByStatus(tasks) that takes an array of task objects and returns an object 
// //     grouping the task IDs by their status.
// // ====================================================================================================

// function groupByStatus(tasks) {
//   const grouped = {};
//   for (const task of tasks) {
//     if (!grouped[task.status]) {
//       grouped[task.status] = [];
//     }
//     grouped[task.status].push(task.id);
//   }
//   return grouped;
// }




// Test 4.1
function check(arr) {
    let total = 0;
    for (let i = 0; i <= arr.length; i++) {
        total += arr[i];
    }
    return total;
}
console.log("4.1 Output:", check([1, 2, 3]));

// Test 4.2
function totalByCategory(expenses, category) {
    let total = 0;
    for (const e of expenses) {
        if (e.category === category) { // Corrected line
            total += e.amount;
        }
    }
    return total;
}
const expenses = [
    { category: "Food", amount: 10 },
    { category: "Travel", amount: 20 },
    { category: "Food", amount: 15 }
];
console.log("4.2 Output:", totalByCategory(expenses, "Food"));

// Test 4.3
function groupByStatus(tasks) {
    const result = {};
    for (const task of tasks) {
        if (!result[task.status]) {
            result[task.status] = [];
        }
        result[task.status].push(task.id);
    }
    return result;
}
const tasks = [
    { id: "T1", status: "Pending" },
    { id: "T2", status: "Done" },
    { id: "T3", status: "Pending" },
    { id: "T4", status: "InProgress" },
    { id: "T5", status: "Done" }
];
console.log("4.3 Output:", groupByStatus(tasks));
