let username = prompt("Inserisci Username:");

(username === null || username === "") && alert("canceled");

(username !== null && username !== "" && username !== "Admin") && alert("I don't know you");

(username === "Admin") && (function() {
    let password = prompt("Inserisci Password:");

    (password === null || password === "") && alert("canceled");

    (password !== null && password !== "" && password !== "Agnell1no") && alert("Wrong password");

    (password === "Agnell1no") && alert("Welcome!");
})();
