import express from "express";
import dotenv from "dotenv";
import path from "path";
import mongoose from "mongoose";
import methodOverride from "method-override";
import ejsMate from "ejs-mate";
import session from "express-session";
import flash from "connect-flash"
import CampGround from "./models/campGround.models.js";
import { Review } from "./models/review.models.js";
import catchAsync from "./utils/catchAsync.js";
import ExpressError from "./utils/ExpressError.js";
import Joi from "joi";
import { campgroundSchema, reviewSchema } from "./schemas.js";
import campgrounds from "./routes/campground.js";
import reviews from "./routes/reviews.js";
const app = express();

dotenv.config({
    path: './.env'
})
const port = process.env.PORT;

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URL}/${process.env.DB_NAME}`);
        console.log(`MongoDB connected Successfully !! , Host: ${connectionInstance.connection.host}`);
    } catch (error) {
        console.log("MongoDB connection Failed !!", error);
        process.exit(1);
    }
}

connectDB();

app.engine('ejs', ejsMate);
app.set('view engine', 'ejs');
app.set('views', path.join(import.meta.dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
// app.use(express.static('public'));
app.use(express.static(path.join(import.meta.dirname, 'public')));

// Session configuration
const sessionConfig = {
    secret: 'thisshouldbeabettersecret!',
    resave: false,
    saveUninitialized: true,
    cookie: {
        httpOnly: true,
        expires: Date.now() + 1000 * 60 * 60 * 24 * 7,
        maxAge:  Date.now() + 1000 * 60 * 60 * 24 * 7
    }
}
app.use(session(sessionConfig));
app.use(flash())

app.use((req, res, next) => {
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    next();
})


app.use('/campgrounds', campgrounds);
app.use('/campgrounds/:id/reviews', reviews);

app.get('/', (req, res) => {
    // res.render('home');
    res.redirect('/campgrounds');
})

app.use((req, res, next) => {
    // res.status(404).send("Page Not Found !!");
    next(new ExpressError("Page Not Found !!", 404));
})

app.use((err, req, res, next) => {
    // res.send("Something went wrong !!");
    const { message = " Something went wrong !!", statusCode = 500 } = err;
    res.status(statusCode).render('error', { err });
})

app.listen(port, () => {
    console.log(`App is listening on port ${port}`);
})