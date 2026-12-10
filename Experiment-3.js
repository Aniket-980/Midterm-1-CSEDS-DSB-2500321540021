
const fs = require('fs');


fs.writeFileSync('demo.txt', 'Hello Node.js');


let data = fs.readFileSync('demo.txt', 'utf8');
console.log("File Data:", data);

fs.writeFileSync('demo.txt', 'File Updated Successfully');

data = fs.readFileSync('demo.txt', 'utf8');
console.log("Updated Data:", data);


fs.unlinkSync('demo.txt');

console.log("File Deleted Successfully");
