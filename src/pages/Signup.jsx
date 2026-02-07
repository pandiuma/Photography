import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/auth.css'

export default function Signup() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [success, setSuccess] = useState(false)

    const navigate = useNavigate()

    const handleSignup = (e) => {
        e.preventDefault()

        if (!name || !email || !password) {
            alert('Please fill all fields')
            return
        }

        setSuccess(true)

        setTimeout(() => {
            navigate('/login')
        }, 1500)
    }

    return (
        <form className="auth" onSubmit={handleSignup}>
            <h2>Create Account</h2>

            {success && <div className="success">Signup Successful 🎉</div>}

            <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit">Signup</button>
        </form>
    )
}