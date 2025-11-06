var firebaseConfig = {
    apiKey: "AIzaSyCA95-bMwk6JO9dgvWTUpjmFoEm3MvsWKs",
    authDomain: "todo-application-f4702.firebaseapp.com",
    databaseURL: "https://todo-application-f4702-default-rtdb.firebaseio.com",
    projectId: "todo-application-f4702",
    storageBucket: "todo-application-f4702.firebasestorage.app",
    messagingSenderId: "928809023829",
    appId: "1:928809023829:web:11f569c61403817dcc17dc",
    measurementId: "G-4HYJ416BET"
};

// Initialize Firebase
var app = firebase.initializeApp(firebaseConfig);

firebase.database().ref("todos").on("child_added", function (data) {

    console.log(data.val());

    var liELement = document.createElement("li");

    var ulElement = document.getElementById("items_data");

    //   create delete button element with DOM

    var DelbtnElement = document.createElement("button");

    var DelbtnText = document.createTextNode("Delete");

    DelbtnElement.setAttribute("onclick", "deleteSingleTodo(this)");

    DelbtnElement.setAttribute("id", data.val().id);

    DelbtnElement.setAttribute("class", "deletebtn");

    DelbtnElement.appendChild(DelbtnText);

    //   create Edit button element with DOM

    var EditbtnElement = document.createElement("button");

    var EditbtnText = document.createTextNode("Edit");

    EditbtnElement.appendChild(EditbtnText);

    EditbtnElement.setAttribute("onclick", "EditSingleTodo(this)");

    EditbtnElement.setAttribute("id", data.val().id);

    EditbtnElement.setAttribute("class", "Editbtn");

    var liText = document.createTextNode(data.val().todo_value);

    liELement.appendChild(liText);

    ulElement.appendChild(liELement);
    liELement.appendChild(DelbtnElement);

    liELement.appendChild(EditbtnElement);

    console.log(liELement);
});

function addTodo() {

    try {

        var todoInput = document.getElementById("todoInput");

        var todoText = todoInput.value.trim();
        if (!todoText || todoText.trim() === "") {

            alert("Please enter a valid todo!");

            return;
        } else {

            var id = firebase.database().ref("todos").push().key;


            var obj = {

                // todo_value: todoInput.value,
                todo_value: todoText.trim(),

                id: id,

            };

            firebase.database().ref(`todos/${id}`).set(obj);

        }

        todoInput.value = "";

        //   alert("required input field");

    } catch (error) {

        console.log(error);

    }

}

function deleteAllTodos() {

    var ulElement = document.getElementById("items_data");

    ulElement.innerHTML = "";

    firebase.database().ref("todos").remove();

}

function deleteSingleTodo(getSignelTodo) {

    getSignelTodo.parentNode.remove();

    firebase.database().ref(`todos/${getSignelTodo.id}`).remove();

}

function EditSingleTodo(editSingleTodo) {

    var userInput = prompt("Enter Updated value");

    editSingleTodo.parentNode.firstChild.nodeValue = userInput;

    var obj = {
        todo_value: userInput,
        id: editSingleTodo.id,
    };

    firebase.database().ref(`todos/${editSingleTodo.id}`).set(obj);

}

function toggleTheme() {

    document.body.classList.toggle("dark-mode");

}