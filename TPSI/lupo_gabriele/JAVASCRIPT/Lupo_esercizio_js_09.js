username = prompt("Qual'è il tuo username?")
username || alert("Canceled")
username == null || username == "Admin" || alert("I don't know you")

username == "Admin" && (password = prompt("Qual'è la password?"))

password || alert("Canceled")
password == null || password == "Agnell1no" || alert("Wrong password")
password == "Agnell1no" && alert("Welcome")
