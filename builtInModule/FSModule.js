const fs = require('fs');

//read file
//asynchronous read
fs.readFile('example.txt', 'utf8', (err, data) => {
    if (err) {
        console.error(err);
        return;    
    }
    console.log("File content: " + data);
});

//synchronous read
try {    const data = fs.readFileSync('example.txt', 'utf8');
    console.log("File content: " + data);
} catch (err) {
    console.error(err);
}   

//--------------------------------------------------------------------------------------------

//write file    
//asynchronous write
const content = "This is some new content for the file.";           
fs.writeFile('example2.txt', content, 'utf8', (err) => {
    if (err) {
        console.error(err);
        return;    
    }   
    console.log("File written successfully!");
});

//synchronous write
try {
    fs.writeFileSync('example2.txt', content, 'utf8');
    console.log("File written successfully!");
} catch (err) {
    console.error(err);
}

//--------------------------------------------------------------------------------------------

//append file
//asynchronous append
const additionalContent = "\nThis is some additional content to append.";
fs.appendFile('example.txt', additionalContent, 'utf8', (err) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log("Content appended successfully!");
});     

//synchronous append    

try {       
    fs.appendFileSync('example.txt', additionalContent, 'utf8');
    console.log("Content appended successfully!");
} catch (err) {
    console.error(err);
}   

//--------------------------------------------------------------------------------------------

//delete file
//asynchronous delete
fs.unlink('example2.txt', (err) => {     
    if (err) {  
        console.error(err);
        return;    
    }   
    console.log("File deleted successfully!");
});

//synchronous delete
try {
    fs.unlinkSync('example2.txt');
    console.log("File deleted successfully!");
} catch (err) {
    console.error(err);
}

//--------------------------------------------------------------------------------------------

//make directory
//asynchronous make directory
fs.mkdir('exampleDir', (err) => {   
    if (err) {
        console.error(err);
        return;    
    }       
    console.log("Directory created successfully!");
});

//synchronous make directory
try {
    fs.mkdirSync('exampleDir');
    console.log("Directory created successfully!");
} catch (err) {
    console.error(err);
}

//--------------------------------------------------------------------------------------------

//remove directory
//asynchronous remove directory
fs.rmdir('exampleDir', (err) => {   
    if (err) {
        console.error(err);
        return;    
    }   
    console.log("Directory removed successfully!");
});

//synchronous remove directory
try {
    fs.rmdirSync('exampleDir');
    console.log("Directory removed successfully!");
} catch (err) {
    console.error(err);
}

