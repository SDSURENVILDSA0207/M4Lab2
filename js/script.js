// ==========================
// CREATE AN ARRAY OF EMPLOYEES
// ==========================

let employees = [];

// CHECK TO SEE IF STORAGE OBJECT EXISTS WHEN THE PAGE LOADS
if (localStorage.getItem("employees")) {
    employees = JSON.parse(localStorage.getItem("employees"));
} else {
    employees = [
        [10000001, "John Smith", 1111, "john@company.com", "Engineering"],
        [10000002, "Jane Doe", 2222, "jane@company.com", "Marketing"],
        [10000003, "Mike Brown", 3333, "mike@company.com", "Sales"],
        [10000004, "Sara Wilson", 4444, "sara@company.com", "QA"],
        [10000005, "David Lee", 5555, "david@company.com", "Executive"]
    ];
    localStorage.setItem("employees", JSON.stringify(employees));
}

// ==========================
// GET DOM ELEMENTS
// ==========================

const form = document.getElementById("addForm");
const empTable = document.getElementById("empTable");
const tbody = empTable.querySelector("tbody");
const empCount = document.getElementById("empCount");

const idInput = document.getElementById("id");
const nameInput = document.getElementById("name");
const extensionInput = document.getElementById("extension");
const emailInput = document.getElementById("email");
const departmentInput = document.getElementById("department");

// ==========================
// BUILD THE EMPLOYEES TABLE WHEN THE PAGE LOADS
// ==========================

buildGrid();

// ==========================
// ADD EMPLOYEE
// ==========================

form.addEventListener('submit', (e) => {

    e.preventDefault();

    let newEmployee = [
        Number(idInput.value),
        nameInput.value,
        Number(extensionInput.value),
        emailInput.value,
        departmentInput.value
    ];

    employees.push(newEmployee);

    buildGrid();

    form.reset();
    idInput.focus();
});

// ==========================
// DELETE EMPLOYEE
// ==========================

empTable.addEventListener('click', (e) => {

    if (e.target.tagName === "BUTTON") {

        if (confirm("Are you sure you want to delete this employee?")) {

            let rowIndex = e.target.parentNode.parentNode.rowIndex - 1;

            employees.splice(rowIndex, 1);

            buildGrid();
        }
    }
});

// ==========================
// BUILD THE EMPLOYEES GRID
// ==========================

function buildGrid() {

    // REMOVE EXISTING ROWS
    tbody.innerHTML = "";

    // LOOP THROUGH EMPLOYEES ARRAY
    for (let emp of employees) {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${emp[0]}</td>
            <td>${emp[1]}</td>
            <td>${emp[2]}</td>
            <td>${emp[3]}</td>
            <td>${emp[4]}</td>
            <td><button class="btn btn-danger btn-sm">X</button></td>
        `;

        tbody.appendChild(row);
    }

    // UPDATE EMPLOYEE COUNT
    empCount.textContent = employees.length;

    // STORE ARRAY IN LOCAL STORAGE
    localStorage.setItem("employees", JSON.stringify(employees));
}