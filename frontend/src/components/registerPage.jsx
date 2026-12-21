import React, { useState } from "react";
import './registerPage.css'
import axios from 'axios'
import { Link } from 'react-router-dom'

const RegisterPage = ({ setUser }) => {

    const [fullName, setFullName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)

    const handleGuestLogin = () => {
        setUser({
            _id: "guest-user",
            fullName: "Guest"
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post(
                "/users/register",
                {
                    fullName,
                    email,
                    password
                }
            )
            setUser(response.data.data.registeredUser)
            setFullName("");
            setEmail("");
            setPassword("");
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div>
            <form className="register-details" onSubmit={handleSubmit}>
                <h3>Register Now!</h3>
                <input type="name" placeholder="Enter your name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <div className="password-field">
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <span onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? "👁️⃠" : "👁️"}
                    </span>
                </div>
                <button className="Registerbtn" type="submit">Register now</button>
                <h5>
                    Already registered? <Link to="/login">Login Now</Link>
                </h5>
                <h4>
                    Sign In as
                    <Link to="/" onClick={handleGuestLogin}> Guest </Link>
                </h4>

            </form>
        </div>
    )

}

export default RegisterPage