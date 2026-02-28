
// Smart Task Manager

let inputfield = document.querySelector("#dataenter");
let addtask = document.querySelector(".addtask");
let list = document.querySelector(".tasklist");

let all = document.getElementById("all");
let active = document.getElementById("active");
let completed = document.getElementById("completed");

// Logic

addtask.addEventListener("click", () => {
    let tasktext = inputfield.value.trim();
    if (tasktext === "") {
        alert("Enter a task");
        return;
    }


    let store = localStorage.setItem('Text', tasktext);
    console.log(store);

    let li = document.createElement("li");
    li.setAttribute("data-status", "active");

    // Checkbox
    let check = document.createElement("input");
    check.type = "checkbox";
    check.classList.add("checkbox");
    li.appendChild(check);

    // Text
    let span = document.createElement("span");
    span.classList.add("task-text");
    span.textContent = tasktext;
    li.appendChild(span);

    // Icons container
    let div = document.createElement("div");
    div.classList.add("icon-contain");
    li.appendChild(div);

    // Delete icon
    let del = document.createElement("i");
    del.classList.add("fa-solid", "fa-x", "del");
    div.appendChild(del);

    // Edit icon
    let edit = document.createElement("i");
    edit.classList.add("fa-regular", "fa-pen-to-square", "edit");
    div.appendChild(edit);

    list.appendChild(li);
    inputfield.value = "";

    // CHECKBOX CHANGE
    check.addEventListener("change", () => {
        if (check.checked) {
            li.setAttribute("data-status", "completed");
            li.style.opacity = ".6";
            li.style.textDecoration = "line-through";
        } else {
            li.setAttribute("data-status", "active");
            li.style.opacity = "1";
            li.style.textDecoration = "none";
        }
        applyFilter(); // auto update filter
    });

    // DELETE TASK
    del.addEventListener("click", () => {
        li.remove();
    });

    // EDIT TASK
    edit.addEventListener("click", () => {
        let editInput = document.createElement("input");
        editInput.type = "text";
        editInput.value = span.textContent;
        editInput.classList.add("edit-input-field");

        li.replaceChild(editInput, span);
        editInput.focus();

        // Correct by chatgpt
        let save = () => {
            let newtxt = editInput.value.trim();
            if (newtxt === "")
                newtxt = span.textContent;
            span.textContent = newtxt;
            li.replaceChild(span, editInput);
        };


        editInput.addEventListener("blur", save);
        editInput.addEventListener("keyup", e => {
            if (e.key === "Enter") {
                save();
            }
        });
    });
});

// All button (Chatgpt)

let currentFilter = "all";

function applyFilter() {
    let items = document.querySelectorAll(".tasklist li");

    items.forEach(li => {
        let status = li.getAttribute("data-status");

        if (currentFilter === "all") {
            li.style.display = "flex";
        }
        else if (currentFilter === "active") {
            li.style.display = status === "active" ? "flex" : "none"; //shorthand
        }
        else if (currentFilter === "completed") {
            li.style.display = status === "completed" ? "flex" : "none"; //shorthand
        }
    });
};


all.addEventListener("click", () => {
    currentFilter = "all";
    applyFilter();
});

active.addEventListener("click", () => {
    currentFilter = "active";
    applyFilter();
});

completed.addEventListener("click", () => {
    currentFilter = "completed";
    applyFilter();
});

