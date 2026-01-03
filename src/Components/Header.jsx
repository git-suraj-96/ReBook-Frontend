import '../Styles/Header.css';
import logo from '../assets/logo.png';
import home from '../assets/home.png';
import cart from '../assets/cart.png';
import {Link} from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../Context/CartContext';
import MenuIcon from '../assets/burger-bar.png';
import { SidebarContext } from '../Context/SidebarContext';

const Header = () =>{
    const {cartValue} = useContext(CartContext);
    const {setLeft} = useContext(SidebarContext);


    return(
        <header>
            <nav className="header-nav">
                <div className='header-logo'>
                    <img onClick={()=>{setLeft(0); document.body.style.overflow="hidden"}} className='header-menu-bar' src={MenuIcon} alt='MenuBar' />
                    <img className='header-image header-box' src={logo} alt="Logo" />
                </div>
                <div className='header-links header-box'>
                    <ul className='list-relative'>
                        <li><Link to={'/'}><img src={home} alt="Home" /></Link></li>
                        <li className='list-relative'>
                        <Link to={'/home/cart'} >                        
                                <img src={cart} alt='Cart' />
                                <p className='cart-number'>{cartValue}</p>
                                </Link>
                                </li>
                        <li><Link style={{textDecoration:'none', color:'rgb(79, 79, 79)'}} to={'/home/collection/allbook'} >Buy Book</Link></li>
                        <li><Link style={{textDecoration:'none', color:'rgb(79, 79, 79)'}} to={'/home/sellBook'} >Sell Book</Link></li>                        
                    </ul>
                </div>
            </nav>
        </header>
    );
}

export default Header;