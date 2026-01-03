import { useContext, useEffect, useState } from 'react';
import '../Styles/Recently.css';
import RecentlyCard from './RecentlyComponent';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {LoaderContext} from '../Context/LoaderContext';

const Recently = () => {
    const [products, setproducts] = useState([]);
    const {setLoaderStyle} = useContext(LoaderContext);

    const handleOnRender = async () => {
        const api = import.meta.env.VITE_REACT_SERVER;
        if (!api) return alert("Something went Wrong");
        try {
            setLoaderStyle("block");
            const recentlyResponse = await axios.get(`${api}/home/recently`);
            if (recentlyResponse.data.success) {
                setproducts(recentlyResponse.data.data);
            } else {
                console.log(recentlyResponse.data.message);
            }
            setLoaderStyle("none");

        } catch (err) {
            console.log(err);
            console.log("This error is coming from recently.jsx");
        }
    };

    useEffect(() => {
        handleOnRender();
    }, []);



    return (
        <main className='recently-main'>
            <p className='recently-first-p'>FRESH ARRIVALS</p>
            <h2 className='recently-first-heading'>Recently Listed Books</h2>
            <div className='recently-item'>
                {
                    products.map((item, index) => (
                        <Link key={index} to={`/home/product/${item._id}`} ><RecentlyCard imgSrc={item.URL[0].url} level={item.book_title} price={item.selling_price} original_price={item.original_price} /></Link>
                    ))
                }
            </div>
            <div className='recently-view-all'><button>View All</button></div>
        </main>
    );
};

export default Recently;