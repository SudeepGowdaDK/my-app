import React from 'react'
import { Link } from 'react-router-dom'

export default function Resume() {
  return (
    <div>
    
        <nav className="nav">
            
                <Link className="navitem" to="/aboutme">AboutMe</Link>
                <Link className="navitem" to="/skills">Skills</Link>
                <Link className="navitem" to="/projects">Projects</Link>
            
        </nav>
        </div>
      
    
  )
}
