let tarefas = ["estudar", "treinar", "dormir"];

tarefas.push("comer");

tarefas.unshift("trabalhar");


tarefas.pop();

tarefas.shift();

console.log(tarefas.includes("estudar")); 

console.log(tarefas.indexOf("dormir"));

tarefas.sort();
console.log("Array final:", tarefas);