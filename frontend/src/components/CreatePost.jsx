import React, { useState } from 'react'
import './CreatePost.css'
import axios from 'axios'

const CreatePost = ({ onPostCreated }) => {
    const [content, setContent] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            await axios.post(
                "/posts/createPost",
                {
                    content
                }
            )
            
        } catch (error) {
            console.log(error)
        }
        setContent("")
        onPostCreated()
    }

    return (
        <div className="create-post">
            <h2>Create Post</h2>

            <form onSubmit={handleSubmit}>
                <textarea
                    placeholder="What's on your mind?"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />

                <button type="submit" disabled={!content.trim()}>
                    Post
                </button>
            </form>
        </div>
    )
}

export default CreatePost