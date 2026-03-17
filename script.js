function showToast(message){

let toast = document.getElementById("toast");

toast.innerText = message;
toast.className = "show";

setTimeout(()=>{
toast.className = toast.className.replace("show","");
},3000);

}

document.addEventListener("DOMContentLoaded",()=>{

const form=document.getElementById("regForm");

const toggle=document.getElementById("togglePassword");

if(toggle){

toggle.addEventListener("click",()=>{

let pass=document.getElementById("password");

if(pass.type==="password"){
pass.type="text";
}else{
pass.type="password";
}

});

}

if(form){

form.addEventListener("submit",(e)=>{

e.preventDefault();

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let password=document.getElementById("password").value;

let encoded=btoa(password);

let user={name,email,password:encoded};

let users=JSON.parse(localStorage.getItem("users"))||[];

users.push(user);

localStorage.setItem("users",JSON.stringify(users));

const xhr=new XMLHttpRequest();

xhr.open("POST","https://jsonplaceholder.typicode.com/posts",true);

xhr.setRequestHeader("Content-Type","application/json");

xhr.send(JSON.stringify(user));

showToast("User Registered");

form.reset();

});

}

loadUsers();

});

function loadUsers(){

let table=document.getElementById("userTable");

if(!table) return;

table.innerHTML="";

let users=JSON.parse(localStorage.getItem("users"))||[];

users.forEach((user,index)=>{

let hidden="*".repeat(atob(user.password).length);

table.innerHTML+=`
<tr>
<td contenteditable="true" onblur="updateUser(${index},this,'name')">${user.name}</td>
<td contenteditable="true" onblur="updateUser(${index},this,'email')">${user.email}</td>
<td>${hidden}</td>
<td>
<button onclick="deleteUser(${index})">Delete</button>
</td>
</tr>
`;

});

}

function deleteUser(index){

let users=JSON.parse(localStorage.getItem("users"))||[];

users.splice(index,1);

localStorage.setItem("users",JSON.stringify(users));

showToast("User Deleted");

loadUsers();

}

function updateUser(index,element,field){

let users=JSON.parse(localStorage.getItem("users"))||[];

users[index][field]=element.innerText;

localStorage.setItem("users",JSON.stringify(users));

showToast("User Updated");

}

function clearUsers(){

if(confirm("Delete all users?")){

localStorage.removeItem("users");

loadUsers();

showToast("All Users Cleared");

}

}