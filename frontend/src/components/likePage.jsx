import { useLocation, useNavigate } from 'react-router-dom'
import './likePage.css'

const LikePage = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const post = location.state?.post

    return (
        <div className="like-page">
            <div className="like-page-header">
                <button onClick={() => navigate(-1)}>←</button>
                <h2>Likes</h2>
            </div>

            <div className="like-user-list">
                {post?.likes.map((like) => (
                    <div className="like-user" key={like._id}>
                        <div className="like-user-avatar">
                            {like.fullName?.charAt(0).toUpperCase()}
                        </div>
                        <p>{like.fullName}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default LikePage