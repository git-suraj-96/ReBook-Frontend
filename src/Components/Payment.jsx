import '../Styles/Payment.css';
import Header from './Header';
import SideBar from './SideBar';
import Footer from './Footer';
import {useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {ToastContainer, toast} from 'react-toastify';
import Loader from './Loader';
import { useContext } from 'react';
import { LoaderContext } from '../Context/LoaderContext';
import { useEffect } from 'react';
import { CartContext } from '../Context/CartContext';


const Payment = () => {
    const [select, setSelect] = useState("1");
    const navigate = useNavigate();
    const api = import.meta.env.VITE_REACT_SERVER ;
    const token = localStorage.getItem("token");
    const {style, setLoaderStyle} = useContext(LoaderContext);
    const { setCartValue } = useContext(CartContext);

    const handlePayOption = (selected) => {
        setSelect(selected);
    };

    const handlePlaceOrder = async(paymentMethod)=> {
        if(paymentMethod === "ONLINE") return toast.info("Sorry, this method is temporary not avialable.Go through COD now.");
        try{

            setLoaderStyle("block");
            const address = JSON.parse(localStorage.getItem('ReBookUserDeliveryAddress'));
            const response = await axios.post(`${api}/home/cart/payment/placedorder`, {address, paymentMethod, token});

            if(response.data.success){
                setCartValue(0);
                navigate('/home/payment/success', {replace: true});

            }else{
                console.log(response.data.message);
            }

            setLoaderStyle("none");
            
        }catch(err){
            console.log(err);
            console.log(err.status)
            if(err.status === 400){
                setLoaderStyle("none");
                return toast.warning(err.response.data.message);
            }
            return navigate('/home/address')
        }
    };

    useEffect(()=>{
        document.body.style.overflow = style === "block" ? "hidden" : 'auto';
    }, [style]);


    return (
        <>
            <ToastContainer/>
            <Header />
            <main className='payment-main'>
                <h1>Payment Details</h1>
                <p>Complete your purchase by providing the following information.</p>

                <div className='payment-container'>
                    <div className='payment-first payment-box'>
                        <h3>Select Paymet Method</h3>
                        <div onClick={()=>{handlePayOption("1")}} className={select==="1"?"hightlight-pay-option":"remove-highlight-option"}>
                            <div className='payment-detail '>
                                <p className='payment-bold'>UPI</p>
                                <p>Pay with any UPI app</p>
                            </div>
                            <div className={select==="1"?'payment-radio highlight-radio': 'payment-radio'}></div>
                        </div>
                        <div onClick={()=>{handlePayOption("2")}} className={select==="2"?"hightlight-pay-option":"remove-highlight-option"} >
                            <div className='payment-detail'>
                                <p className='payment-bold'>Credit/Debit Card</p>
                                <p>Pay with VISA, Mastercard and more</p>
                            </div>
                            <div className={select==="2"?'payment-radio highlight-radio': 'payment-radio'}></div>
                        </div>
                        <div onClick={()=>{handlePayOption("3")}} className={select==="3"?"hightlight-pay-option":"remove-highlight-option"} >
                            <div className='payment-detail'>
                                <p className='payment-bold'>Cash on delivery</p>
                                <p>Pay in cash at the time of delivery</p>
                            </div>
                            <div className={select==="3"?'payment-radio highlight-radio': 'payment-radio'}></div>
                        </div>
                    </div>
                    <div className='payment-second payment-box'>
                        <div className={select==="1"?'payment-second-box payment-second-first pay-method-block': 'pay-method-none' }>
                            <h3>Pay with UPI</h3>
                            <button onClick={()=> handlePlaceOrder("ONLINE")}>Pay ₹2000</button>
                        </div>
                        <div className={select==="2"?'payment-second-box payment-second-first pay-method-block': 'pay-method-none' }>
                            <h3>Pay with Card</h3>
                            <button onClick={()=> handlePlaceOrder("ONLINE")}>Pay ₹2000</button>
                        </div>
                        <div className={select==="3"?'payment-second-box payment-second-first pay-method-block': 'pay-method-none' }>
                            <h3>Cash on Delivery</h3>
                            <button onClick={()=> handlePlaceOrder("COD")}>Place Order</button>
                        </div>
                    </div>
                    <div className='payment-third payment-box'>
                        <h3>Price Details</h3>
                        <div className='payment-third-box'>
                            <p>Item Total</p>
                            <p>₹2000</p>
                        </div>
                        <div className='payment-third-box'>
                            <p>Deliver Charges</p>
                            <p>₹50</p>
                        </div>
                        <hr/>
                        <div className='payment-third-box'>
                            <h3 style={{paddingLeft: '0'}}>Total Amount</h3>
                            <p>₹2000</p>
                        </div>
                    </div>
                </div>
            </main>
            <SideBar />
            <Footer />
            <Loader/>
        </>
    )
}

export default Payment;
