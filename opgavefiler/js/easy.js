/* opgave 1 */
console.group("opgave 1");
// Laver et object med de valgte værdier
let person = {name: "John", age: 45, job: "Murer"};
console.log(person);

console.groupEnd();

/* opgave 2 */
console.group("opgave 2");
// Udskriver de ting fra objectet, som man beder om
console.log(person.name);
console.log(person.job);
// Skriver en tekst, hvor man kan tilføje det valgte fra objectet
console.log(person.name + " arbejder som " + person.job);

console.groupEnd();

/* opgave 3 */
console.group("opgave 3");
// Sletter det valgte item fra objectet, i dette tilfælde alderen
delete person.age;
console.log(person);


console.groupEnd();
