import mongoose, { Schema } from "mongoose";
import { Review } from "./review.models.js";

const CampGroundSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    image: {
        type: String  
    },
    price: {
        type: Number,
    },
    description: {
        type: String 
    },
    location: {
        type: String
    },
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: 'Review'
        }
    ]
}, {timestamps: true})

// Delete middleware
CampGroundSchema.post('findOneAndDelete', async function (doc) {
    if(doc) {
        await Review.deleteMany({
            _id: {
                $in: doc.reviews
            }
        })
    }
})

const CampGround = mongoose.model('Campground', CampGroundSchema);

export default CampGround;