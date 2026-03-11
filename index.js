import express from "express";

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Hola Mundo xdxd");
});
app.get("/home", (req, res) => {
    res.send("home");
});

app.listen(PORT, () => {
    /*console.log(`Servidor corriendo en http://localhost:${PORT}`);*/
});


/*console.log("Hola Mundo xdxd");

const port = process.env.PORT;

console.log(port);
console.log(process.cwd());*/