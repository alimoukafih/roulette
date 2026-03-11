const express = require("express");
const path = require("path");

const app = express();

// Middleware
app.use(express.static(path.join(__dirname, "../public")));
app.use(express.json());

// EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Home page
app.get("/home", (req, res) => {
    res.render("home");
});

// API Spin
app.post("/api/spin", (req, res) => {
    let { singleNumber, fourNumbers, color, evenOdd } = req.body;

    // Genera numero casuale 0-36
    const result = Math.floor(Math.random() * 37);

    // Numeri rossi in roulette
    const redNumbers = [1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];
    const resultColor = result === 0 ? "green" : redNumbers.includes(result) ? "red" : "black";

    // Trasforma valori in numeri
    const singleNum = parseInt(singleNumber);
    const fourNums = fourNumbers.map(n => parseInt(n));

    // Controlla vincite
    const singleWin = singleNum === result;
    const fourWin = fourNums.includes(result);
    const colorWin = color === resultColor;
    const evenOddWin = (evenOdd === "even" && result !== 0 && result % 2 === 0) ||
                       (evenOdd === "odd" && result % 2 === 1);

    res.json({
        result,
        color: resultColor,
        singleWin,
        fourWin,
        colorWin,
        evenOddWin
    });
});

// Avvio server
app.listen(3000, () => {
    console.log("Server avviato su http://localhost:3000");
});