import { Link } from 'react-router-dom'

export default function Navbar() {
    return (
        <nav className="navbar">
            <h1>LensCraft</h1>
            <div>
                <Link to="/">Gallery</Link>
                <Link to="/login">Login</Link>
                <Link to="/signup">Signup</Link>
            </div>
        </nav>
    )
}