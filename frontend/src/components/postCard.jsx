import React, { useState } from 'react'
import axios from 'axios'
import './postCard.css'
import { useNavigate } from 'react-router-dom'

const PostCard = ({ post, user }) => {

    const navigate = useNavigate()
    const [likes, setLikes] = useState(post.likes)
    const isLiked = likes.some(
        (like) => like._id === user?._id
    )
    const [comments, setComments] = useState(post.comments)

    const handleLike = async () => {
        try {
            const response = await axios.post(
                `/posts/${post._id}/like`
            )

            setLikes(response.data.data.likes)

        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className="post-card">

            <div className="post-header">
                <div className="post-avatar">
                    {post.createdBy?.fullName?.charAt(0).toUpperCase()}
                </div>

                <div className="post-user-info">
                    <h3>{post.createdBy?.fullName}</h3>
                    <span>{new Date(post.createdAt).toLocaleDateString('en-GB')}</span>
                </div>
            </div>

            <p className="post-content">{post.content}</p>

            <div className="post-info">
                <div className="post-actions">
                    <div className="like">
                        <button onClick={handleLike} className="like-btn">
                            <span className={isLiked ? "liked" : "not-liked"}>
                                {isLiked ? "♥" : "♡"}
                            </span>
                            {likes.length}
                        </button>

                        <button onClick={() => navigate(
                            `/posts/${post._id}/likes`,
                            { state: { post } }
                        )}>
                            Likes
                        </button>
                    </div>

                    <div className="comment">
                        <button onClick={() => navigate(
                            `/posts/${post._id}/comments`,
                            { state: { post } }
                        )}>
                            💬 {comments.length} Comments
                        </button>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default PostCard