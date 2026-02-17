import React from 'react';
import { Link } from 'react-router-dom';

function Landing() {
  return (
    <div id="bg">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <Link className="navbar-brand" to="/">User</Link>
      </nav>

      <div className="container text-center mt-5">
        <h1 className="display-4">Welcome to Recipe Sharing Site!</h1>
        <p className="lead">A simple place to manage your recipes, connect, and share.</p>
        <div className="mt-4">
          <Link to="/login" className="btn btn-dark btn-lg mr-2">Login</Link>
          <Link to="/signup" className="btn btn-warning btn-lg">Signup</Link>
        </div>
      </div>
    </div>
  );
}

export default Landing;
