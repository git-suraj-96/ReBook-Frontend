import { useRef } from "react";
import "../Styles/Signup.css";
import { ToastContainer, toast } from "react-toastify";
import axios from 'axios';
import {useNavigate} from 'react-router-dom';
import { Link } from "react-router-dom";

const Signup = () => {
  const name = useRef(null);
  const mobileNumber = useRef(null);
  const email = useRef(null);
  const password = useRef(null);
  const navigate = useNavigate();

  const handleSignupBtn = async (e) => {
    e.preventDefault();
    let userFullName = name.current.value;
    let userMobileNumber = mobileNumber.current.value;
    let userEmail = email.current.value;
    let userPassword = password.current.value;

    if (!(userFullName && userMobileNumber && userEmail && userPassword)) {
      toast.error("All fields are required.");
      return;
    };
    const api = import.meta.env.VITE_REACT_SERVER;
    const response = await axios.post(`${api}/user/signup`, {userFullName, userMobileNumber, userEmail, userPassword});
    if(response.data.success){
        toast.success(response.data.message);
        localStorage.setItem('token', response.data.token);
        if(response.data.userRole === "admin"){
          navigate('/admin');
        }else{
          navigate('/');
        }
    }else{
        toast.error(response.data.message);
    };
  };

  return (
    <>
      <ToastContainer />
      <div className="form-container">
        <form className="signup-form">
          <h1>Welcome to Re-Book</h1>
          <h3>Signup-Now</h3>
          <div>
            <label>Name</label>
            <br />
            <input ref={name} type="text" placeholder="Enter your name" />
          </div>
          <div>
            <label>Mobile No</label>
            <br />
            <input
              ref={mobileNumber}
              type="text"
              placeholder="Enter Mobile Number"
            />
          </div>
          <div>
            <label>Email</label>
            <br />
            <input ref={email} type="Email" placeholder="Enter Your Email" />
          </div>
          <div>
            <label>Password</label>
            <br />
            <input
              ref={password}
              type="password"
              placeholder="Enter your Password"
            />
          </div>
          <div className="signup-btn">
            <button
              onClick={(e) => {
                handleSignupBtn(e);
              }}
            >
              Signup
            </button>
          </div>
          <br />
          <hr />
          <p className="render-l-s">Already have account? <Link to={'/'}><span>Login</span></Link></p>
        </form>
      </div>
    </>
  );
};

export default Signup;
