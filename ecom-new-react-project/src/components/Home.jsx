import React from 'react'
import PrimaryNav from './PrimaryNav'
import { Link } from 'react-router-dom'
// import Cookies from "js-cookie";
// import { Navigate } from 'react-router-dom';

const Home = () => {

  // const JwtToken = Cookies.get("jwt_token");
  // if (JwtToken === undefined) {
  //   return <Navigate to="/login" />
  // }

  return (
    <>
      <PrimaryNav />
      <div className="home-container">
        <div className="home-content shadow order-md-1 order-sm-1 order-1">
          <h1 className="home-heading">Clothes That Get YOU Noticed</h1>
          <p className="home-description">
            Fashion is part of the daily air and it does not quite help that it
            changes all the time. Clothes have always been a marker of the era
            and we are in a revolution. Your fashion makes you been seen and
            heard that way you are. So, celebrate the seasons new and exciting
            fashion in your own way.
          </p>
          <Link to="/products">
            <button type="button" className="btn btn-primary">
              Shop Now
            </button>
          </Link>
        </div>
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-home-img.png"
          alt="dresses to be noticed"
          className="home-desktop-img shadow order-md-0 order-sm-0 order-0"
        />
      </div>
    </>
  )
}

export default Home
