import React, { useState } from "react";
import './loginPage.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const LoginPage = ({ setUser }) => {

    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post(
                "/users/login",
                {
                    email,
                    password
                }
            )
            setUser(response.data.data.loggedInUser)
            setEmail("");
            setPassword("");
            navigate("/")
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div>
            <form className="login-details" onSubmit={handleSubmit}>
                <h3>Login Now!</h3>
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
                <button className="loginbtn" type="submit">Login now</button>
            </form>
        </div>
    )

}

export default LoginPage