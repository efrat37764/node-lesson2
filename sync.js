const start = new Date();

const fs = require('node:fs');

const content = fs.readFileSync('shortText.txt', 'utf8');
console.log(`num of chars in the short text: ${content.length}`);

const content2 = fs.readFileSync('longText1.txt', 'utf8');
console.log(`num of chars in the first long text: ${content2.length}`);

const content3 = fs.readFileSync('longText2.txt', 'utf8');
console.log(`num of chars in the second long text: ${content3.length}`);

const end =new Date();
console.log(`the program took ${end-start} milliseconds`);