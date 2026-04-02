const path = require('path');

console.log("Current directory: " + __dirname);
console.log("Current file name: " + __filename);
console.log("Current file name without path: " + path.basename(__filename));
console.log("Current file extension: " + path.extname(__filename));
console.log("Current file directory name: " + path.dirname(__filename));

//parse :- it returns an object with the root, dir, base, ext, and name of the path
const parsedPath = path.parse(__filename);
console.log("Parsed path: " + JSON.stringify(parsedPath));

//join
const joinedPath = path.join(__dirname, 'subfolder', 'file.txt');
console.log("Joined path: " + joinedPath);

//resolve
const resolvedPath = path.resolve(__dirname, 'subfolder', 'file.txt');
console.log("Resolved path: " + resolvedPath);

//difference between join and resolve is that join simply concatenates the path segments, 
// while resolve resolves the path segments into an absolute path. 
// If the first segment is an absolute path, resolve will ignore the previous segments and start from the root. 
// If the first segment is a relative path, resolve will resolve it against the current working directory.