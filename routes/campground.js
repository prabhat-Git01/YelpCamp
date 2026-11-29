import express from "express";
import ExpressError from "../utils/ExpressError.js";
import CampGround from "../models/campGround.models.js";
import { campgroundSchema } from "../schemas.js";

const router = express.Router();


const validateCampground = (req, res, next) => {
    const { error } = campgroundSchema.validate(req.body, {abortEarly: false});

    if(error) {
        // return next(error);
        const msg = error.details.map(el => el.message).join(',');

        throw new ExpressError(msg, 400);
    }

    next();
}

router.get('/', async (req, res) => {
    const campgrounds = await CampGround.find({});

    res.render('campgrounds/index', { campgrounds });
})

router.get('/new', (req, res) => {
    res.render('campgrounds/new');
})

router.post('/', validateCampground, async (req, res, next) => {

    // if(!req.body.campground) {
    //     throw new ExpressError("Inavlid Campground Data !!", 400);
    // }
    // const { title, location, image, price, description } = req.body.campground;
    // const campground = new CampGround({ title: title, location: location, image: image, price: price, description: description });

    const campground = new CampGround(req.body.campground);
    await campground.save();
    req.flash('success', "Successfully made a new campground !!");

    res.redirect(`/campgrounds/${campground._id}`);
})

router.get('/:id', async (req, res) => {
    const { id } = req.params;  
    const campground = await CampGround.findById(id).populate('reviews');

    res.render('campgrounds/show', { campground });
})


router.get('/:id/edit', async (req, res) => {
    const campground = await CampGround.findById(req.params.id);
    res.render('campgrounds/edit', { campground });
})

router.put('/:id', validateCampground, async (req, res) => {
    const { id } = req.params;
    await CampGround.findByIdAndUpdate(id, req.body.campground);

    res.redirect(`/campgrounds/${id}`);
})

router.delete('/:id', async (req, res) => {
    await CampGround.findByIdAndDelete(req.params.id);

    res.redirect('/campgrounds');
})


export default router;