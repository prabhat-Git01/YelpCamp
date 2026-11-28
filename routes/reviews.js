import express from "express";
import ExpressError from "../utils/ExpressError.js";
import CampGround from "../models/campGround.models.js";
import { Review } from "../models/review.models.js";
import { reviewSchema } from "../schemas.js";

const router = express.Router();


const validateReview = (req, res, next) => {
    const { error } = reviewSchema.validate(req.body);
    if(error) {
        const msg = error.details.map(el => el.message).join(',');

        throw new ExpressError(msg, 400);
    }

    next();
}


// Review Route
router.post('/',validateReview, async(req, res) => {
    const campground = await CampGround.findById(req.params.id);
    const review = new Review(req.body.review);
    campground.reviews.push(review);
    await review.save();
    await campground.save();
    res.redirect(`/campgrounds/${campground._id}`);
})

router.delete('/:reviewId', async(req, res) => {
    const { id, reviewId } = req.params;
    await CampGround.findByIdAndUpdate(id, { $pull: { reviews: reviewId}});
    await Review.findByIdAndDelete(reviewId);
    res.redirect(`/campgrounds/${id}`);
})


export default router;