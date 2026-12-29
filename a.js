let fruits=["Apple","Banana","custardApple"]
console.log(fruits);
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);
console.log(fruits[1]="mango");
console.log(fruits);
fruits.push("cherry");
console.log(fruits);
fruits.shift("Apple");
console.log(fruits);
fruits.unshift("apple");
console.log(fruits);
let menu=["starters","biryani","curry","salad"];
console.log(menu);
menu.splice(3,3,"sweets");
console.log(menu);
console.log(menu.includes("mandi"));
console.log(menu.slice(0,2));