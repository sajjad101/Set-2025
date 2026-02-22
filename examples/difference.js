const shoppingList = new Set(["Milk", "Bread", "Eggs", "Cheese"]);
const boughtItems = new Set(["Bread", "Eggs"]);

const remainingItems1 = shoppingList.difference(boughtItems);

console.log(remainingItems1); 
// Set {"Milk", "Cheese"}

// .................................................
const warehouseItems = new Set([
  "Laptop", "Mouse", "Keyboard", "Monitor", "Headset"
]);
const soldItems = new Set(["Mouse", "Keyboard", "Headset"]);

const remainingItems2 = warehouseItems.difference(soldItems);

console.log(remainingItems2); 
// Set { 'Laptop', 'Monitor' }


// Before difference, we had:

Set.prototype.difference = function(otherSet) {
  return new Set([...this].filter(x => !otherSet.has(x)));
};

const a = new Set([1,2,3]);
const b = new Set([2]);
console.log(a.difference(b)); // Set {1,3}