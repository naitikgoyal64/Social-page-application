import { Router } from 'express'
import { verifyJWT } from '../middlewares/auth.middleware.js';
import { createPost, allPosts, toggleLike, createComment } from '../controllers/post.controller.js';

const router = Router()

router.route("/createPost").post(verifyJWT, createPost)
router.route("/allPosts").get(allPosts)
router.route("/:postId/like").post(verifyJWT, toggleLike)
router.route("/:postId/comment").post(verifyJWT, createComment)

export default router;