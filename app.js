var firebaseConfig = {
  apiKey: "AIzaSyBXoytg--KkAcebZfFOGqLjHFCA3dd_2z4",
  authDomain: "fmpproject-98aed.firebaseapp.com",
  projectId: "fmpproject-98aed",
  storageBucket: "fmpproject-98aed.firebasestorage.app",
  messagingSenderId: "753465907745",
  appId: "1:753465907745:web:f2a5bca58bba2f1a1f6160",
  measurementId: "G-6ZN9S0G4Y6"
};

// Initialize Firebase
var app = firebase.initializeApp(firebaseConfig);
var db = firebase.database();

const input = document.getElementById("todo");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const list = document.getElementById("todoList");

//  Add Todo
addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = text;
  li.appendChild(span);

  //  Edit button
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "edit";
  editBtn.onclick = () => {
    const newText = prompt("Edit your task:", span.textContent);
    if (newText && newText.trim() !== "") {
      span.textContent = newText.trim();
    }
  };
  li.appendChild(editBtn);

  //  Delete button
  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.className = "delete";
  delBtn.onclick = () => li.remove();
  li.appendChild(delBtn);

  list.appendChild(li);
  input.value = "";
});






