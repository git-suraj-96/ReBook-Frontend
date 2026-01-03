import RecentlyCard from './RecentlyComponent';
import Header from './Header';
import Footer from './Footer';
import '../Styles/Collection.css';
import { Link } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useEffect, useState } from 'react';
import Loader from './Loader';
import { useContext } from 'react';
import { LoaderContext } from '../Context/LoaderContext';


const Collection = () => {
    const { category } = useParams();
    let firstChar = category[0].toUpperCase();
    let collectionName = firstChar + category.slice(1, category.length - 4) + "Books";
    const api = import.meta.env.VITE_REACT_SERVER;
    const token = localStorage.getItem('token');
    const {setLoaderStyle, style} = useContext(LoaderContext);
    const [recentlyProduct, setRecentlyProduct] = useState([]);
    const [collectionProduct, setCollectionProducts] = useState([]);


    const handleOnRender = async() =>{
        try{
            setLoaderStyle("block")
            const response = await axios.post(`${api}/home/collection/${category}`, {token});
    
            if(response.data.success){
                setRecentlyProduct(response.data.recentlyView);
                setCollectionProducts(response.data.allProducts);
            }
            // console.log(response.data);
            setLoaderStyle("none");

        }catch(err){
            console.error(err.message);
        }
    };

    useEffect(()=>{
        handleOnRender();
    }, []);

    useEffect(()=>{
        document.body.style.overflow = style === "block" ? 'hidden' : "auto";
    }, [style])

    return (
        <>  <Header />
            <h1 className='collection-heading'>{collectionName}</h1>
            <main className="collection-main">
            {
                collectionProduct.length>0?
                    collectionProduct.map((item, index)=>(
                        <Link key={index} to={'/home/product/sadsa'}><RecentlyCard imgSrc={item.URL[0].url} name={item.book_description} level={item.book_category} price={item.selling_price} original_price={item.original_price} /></Link>
                    ))
                : <h1 style={{color: "red", textAlign: 'center', paddingTop: '20px'}}>No Books avialble now for {collectionName}</h1>
            }
                
                
            </main>

            {recentlyProduct.length > 0 ? <h1 className='collection-heading second'>Recently View Products</h1>: ""}
            <div className='collection-container'>
                {
                    recentlyProduct.map((item, index)=>(
                        <Link key={index} to={`/home/product/${item._id}`}><RecentlyCard imgSrc={item.URL[0].url} name={item.book_description} level={item.book_category} price={item.selling_price} original_price={item.original_price} /></Link>
                    ))
                }
                
            </div>
            <Footer />
            <Loader />
        </>
    );
}

export default Collection;