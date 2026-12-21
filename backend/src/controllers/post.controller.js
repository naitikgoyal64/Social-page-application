import mongoose from 'mongoose'
import { asyncHandler } from '../utils/asyncHandler.js'
import { ApiError } from '../utils/ApiError.js'
import { Post } from '../models/post.model.js'
import { ApiResponse } from '../utils/ApiResponse.js'
import { User } from '../models/user.model.js'

const createPost = asyncHandler(async (req, res) => {
    const { content, image } = req.body

    if (!content && !image) {
        throw new ApiError(401, "Content or image is required")
    }

    const user = await User.findById(req.user._id)

    if (!user) {
        throw new ApiError(400, "User not found")
    }

    const post = await Post.create({
        content,
        createdBy: req.user._id
    })

    if (!post) {
        throw new ApiError(401, "Post not created")
    }

    res.status(200)
        .json(new ApiResponse(
            200,
            post,
            "Post created successfully"
        ))

})

const allPosts = asyncHandler(async (req, res) => {

    const posts = await Post.find()
        .populate("createdBy", "fullName")
        .populate("likes", "fullName")
        .populate("comments.commentedBy", "fullName")
        .sort({ createdAt: -1 });

    res
        .status(200)
        .json(new ApiResponse(
            200,
            posts,
            "All posts fetched successfully"
        ));
})

const toggleLike = asyncHandler(async(req,res) => {
    // Find post
    // Find user
    // check whether already liked
    // if yes, then remove otherwise push in the post likes

    const { postId } = req.params

    const post = await Post.findById(postId)

    if(!post) {
        throw new ApiError(400, "Post not found")
    }

    const userId = req.user._id

    const alreadyLiked = post.likes.includes(userId)

    if(alreadyLiked) {
        post.likes.pull(userId);
    } else {
        post.likes.push(userId);
    }

    await post.save()

    await post.populate("likes", "fullName")

    res
    .status(200)
    .json(new ApiResponse(
        200,
        post,
        alreadyLiked ? "Post unliked" : "Post liked"
    ))
})

const createComment = asyncHandler(async(req, res) => {
    const { postId } = req.params

    const post = await Post.findById(postId)

    if(!post) {
        throw new ApiError(400, "Post not found")
    }

    const { commentText } = req.body

    await post.comments.push({
        commentText,
        commentedBy: req.user._id
    })

    await post.save()
    await post.populate("comments.commentedBy", "fullName")

    res.status(200)
    .json(new ApiResponse(
        200,
        post,
        "Comment added successfully"
    ))


})

export { createPost, allPosts, toggleLike, createComment }