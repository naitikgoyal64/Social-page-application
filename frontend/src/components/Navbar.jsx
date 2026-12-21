
//             <span>{user?.fullName}</span>
//             <button onClick={handleLogout}>Log out</button>

//         </nav>
//     )
// }

// export default Navbar



import React, { useState } from 'react'
import './Navbar.css'
import axios from 'axios'

const Navbar = ({ user, setUser }) => {
    const [showMenu, setShowMenu] = useState(false)

    const handleLogout = async () => {
        if (user?._id === "guest-user") {
            setUser(null)
            return
        }
        try {
            await axios.post("/users/logout")
            setUser(null)
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <nav className="navbar">
            <h2>SocialPage</h2>

            <div className="profile-section">
                <span>{user?.fullName}</span>

                <button
                    className="profile-icon"
                    onClick={() => setShowMenu(!showMenu)}
                >
                    {user?.fullName?.charAt(0).toUpperCase()}
                </button>

                {showMenu && (
                    <div className="profile-menu">
                        <button onClick={handleLogout}>
                            Log out
                        </button>
                    </div>
                )}
            </div>
        </nav>
    )
}

export default Navbar
