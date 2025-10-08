import React from 'react'
import './Header.css'

 function Header() {
  return (
    <div className="homepage">
      <header className="navbar">
        <div className="logo">
          <span role="img" aria-label="logo">📘</span>
          <h1>ReactCoders</h1>
        </div>

    
        <nav className="nav-links">
          <a href="#">
            Courses 
          </a>
          <a href="#">
            Learning Path <i className="fa-solid fa-graduation-cap"></i>

          </a>
          <a href="#">Achievements</a>
          <a href="#">
            Community <i class="fa-solid fa-user-group"></i>
            </a>
            <a href="#"><i className="fa-regular fa-bell"></i></a>
            <a href="#"><i class="fa-solid fa-circle-user">John Doe</i></a>
        </nav>
      </header>
      <section className="hero">
        <h1>
          Welcome to <span className="highlight">ReactCoders</span>
        </h1>
        <p className="subtitle">
          Master React development with interactive courses and hands-on projects
        </p>
      </section>
      <div className="container">
        <h2 className="journey-title">Start Your Learning Journey</h2>
        <p className="journey-subtitle">
          Choose from our comprehensive collection of React courses designed for all skill levels
        </p>

        <div className="buttons">
          <button className="btn primary">Browse Courses</button>
          <button className="btn secondary">Free Trial</button>
        </div>
      </div>
    </div>
  );
}
export default Header

  