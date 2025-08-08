// Step 1: Create an empty shopping list array
let shoppingList = [];

// Step 2: Add milk, bread, and apples
shoppingList.push("milk", "bread", "apples");

// Step 3: update"bread" with "banana" and "eggs"
let breadIndex = shoppingList.indexOf("bread");
if (breadIndex !== -1) {
    shoppingList.splice(breadIndex, 1, "banana", "eggs");
}
//step 4:remove last item from array
shoppingList.pop()
// Step 5: Sort the list alphabetically
shoppingList.sort();


// Step 6: Add lettuce and carrots
shoppingList.push("carrots", "lettuce");

// Step 7: Sort again to keep alphabetical order
shoppingList.sort();


// Step 8: Display the final list

console.log("Final Shopping List:", shoppingList);


let items = [];
