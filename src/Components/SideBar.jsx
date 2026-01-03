import '../Styles/SideBar.css';
import { useContext, useState } from 'react';
import { SidebarContext } from '../Context/SidebarContext';
import CloseBtn from '../assets/close.png';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import Logo from '../assets/logo.png';

const SideBar = () => {
    const { left } = useContext(SidebarContext);
    const { setLeft } = useContext(SidebarContext);
    const [value, setValue] = useState("");
    const navigate = useNavigate();
    
    const handelSideBar = () =>{
        setLeft(100);
        document.body.style.overflow = "auto";
    };

    const handeleLogout = () => {
        window.localStorage.setItem("token", "");
    };

    

    return (
        <>
            <main style={{ left: `-${left}%` }} className='sidebar-main'>
                <div className='sidebar-close-btn'>
                    <img style={{width: "3rem", height:"auto"}} src={Logo} alt='Logo' />
                    <img onClick={handelSideBar} src={CloseBtn} alt="Close-Btn" />
                </div>
                <div className='sidebar-links'>
                    <Link onClick={handelSideBar} to={'/'}>HOME</Link>
                    <Link onClick={handelSideBar} to={'/home/cart'}>CART</Link>
                    <Link onClick={handelSideBar} to={'/home/sellBook'}>SELL BOOK</Link>
                    <Link onClick={handelSideBar} to={'#'}>ABOUT US</Link>
                    <Link onClick={handelSideBar} to={'#'}>COTACT US</Link>
                    <Link onClick={handelSideBar} to={'#'}>HELP CENTER</Link>
                    <Link onClick={handelSideBar} to={'#'}>TERMS & CONDITIONS</Link>
                    <Link onClick={handelSideBar} to={'#'}>PRIVACY POLICY</Link>
                    <Link style={{marginTop: '10px', color: "red"}} onClick={()=> {handelSideBar(); handeleLogout()}} to={'/login'}>LOGOUT</Link>
                </div>
            </main>
        </>
    );
}

export default SideBar;