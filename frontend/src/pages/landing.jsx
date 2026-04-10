
import React from 'react';
import "../App.css"

export default function LandingPage() {
  return (
    <div className='landingPageContainer'>
        <div className='row'>
            <div className='nav'>
            <div className='navHeader'>
               <h2>Apna Video Call</h2> 
            </div>
            <div className='navlist'>
                <p>Join as Guest</p>
                <p>Register</p>
                <button>Login</button>
            </div>
            </div>
            <div className='container'>
            <div className='col-6 '>
                <h2>Connect with your Loved Ones</h2>
                <p>Cover a distance by apna video call</p>
                <button>Get started</button>

            </div>
            <div className='col-6'>
                <img src='/mobile.png' />
            </div>
            </div>
        </div>
        
        
    </div>
  )
}
