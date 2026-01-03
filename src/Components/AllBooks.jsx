import RecentlyCard from './RecentlyComponent';
import '../Styles/AllBooks.css';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useContext } from 'react';
import { LoaderContext } from '../Context/LoaderContext';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const AllBooks = () => {
    const navigate = useNavigate();

    const [allProducts, setAllProducts] = useState([]);
    const { setLoaderStyle } = useContext(LoaderContext);

    const handleOnRender = async () => {
        try {
            const api = import.meta.env.VITE_REACT_SERVER;
            setLoaderStyle("block");
            document.body.style.overflow = "hidden";
            const allProductsResposne = await axios.get(`${api}/home/allproducts`);
            if (allProductsResposne.data.success) {
                setAllProducts(allProductsResposne.data.data);
            } else {
                console.log(allProductsResposne.data.message);
                navigate('/Error', {replace: true});
            }
            setLoaderStyle("none");
            document.body.style.overflow = "auto";
        } catch (err) {
            console.log(err.message);
            if(err.message){
                navigate('/Error', {replace: true});

            }
            console.log("This error is coming from AllBook.jsx file");
        }
    };

    useEffect(() => {
        handleOnRender();
    }, []);


    return (
        <>
            <h1 className='allbooks-heading'>Explore all Books</h1>
            <main className='allbooks-main'>
                {
                    allProducts.map((item, index) => (
                        <Link style={{textDecoration: "none", color: "black"}} key={index} to={`/home/product/${item._id}`}>
                            <RecentlyCard  imgSrc={item.URL[0].url} name={item.book_title} level={item.book_category} price={item.selling_price} original_price={item.original_price} />
                        </Link>

                    ))
                }
            </main>
        </>
    );
}

export default AllBooks;