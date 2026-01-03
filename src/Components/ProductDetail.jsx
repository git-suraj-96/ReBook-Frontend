import Header from "./Header";
import "../Styles/ProductDetail.css";
import RecentlyCard from "./RecentlyComponent";
import Footer from "./Footer";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "../Context/CartContext";
import { useParams } from "react-router-dom";
import { LoaderContext } from '../Context/LoaderContext';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import Loader from './Loader';
import {ToastContainer, toast} from 'react-toastify';

const ProductDetail = () => {
  const api = import.meta.env.VITE_REACT_SERVER;
  const navigate = useNavigate();
  const { setCartValue } = useContext(CartContext);
  const { cartValue } = useContext(CartContext);
  const { setLoaderStyle, style } = useContext(LoaderContext);
  const [product, setproduct] = useState(null);
  const { productId } = useParams();
  const [mainImage, setMainImage] = useState("");
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [recentlyViewProducts, setRecentlyViewProducts] = useState([]);

  const handleImageChanger = (url) => {
    setMainImage(url);
  }

  const handelOnRender = async (productId) => {
    try {
      const token = localStorage.getItem('token');
      setLoaderStyle("block");
      const response = await axios.post(`${api}/home/product/ID`, { productId, token });
      if (response.data.success) {
        setproduct(response.data.data);
        setRelatedProducts(response.data.relatedProducts);
        setMainImage(response.data.data.URL[0].url);
        setRecentlyViewProducts(response.data.recentlyViewProducts);
        window.scrollTo(0, 0)
      } else {
        console.log(response.data.message);
        navigate('/error', { replace: true });
      }
      // console.log(response.data.data);
      setLoaderStyle("none");
    } catch (err) {
      console.error(err);
      console.log("This error is coming from productDetal.jsx file");
      navigate('/error', { replace: true });
    }
  };

  const handleOnAddToCart = async (itemId) => {
    try{
      setLoaderStyle("block");
      document.body.style.overflow = 'hidden';
      const token = localStorage.getItem('token');
      const response = await axios.post(`${api}/home/product/addtocart/ID`, {itemId, token});
      if(response.data.success){
        toast.success(response.data.message);
        setCartValue(cartValue+1);
      }else{
        console.log(response.data.message);
      }
      setLoaderStyle('none');      
    }catch(err){
      console.log(err);
    }
  };

  useEffect(() => {
    handelOnRender(productId);
  }, []);

  useEffect(()=>{
    document.body.style = style === "block" ? "hidden" : "auto"
  }, [style])

  return (
    <>
      <Header />
      <ToastContainer/>
      {product !== null ?
        <main className="p-d-main">
          <div className="p-d-left p-d-box">
            <div className="p-d-left-image ">
              <img src={mainImage} alt="Image" />
            </div>
            <div className="p-d-left-alternative ">
              <img onClick={() => handleImageChanger(product.URL[0].url)} src={product.URL[0].url} alt="" />
              <img onClick={() => handleImageChanger(product.URL[1].url)} src={product.URL[1].url} alt="" />
              <img onClick={() => handleImageChanger(product.URL[2].url)} src={product.URL[2].url} alt="" />
              <img onClick={() => handleImageChanger(product.URL[3].url)} src={product.URL[3].url} alt="" />
              <img onClick={() => handleImageChanger(product.URL[4].url)} src={product.URL[4].url} alt="" />
            </div>
          </div>
          <div className="p-d-right p-d-box">
            <div className="p-d-right-first-div">
              <p>{product.book_title}</p>
              <span>by</span>
              <p>{product.author_name}</p>
            </div>
            <div>
              <h2>{product.book_description}</h2>
            </div>
            <div className="p-d-right-edition-div">
              <p>Edition: {product.edition_year}</p>
            </div>
            <div className="p-d-right-condition">
              <p>● {product.book_condtion}</p>
              <p>● {product.book_page_count}</p>
            </div>
            <div className="p-d-right-price">
              <h3>₹ {product.selling_price}</h3>
              <p className="p-d-selling-price">₹ {product.original_price}</p>
              <p className="p-d-offer">Save {product.discount}%</p>
            </div>
            <div className="p-d-right-button">
              <button onClick={() => handleOnAddToCart(product._id)}>Add to Cart</button>
            </div>
          </div>
        </main> : ""}

      {relatedProducts.length > 0?<h1 className="p-d-recently-heading">Related Products</h1>: "" }      
      <div className="p-d-related-products">
        {
            relatedProducts.map((item, index)=>(
              <Link key={index} onClick={()=> {handelOnRender(item._id)}} style={{textDecoration: "none", color: "black"}} to={`/home/product/${item._id}`}>
              <RecentlyCard
                key= {index}
                imgSrc={item.URL[0].url}
                name={item.book_title}
                level={item.book_category}
                price={item.selling_price}
                original_price={item.original_price}
              />
              </Link>
            ))
          }
        
      </div>
        
      {recentlyViewProducts !== null? <h1 className="p-d-recently-heading">Recently View Products</h1>: ""};
      <div className="p-d-related-products">
        {
          recentlyViewProducts.map((item, index)=>(
            <Link style={{color: "black", textDecoration: "none"}} key={index} onClick={()=>{handelOnRender(item._id)}}>
              <RecentlyCard
              imgSrc={item.URL[0].url}
              name={item.book_title}
              level={item.book_category}
              price={item.selling_price}
              original_price={item.original_price}
            />
            </Link>
          ))
        }
      </div>

      <Footer />
      <Loader/>
    </>
  );
};

export default ProductDetail;
