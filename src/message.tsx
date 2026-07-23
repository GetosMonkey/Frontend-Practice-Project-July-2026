
// PascalCasing: and matches the file name
function Message(){
    // returns a h1 - header one - message wuith the text "Hello from Message Component"
    // this is JSX: Javascript XML, a syntax extension for JavaScript that allows you to write HTML-like code in your JavaScript files
    // we can test this at: babeljs.io/repl, by pasting the code and clicking on "transform"
    const name = "";
    if (name) {
         return <h1>Hello, {name}!</h1>; }
    else {
        return <h1>Hello, Stranger!</h1>; }

}

export default Message;