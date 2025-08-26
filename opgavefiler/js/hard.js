/* opgave 1 */



console.group("opgave 1");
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
function addItem(listKey, itemText) {
    let list = todoApp.list[listKey];
    if (list) {
        list.items.push({text: itemText, done: false});
    } else {
        console.log("Listen blev ikke fundet!");
    };
};

addItem(0, "Æbler");
addItem(1, "Vaske vinduer");
console.log(todoApp);



console.groupEnd();
/* opgave 3 */
console.group("opgave 3");
function toggleItemDone(listKey, itemNr) {
    let list = todoApp.list[listKey];
    if (list && list.items[itemNr] !== undefined) {
        list.items[itemNr].done = !list.items[itemNr].done;
    }
}

toggleItemDone(0, 0);
console.log(todoApp.list[0].items);
console.groupEnd();
