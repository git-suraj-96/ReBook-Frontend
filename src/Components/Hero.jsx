import { useRef } from 'react';
import '../Styles/Hero.css'
import BookImageWithStudent from '../assets/BookWithStudentimage.avif';
import {Link} from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const Hero = () =>{
    const searchBox = useRef(null);
    const navigate = useNavigate();

    const handleBrowseBtn = () =>{
        searchBox.current.focus();
    };

    const handleOnSearch = ()=>{
        let query = searchBox.current.value;
        if(!query) return;
        navigate(`/home/collection/${query}book`);
    }

    return (
        <section className='hero-section'>
            <div className='hero-left' >
               <p className='hero-left-first-p'>`INDIA'S #1 STUDENT MARKETPLACE`</p>
               <h1 className='hero-left-first-heading'>Buy & Sell Old</h1>
               <h1 className='hero-left-second-heading'>Books Near You</h1>
               <p className='hero-left-second-p'>Give your book a second life. Save money on your next semester and help the other students across all over INDIA find affordable reads.</p>
               <div className='hero-left-btns'>
                    <Link to={'/home/sellBook'}><button className='hero-left-first-btn'>Sell Your Book</button></Link>
                    <button onClick={handleBrowseBtn} className='hero-left-second-btn'>🔍 Browse Books</button>
               </div>
               <div className='hero-left-quotes'>
                    <p><span> ✔</span> Verified Seller</p>
                    <p><span> ✔</span>Platfrom Fees only 15%</p>
               </div>
            </div>
            <div className='hero-right' >
                <img src={BookImageWithStudent} alt="" />
            </div>

            <div className='hero-search'>
                <p className='hero-search-p'>🔍 Find your next read</p>
                <div>
                    <input ref={searchBox} type="search" placeholder='Search by book title or author name' />
                    <button onClick={handleOnSearch}>Search</button>
                </div>
            </div>
        </section>
    );
}

export default Hero;