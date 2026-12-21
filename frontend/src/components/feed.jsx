import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './feed.css'
import PostFilters from './postFilters'
import PostCard from './postCard'

const Feed = ({ refreshFeed, user }) => {
    const [posts, setPosts] = useState([])
    const [activeFilter, setActiveFilter] = useState("All Posts")

    const fetchPosts = async () => {
        try {
            const response = await axios.get("/posts/allPosts")
            setPosts(response.data.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchPosts()
    }, [refreshFeed])

    const sortedPosts = [...posts]

    if (activeFilter === "Most Liked") {
        sortedPosts.sort((a, b) => b.likes.length - a.likes.length)
    }

    if (activeFilter === "Most Commented") {
        sortedPosts.sort((a, b) => b.comments.length - a.comments.length)
    }

    return (
        <div className="feed">

            <div className="feed-heading">
                <div>
                    <h2>Explore Posts</h2>
                    <p>See what's happening in your community</p>
                </div>
                <span className="post-count">{posts.length} Posts</span>
            </div>

            <PostFilters
                activeFilter={activeFilter}
                setActiveFilter={setActiveFilter}
            />

            <h3 className="feed-section-title">{activeFilter}</h3>

            <div className="posts-container">
                {sortedPosts.length === 0 ? (
                    <div className="empty-feed">
                        <span>✦</span>
                        <h3>No posts yet</h3>
                        <p>Be the first one to share something!</p>
                    </div>
                ) : (
                    sortedPosts.map((post) => (
                        <PostCard
                            key={post._id}
                            post={post}
                            user={user}
                        />
                    ))
                )}
            </div>

        </div>
    )
}

export default Feed

