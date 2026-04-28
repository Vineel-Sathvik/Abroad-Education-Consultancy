
import {Link} from 'react-router-dom'
import { FaCartShopping } from 'react-icons/fa6'
import { MdOutlineFavoriteBorder } from 'react-icons/md'
import { CgProfile } from 'react-icons/cg'

import './Header.css'

const Header = () => {
  return (
    <header>
      <nav>
        <div className="logo-container">
        <img src="https://liveducationconsultancy.com/assets/images/logo.webp" alt="App Logo" /> 
        </div>
        <div>
        <ul className="nav-links">
          <li>
            <Link className = "nav-link" to = "/">Home</Link>
          </li>
          <li>
            <Link className = "nav-link" to = "/about">About</Link>
          </li>
          <li>
            <Link className = "nav-link" to = "/Schedule">Schedule</Link>
          </li>
          <li>
            <Link className = "nav-link" to = "/Membership">Membership</Link>
          </li>
          <li>
            <Link className = "nav-link" to = "/Pricing">Pricing</Link>
          </li>
        </ul>
        </div>
        <div className="login-signup">
          <Link to = "/course"><button className="login">Courses</button></Link>
          <Link to = "/offers"><button className="signup">Offers</button></Link>
        </div>

        </nav>
        </header>
  )
}

export default Header