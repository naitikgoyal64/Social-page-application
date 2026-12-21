import mongoose from 'mongoose'

const commentSchema = new mongoose.Schema(
    {
        commentedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        commentText: {
            type: String,
            required: true,
            trim: true
        }
    },
    {
        timestamps: true
    }
)

const postSchema = new mongoose.Schema(
    {
        content: {
            type: String,
            required: true
        },
        image: {
            type: String,
        },
        isPosted: {
            type: Boolean,
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        likes: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User"
            }
        ],
        comments: [commentSchema]
    },
    {
        timestamps: true
    }
)

// postSchema.pre("validate", function () {
//     if (!this.text?.trim() && !this.image) {
//         this.invalidate("text", "Post must contain content or an image")
//     }
// })


export const Post = mongoose.model("Post", postSchema)




    

