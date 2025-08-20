import React from 'react'
import './Nabar.css'
const Navbar = () => {
  return (
    
    <>
        <nav className="navbar navbar-expand-md bg-body-tertiary">
            <div className="container-fluid">
                <a className="navbar-brand lms-logo" href="/"><img src="/lms-logo.png" alt="" /></a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                    <div className='me-auto'></div>
                    <div className="navbar-nav">
                        <a className="nav-link active" aria-current="page" href="/">Home</a>
                        <a className="nav-link active" href="/course">Courses</a>
                        <a className="nav-link active" href="/singup">Singup</a>
                        <a className="nav-link active" href="/login">Login</a>
                    </div>
                </div>
            </div>
        </nav>
    </>
  )
}

export default Navbar