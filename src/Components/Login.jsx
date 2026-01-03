import { useRef } from 'react';
import '../Styles/Signup.css'
import { Link } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const email = useRef(null);
    const password = useRef(null);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const userEmail = email.current.value;
            const userPassword = password.current.value;
            if (!(userEmail && userPassword)) {
                return toast.error("All fields are required.");
            }
            const api = await import.meta.env.VITE_REACT_SERVER;
            const response = await axios.post(`${api}/user/login`, { userEmail, userPassword });
            if (response.data.success) {
                window.localStorage.setItem('token', response.data.token);
                window.localStorage.setItem('role', response.data.userRole);
                if(response.data.userRole === "admin"){
                    navigate('/admin');
                }else{
                    navigate('/');
                }
            } else {
                toast.error(response.data.message);
            }

        } catch (err) {
            console.log9(err);
        }

    }
    return (
        <>
            <ToastContainer />
            <div className="form-container">
                <form className="signup-form">
                    <h1>Welcome to Re-Book</h1>
                    <h3>Login-Now</h3>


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
                            onClick={(e) => { handleLogin(e) }}
                        >
                            Login
                        </button>
                    </div>
                    <br />
                    <hr />
                    <p className="render-l-s">Do not have account? <Link to={'/signup'}><span>Signup now</span></Link> </p>
                </form>
            </div>
        </>
    );
};

export default Login;