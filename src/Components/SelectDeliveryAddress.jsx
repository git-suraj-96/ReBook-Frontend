import { useState } from 'react';
import '../Styles/SelectDeliveryAddress.css';
import Header from './Header';
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import SideBar from './SideBar';
import Footer from './Footer';

const SelectAddress = () => {
    const [name, setName] = useState("");
    const [mobile, setMobile] = useState("");
    const [house, setHouse] = useState("");
    const [area, setArea] = useState("");
    const [city, setCity] = useState("");
    const [state, setState] = useState("");
    const [pincode, setPinCode] = useState("");
    const [country, setCountry] = useState("");
    const [addressType, setAddressType] = useState("Home");
    const naviagte = useNavigate();

    const handleProceddToCheckout = () => {
        if (!(name && mobile && house && area && city && state && pincode && country && addressType)) return toast.warning("All fields are required.");
        if (mobile.length < 10) return toast.info("Please check your mobile number.")

        let address = { name:name, mobile:mobile, house:house, area:area, city:city, state:state, pincode:pincode, country:country, addressType:addressType };
        localStorage.setItem("ReBookUserDeliveryAddress", JSON.stringify(address));
        naviagte('/home/cart/payment');
    }
    return (
        <>  <ToastContainer theme='colored' autoClose={3000} />
            <Header />
            <main className='delivery-main'>
                <div className='d-m-contianer'>
                    <div>
                        <label>Name</label>
                        <br />
                        <input type="text" onChange={(e) => setName(e.target.value)} value={name} />
                    </div>
                    <div>
                        <label>Mobile no</label>
                        <br />
                        <input type="text" onChange={(e) => setMobile(e.target.value)} value={mobile} />
                    </div>
                    <div>
                        <label>House/Flat no</label>
                        <br />
                        <input type="text" onChange={(e) => setHouse(e.target.value)} value={house} />
                    </div>
                    <div>
                        <label>Street/Area/Landmark</label>
                        <br />
                        <input type="text" onChange={(e) => setArea(e.target.value)} value={area} />
                    </div>
                    <div>
                        <label>City/Town</label>
                        <br />
                        <input type='text' onChange={(e) => setCity(e.target.value)} value={city} />
                    </div>
                    <div>
                        <label>State</label>
                        <br />
                        <input type="text" onChange={(e) => setState(e.target.value)} value={state} />
                    </div>
                    <div>
                        <label>PinCode</label>
                        <br />
                        <input type="text" onChange={(e) => setPinCode(e.target.value)} value={pincode} />
                    </div>
                    <div>
                        <label>Country</label>
                        <br />
                        <input type="text" onChange={(e) => setCountry(e.target.value)} value={country} />
                    </div>
                    <div>
                        <label>Address Type</label>
                        <br />
                        <select onChange={(e) => setAddressType(e.target.value)} value={addressType}>
                            <option value="Home" key="Home">Home</option>
                            <option value="Office" key="Office">Office</option>
                        </select>
                    </div>
                    <div>
                        <button onClick={handleProceddToCheckout}>Proceed to Checkout</button>
                    </div>
                </div>
            </main>
            <SideBar />
            <Footer />
        </>

    )
}

export default SelectAddress;