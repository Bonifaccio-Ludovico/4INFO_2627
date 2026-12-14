function user(){
    let username = prompt("Come ti chiami?")
    username || alert("Cancel")
    username == null || username == "Admin" || alert("non ti conosco")
    username == "Admin" && (p=prompt("password"))
    p || alert("Cancel")
    p==null || p == "Agnell1no" || alert("Wrong password")
    p == "Agnell1no" && alert("Welcome")
}