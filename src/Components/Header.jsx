import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
  <nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <Link class="navbar-brand" to="/">NovaCart</Link>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">Shop</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">About</a>
        </li>
       

      </ul>
      <form class="d-flex" role="search">
        <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-success me-2" type="submit">Search</button>
      </form>
      
        <li class="nav-item list-unstyled" >
          <Link className="
           btn btn-outline-primary me-2" >Login</Link>
        </li>
        <li class="nav-item list-unstyled">
          <Link className="btn btn-outline-dark me-2">Register</Link>
        </li>
        <li class="nav-item list-unstyled">
          <Link className="btn btn-dark me-2">Cart</Link>
        </li>
      
    </div>
  </div>
</nav>
    

  )
}

export default Header