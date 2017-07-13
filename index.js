const fs = require('fs');
const path = require('path');
const md2bb = require("md2bb");

var mdFile = path.join(__dirname, 'Workshop-Description.md'),
    outputFile = path.join(__dirname, 'Workshop-Description.steam.txt');

fs.readFile(mdFile, function(err, data) {
    if (err) {
        console.error('Error loading markdown file.', err);
    }
    var converted = md2bb(data.toString());
    console.log(converted);

    fs.writeFile(outputFile, converted, function(err) {
        if (err) {
            console.error('Error while writing converted bb-code to file '+outputFile, err);
        }
        console.log("\n\nMarkdown well converted ! Content saved in "+outputFile);
    });
});