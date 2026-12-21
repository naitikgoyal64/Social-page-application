import React, { useState } from 'react'
import axios from 'axios'
import './commentsPage.css'
import { useLocation, useNavigate } from 'react-router-dom'

const CommentsPage = ({ user }) => {
    const location = useLocation()
    const navigate = useNavigate()

    const post = location.state?.post

    const [comments, setComments] = useState(post?.comments || [])
    const [commentText, setCommentText] = useState("")

    const handleComment = async (e) => {
        e.preventDefault()

        if (!commentText.trim()) return

        try {
            const response = await axios.post(
                `/posts/${post._id}/comment`,
                {
                    commentText
                }
            )

            setComments(response.data.data.comments)
            setCommentText("")

        } catch (error) {
            console.log(error)
        }
    }

    if (!post) {
        return (
            <button onClick={() => navigate('/')}>
                Back to Feed
            </button>
        )
    }

    return (
        <div className="comments-page">

            <div className="comments-page-header">
                <button onClick={() => navigate(-1)}>← Back</button>
                <h2>Comments</h2>
            </div>

            <div className="selected-post">

                <h3>{post.createdBy?.fullName}</h3>

                <p>{post.content}</p>

                <div className="selected-post-info">
                    ❤️ {post.likes.length}
                    <span>💬 {comments.length}</span>
                </div>

            </div>

            <div className="comments-list">

                <h3>All Comments</h3>

                {comments.length === 0 ? (
                    <p className="no-comments">
                        No comments yet. Be the first to comment!
                    </p>
                ) : (
                    comments.map((comment) => (
                        <div className="comment-item" key={comment._id}>

                            <h4 className='comment-username'>
                                {comment.commentedBy?.fullName || "User"}
                            </h4>

                            <p>{comment.commentText}</p>

                        </div>
                    ))
                )}

            </div>

            <form className="comment-form" onSubmit={handleComment}>

                <input
                    type="text"
                    placeholder="Write a comment..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                />

                <button type="submit" disabled={!commentText.trim()}>
                    Send
                </button>

            </form>

        </div>
    )
}

export default CommentsPage
