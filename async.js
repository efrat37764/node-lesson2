const fs = require('node:fs');

fs.readFile('shortText.txt', 'utf8', (err, content) => {
    if(err) {
        console.log('error reading: shortText.txt');
    }
    else{
        console.log(`num of chars in the short text: ${content.length}`);
    }
});

fs.readFile('longText1.txt', 'utf8', (err, content2) => {
    if(err) {
        console.log('error reading: longText1.txt');
    }
    else{
        console.log(`num of chars in the first long text: ${content2.length}`);
    }
});

fs.readFile('longText2.txt', 'utf8', (err, content3) => {
    if(err) {
        console.log('error reading: longText2.txt');
    }
    else{
        console.log(`num of chars in the second long text: ${content3.length}`);
    }
});

fs.readFile('no-file.txt', 'utf8', (err, content4) => {
    if(err) {
        console.log('error reading: no-file.txt');
    }
    else{
        console.log(`num of chars in no-file text: ${content4.length}`);
    }
});

