if(process.env.NODE_ENV != "production") {
    require('dotenv').config();
}

const express = require("express");
const app = express();
const mysql = require("mysql2");
const path = require("path");
const ejsMate = require("ejs-mate");
const methodOverride = require("method-override");
const { v4: uuidv4 } = require("uuid");
const ExpressError = require("./utils/ExpressError");
const {validateSchool, validateCoordinate} = require("./middleware.js");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
app.use(express.urlencoded({extended: true}));
app.engine("ejs", ejsMate);
app.use(methodOverride("_method"));



const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'schoolmanagement',
    password: process.env.PASSWORD
});


// Home Route
app.get("/schools", (req, res) => {
    let q = "SELECT * FROM schools";
    connection.query(q, (err, allSchools) => {
    if (err) return res.send("Error fetching schools");
    res.render("schools/index.ejs", {allSchools});
    });
});


// New Route
app.get("/schools/add", (req, res,) => {
    res.render("schools/new.ejs");
});

// Add Route
app.post("/schools", validateSchool, (req, res, next) => {
    let school = { id: uuidv4(), ...req.body.school};
    let q = "INSERT INTO schools SET ?";
    connection.query(q, school, (err, result) => {
        if (err) return next(err);
        console.log(result);
        res.redirect("/schools");
    });
})

// Haversine distance function
function getDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

// Get Find Route
app.get("/schools/list", (req, res) => {
    res.render("schools/list.ejs", { schools: [] });
});

// Post Find Route
app.post("/schools/list", validateCoordinate, (req, res) => {
    let { latitude, longitude } = req.body.school;
    latitude = parseFloat(latitude);
    longitude = parseFloat(longitude);

    const radius = 10;
    let q = "SELECT * FROM schools";
    connection.query(q, (err, schools) => {
        if (err) return next(err);

        const filtered = schools.filter(school => {
            const dist = getDistance(latitude, longitude, school.latitude, school.longitude);
            return dist <= radius;
        });

        res.render("schools/list.ejs", { schools: filtered });
    });
});

// Show Route
app.get("/schools/:id", (req, res) => {
    let { id } = req.params;
    let q = "SELECT * FROM schools WHERE id = ?";
    
    connection.query(q, [id] , (err, result) => {
        let school = result[0];
        res.render("schools/show.ejs", {school})
    })
})

// Get Update Route
app.get("/schools/:id/edit", (req, res) => {
    let { id } = req.params;
    let q = "SELECT * FROM schools WHERE id = ?"
    
    connection.query(q, [id], (err, result) => {
        let school = result[0];
        res.render("schools/edit.ejs", {school});
    })
    
})

// Patch Update Route
app.patch("/schools/:id", validateSchool, (req, res, next) => {
    let { id } = req.params;
    let { name, address, latitude, longitude } = req.body.school;
    let q = "UPDATE schools SET name = ?, address = ?, latitude = ?, longitude = ? WHERE id = ?";

    connection.query(q, [name, address, latitude, longitude, id,], (err, result) => {
        console.log(result);
        res.redirect(`/schools/${id}`);
    });
});

// Delete Route
app.delete("/schools/:id", (req, res, next) => {
    let { id } = req.params;
    let q = "DELETE FROM schools WHERE id = ?";

    connection.query(q, [id], (err, result) => {
        if (err) return next(err); 
        res.redirect("/schools");
    });
});

// Error Handler
app.all(/.*/, (req, res, next) => {
    next(new ExpressError(404, "Page not found!"));
});

app.use((err, req, res, next) => {
    let {statusCode=500, message} = err;
    res.status(statusCode).render("error.ejs", {message});
});


app.listen(8080, () => {
    console.log("Port listening on : 8080");
});