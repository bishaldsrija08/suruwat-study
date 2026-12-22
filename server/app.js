const express = require("express");
const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// import routes
const authRoutes = require("./routes/auth.routes");
const resetPasswordRoutes = require("./routes/resetPassword.routes");



// use routes
app.use("/api/auth", authRoutes)
app.use("/api", resetPasswordRoutes)













// start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})