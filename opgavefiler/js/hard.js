/* opgave 1 */



console.group("opgave 1");
// Laver et data object, hvor der er et angivet navn, samt nogle items
let todoApp = {
    list: [
        {
            name: "Indkøb",
            items: [
                {text: "Mælk", done: false},
                {text: "Boller", done: true}
            ]
        },
        {
            name: "Rengøring",
            items: [
                {text: "Vaske bordet", done: true},
                {text: "Vaske gulvet", done: false}
            ]
        }
    ]
};

console.log(todoApp);
console.groupEnd();
/* opgave 2 */
console.group("opgave 2");
// En function til at tilføje et item til en valgt liste
function addItem(listKey, itemText) {
    let list = todoApp.list[listKey];
    if (list) {
        list.items.push({text: itemText, done: false});
    } else {
        console.log("Listen blev ikke fundet!");
    };
};

// Her køre man sin function, så de bliver tilføjet
addItem(0, "Æbler");
addItem(1, "Vaske vinduer");
console.log(todoApp);



console.groupEnd();
/* opgave 3 */
console.group("opgave 3");
// Ændre done til at være true eller false, hvis den er false normalt, bliver den ændret til true og omvendt
function toggleItemDone(listKey, itemNr) {
    let list = todoApp.list[listKey];
    if (list && list.items[itemNr] !== undefined) {
        list.items[itemNr].done = !list.items[itemNr].done;
    }
}

// Kører sin function med en valgt liste og item nummer
toggleItemDone(0, 0);
console.log(todoApp.list[0].items);
console.groupEnd();
