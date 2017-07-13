const fs = require('fs');
const path = require('path');
const md2bb = require("md2bb");

var mdFile = path.join(__dirname, 'Workshop-Description.md'),
    outputFile = path.join(__dirname, 'Workshop-Description.steam.txt');

fs.readFile(mdFile, function(err, data) {
    if (err) {
        console.error('Error loading markdown file.', err);
    }
    var converted = unescape(md2bb(data.toString()));
    console.log(converted);

    fs.writeFile(outputFile, converted, function(err) {
        if (err) {
            console.error('Error while writing converted bb-code to file '+outputFile, err);
        }
        console.log("\nMarkdown well converted ! Content saved in "+outputFile);
    });
});

function unescape(html) {
    // explicitly match decimal, hex, and named HTML entities
    return html.replace(/&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/g, function(_, n) {
        n = n.toLowerCase();
        if (n === 'colon') return ':';
        if (n.charAt(0) === '#') {
            return n.charAt(1) === 'x'
                ? String.fromCharCode(parseInt(n.substring(2), 16))
                : String.fromCharCode(+n.substring(1));
        }
        return '';
    });
}