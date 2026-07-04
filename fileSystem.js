const fs = require("fs");

fs.writeFile("Welcome.txt", "Hello Node", (err) => {
    if (err) throw err;
    console.log("Welcome.txt created successfully");

    fs.readFile("Welcome.txt", "utf8", (err, data) => {
        if (err) throw err;
        console.log(data);
    });
});
