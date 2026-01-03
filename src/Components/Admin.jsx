import { useEffect, useState } from 'react';
import '../Styles/Admin.css';
import AdminCard from './AdminCard';
import axios from 'axios';


const Admin = () =>{
    const [products, setProducts] = useState([]);
    const api = import.meta.env.VITE_REACT_SERVER;
    const handleOnRender = async() =>{
        try{
            const response = await axios.get(`${api}/admin/orders`);
            if(response.data.success){
                setProducts(response.data.message);
            }else{
                console.error(response.data.message);
            }
            console.log(response.data);

        }catch(err){
            console.log(err);
            console.log("This error is coming from admin.jsx file and from HandleOnRednder fundtion.");
        }
    }

    useEffect(()=>{
        handleOnRender();
    }, [])
    return(
        <>
            <header className='admin-header'>
                <nav>Admin Page</nav>
            </header>

            <main className='admin-main' >
                {products.map((item, index)=>(
                    <AdminCard key={index} image={item.item.URL[0].url} desc={item.item.book_description} paymentMethod={item.paymentMethod} paymentStatus = {item.paymentStatus} finalPrice={item.totalPrice} sellerEmail={item.item.sellerID.userEmail} sellerNumber={item.item.sellerID.userMobile} orderStatus={item.orderStatus} />
                ))}
            </main>
        </>
    )
}

export default Admin;