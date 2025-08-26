/* Opgave 1*/
console.group("opgave 1");
let data = {items: ["æble", "banan", "appelsin", "pære", "fersken"]};
data.items.push("jordbær");
console.log(data);


console.groupEnd();



/*opgave 2*/
console.group("opgave 2");
data.items.splice(1, 1);
console.log(data);


console.groupEnd();


/*opgave 3*/
console.group("opgave 3");
data.items[2] = "Changed";
console.log(data);
console.groupEnd();




