
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });

    if (req.url === "/") {
        let message1 = "Hello, this is my first Node.js program!";
        let message2 = "I am excited to learn more about Node.js!";
        let combinedMessage = message1 + " " + message2;

        res.end(`<h2>${combinedMessage}</h2>
                 <p>Go to <a href="/sentences">/sentences</a> to see character count.</p>`);
    } 
    else if (req.url === "/sentences") {
        let sentences = [
            "Node.js is a JavaScript runtime.",
            "It is built on Chrome's V8 JavaScript engine.",
            "I am learning Node.js with excitement!"
        ];
        
        let htmlOutput = "<h2>Sentence Character Count</h2>";
        sentences.forEach((sentence, index) => {
            htmlOutput += `<p>Sentence ${index + 1}: "${sentence}" → Characters: ${sentence.length}</p>`;
        });
        htmlOutput += `<p><a href="/">Go back to home</a></p>`;
        
        res.end(htmlOutput);
    } 
    else {
        res.end("<h2>404 Not Found</h2>");
    }
});

server.listen(8080, () => {
    console.log("Server running at http://localhost:8080/");
});
