import mongoose, {Schema} from "mongoose";

const reviewSchema = new Schema({
    body: String,
    rating: Number
}, {timestamps: true})


export const Review = mongoose.model('Review', reviewSchema);