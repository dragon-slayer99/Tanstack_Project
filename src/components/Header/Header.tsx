import { useEffect, useState } from 'react';
import { ArrowDownUpIcon, BrainCircuit, Route  } from "lucide-react"

import './Header.css'
import { Link } from '@tanstack/react-router';

function Header() {
  const [toggle, setToggle] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if(!isMounted) {
    return <h1 style={{textAlign: 'center', fontSize: '1.3rem'}}>Loading.....</h1> // this is for handling the hydration problem I have encountered during development
  }


  return (
    <header>
      <nav className="navbar">
        <div className="nav-container">
          <a href="#" className="navbar-logo">
            
          </a>
          <button type='button' className= {toggle ? "navbar-toggle active" : "navbar-toggle"} onClick={() => setToggle(!toggle)}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
          <ul className={toggle ? "navbar-menu active" : "navbar-menu"}>
            {/* <li>
              <Link to="/Fundamentals"><Network/>Fundamentals</Link>
            </li> */}
            <li>
              <Link to="/Sorting"><ArrowDownUpIcon/>Sorting</Link>
            </li>
            <li>
              <Link to='/Algorithms'><Route/>Algorithms</Link>
            </li>
            <li>
              <Link to='/Advance'><BrainCircuit/>Advance</Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}
export default Header
