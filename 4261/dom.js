
document.getElementById("heading1").innerHTML = "DOM is awesome";

let p = document.getElementById("paragraph1");
p.innerHTML = "DOM is easy to learn";

function addRow() {
    let table = document.getElementById("table1");

    let newRow = table.insertRow();

    let cell1 = newRow.insertCell(0);
    let cell2 = newRow.insertCell(1);
    let cell3 = newRow.insertCell(2);

    cell1.innerHTML = "4";
    cell2.innerHTML = "Joe";
    cell3.innerHTML = "32";
}

addRow();

console.log(document);