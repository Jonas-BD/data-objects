/* Opgave 1*/
console.group("opgave 1");
// Laver et data object
let data = {items: ["æble", "banan", "appelsin", "pære", "fersken"]};
// Tilføjer et item til objectet til sidst
data.items.push("jordbær");
console.log(data);


console.groupEnd();



/*opgave 2*/
console.group("opgave 2");
// Fjerner det andet item i objectet, i dette tilfælde 'banan'
data.items.splice(1, 1);
console.log(data);


console.groupEnd();


/*opgave 3*/
console.group("opgave 3");
// Ændre navnet på et item
data.items[2] = "Changed";
console.log(data);
console.groupEnd();




