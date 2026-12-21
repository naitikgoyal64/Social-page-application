import React from 'react'
import './postFilters.css'

const PostFilters = ({ activeFilter, setActiveFilter }) => {

    const filters = ["All Posts", "For You", "Most Liked", "Most Commented"]

    return (
        <div className="post-filters">
            {filters.map((filter) => (
                <button
                    key={filter}
                    className={activeFilter === filter ? "active" : ""}
                    onClick={() => setActiveFilter(filter)}
                >
                    {filter}
                </button>
            ))}
        </div>
    )
}

export default PostFilters