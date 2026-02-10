import React from 'react'
import './App.css'

export default function App() {
  const IMGURL = import.meta.env.BASE_URL;
  const [isLoginView, setIsLoginView] = React.useState(true);
  const [tooglePassword, setTooglePassword] = React.useState('password');

  function switchView() {
    setIsLoginView(!isLoginView);
  }

  function tooglePwd() {
    setTooglePassword(tooglePassword === 'password' ? 'text' : 'password');
  }
  return (
    <div className="app">
      {isLoginView ? (
        <div className="login-container">
          <h2>Sign in with Email</h2>
          <div className='input-group'>
            <img className='left-icon' src={IMGURL + "mail.jpg"} alt="email icon" />
            <input type="text" placeholder="Enter an Email" />
            </div>
            <div className='input-group'>
             <img className='left-icon' src={IMGURL + "lock.jpg"} alt="password icon" />
            <input type={tooglePassword} placeholder="Enter a Password" />
             <img className='left-icon' src={IMGURL + "eye.jpg"} alt="password icon" onClick={()=>tooglePwd()} />
            </div>
          <p>
            Don't you have an account?{' '}
            <label onClick={switchView} style={{ cursor: 'pointer' }}>
              Sign up
            </label>
          </p>
          <button> Sign-in </button>
        </div>
      ) : (
        <div className="login-container">
          
          <h2>Register for a new account</h2>
          <div className='input-group'>
            <img className='left-icon' src={IMGURL + "profile.jpg"} alt="email icon" />
            <input type="text" placeholder="Enter your full name" />
</div>
            <div className='input-group'>
            <img className='left-icon' src={IMGURL + "profile.jpg"} alt="email icon" />
            <input type="text" placeholder="Enter your last name" />
            </div>
            <div className='input-group'>
            <img className='left-icon' src={IMGURL + "profile.jpg"} alt="email icon" />
            <input type="text" placeholder="Enter your email" />
            </div>
            <p>
            If you already have an account,{' '}
            <label onClick={switchView} style={{ cursor: 'pointer' }}>
              Sign in
            </label>
            </p>
            <button>Sign up</button>
        </div>
      )}
    </div>
  );
}