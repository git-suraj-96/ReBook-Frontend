import Header from './Header';
import '../Styles/Cart.css';
import CartComponent from './Cart-Component';
import SideBar from './SideBar';
import axios from 'axios';
import { useEffect, useState } from 'react';
import Loader from './Loader';
import { useContext } from 'react';
import { LoaderContext } from '../Context/LoaderContext';
import { ToastContainer, toast } from 'react-toastify';
import { CartContext } from '../Context/CartContext';
import { Link } from 'react-router-dom';
import Footer from './Footer';

const Cart = () => {
    const api = import.meta.env.VITE_REACT_SERVER;
    const token = localStorage.getItem('token');
    const [product, setProduct] = useState([]);
    const { setLoaderStyle, style } = useContext(LoaderContext);
    const [Subtotal, setSubtotal] = useState(0);
    const [total, setTotal] = useState(0);
    const [productLength, setProductLength] = useState(0);
    const {cartValue, setCartValue } = useContext(CartContext);
    

    const handleOnRender = async () => {
        try {
            setLoaderStyle('block');

            const response = await axios.post(`${api}/home/cart`, { token });
            if (response.data.success) {
                setProduct(response.data.message);
                setProductLength(response.data.message.length);
                setSubtotal(response.data.Subtotal);
                setTotal(response.data.total)
            } else {
                console.error(response.data.message);
            }
            setLoaderStyle('none');

        } catch (err) {
            console.error(err);
        }
    };

    const handelRemovebtn = async (id, e) => {
        try {
            setLoaderStyle("block");
            const response = await axios.post(`${api}/home/cart/remove`, { id, token });
            if (response.data.success) {
                let parent = e.target.closest('.cart-c-element');
                setProductLength(productLength - 1);
                setSubtotal(response.data.Subtotal);
                setTotal(response.data.total);
                parent.style.display = "none";
                setCartValue(cartValue-1);
                toast.success(response.data.message);
            } else {
                console.error(response.data.message);
                console.log("This message is coming from Cart.jsx file");
            }

            setLoaderStyle('none');
        } catch (err) {
            console.error(err);
            console.log("This message is coing from Cart.jsx file and from remove ");
        }
    }

    useEffect(() => {
        handleOnRender();
    }, []);

    useEffect(() => {
        document.body.style.overflow = style === 'block' ? 'hidden' : 'auto';
    }, [style]);


    return (
        <>
            <ToastContainer />
            <Header />
            <SideBar />
            <main className='cart-main'>
                <div className='cart-left'>
                    <h1 className='cart-heading'>Cart Items</h1>
                    {productLength > 0 ? product.map((item, index) => (
                        <CartComponent key={index} image={item.URL[0].url} desc={item.book_description} title={item.book_title} author={item.author_name} originalPrice={item.original_price} sellingPrice={item.selling_price} discount={item.discount} clickRemove={(e) => (handelRemovebtn(item._id, e))} />
                    )) : <p style={{width: "100%", textAlign: 'center', fontSize: "30px", color:"red"}}>You have currently 0 Item in Your cart</p>}
                </div>

                {productLength > 0 ? <div className='cart-right'>
                    <h2>Order Summary</h2>
                    <div>
                        <p>Subtotal</p>
                        <p>₹ {(Subtotal)}</p>
                    </div>
                    <div>
                        <p>Shipping</p>
                        <p>₹ {(60)}</p>
                    </div>
                    <div>
                        <p>Taxes</p>
                        <p className='cart-chekout-para'>Calculated at checkout</p>
                    </div>
                    <hr />
                    <div>
                        <p className='cart-font'>Total</p>
                        <p className='cart-font'>₹ {(total)}</p>
                    </div>
                    <div style={{ justifyContent: "center", alignItems: "center" }} className='cart-right-button'>
                    <Link to={'/home/address'}>
                        <button>Proceed to Checkout</button>
                    </Link>
                    </div>
                </div> : ""}
                <Loader />
            </main>
            <Footer/>
        </>
    );
}


export default Cart;