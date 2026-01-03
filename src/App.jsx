import Signup from './Components/Signup.jsx'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './Components/Home.jsx'
import SellBook from './Components/SellBook.jsx';
import Login from './Components/Login.jsx';
import ProtectedRoute from './Components/ProtectedRoutes.jsx';
import ProductDetail from './Components/ProductDetail.jsx';
import Collection from './Components/Collection.jsx';
import SideBar from './Components/SideBar.jsx';
import NetworkError from './Components/NetwrokError.jsx';
import Cart from './Components/Cart.jsx';
import SelectAddress from './Components/SelectDeliveryAddress.jsx';
import Payment from './Components/Payment.jsx';
import OrderConfirmation from './Components/OrderConfirmation.jsx';
import Admin from './Components/Admin.jsx';
import ProtectedRouteAdmin from './Components/ProtectedRoutesAdmin.jsx';

function App() {

  return (
    <>
        <Router>
          <Routes>
            <Route path='/login' element={<Login />} />
            <Route path='/signup' element={<Signup />} />
            <Route path='/' element={<ProtectedRoute><Home /><SideBar/></ProtectedRoute>} />
            <Route path='/home/sellBook' element={<ProtectedRoute><SellBook /> <SideBar/></ProtectedRoute>} />
            <Route path='/home/product/:productId' element={<ProtectedRoute><ProductDetail /><SideBar/></ProtectedRoute>} />
            <Route path='/home/collection/:category' element={<ProtectedRoute><Collection/><SideBar/></ProtectedRoute>}/>
            <Route path='/Error' element={<NetworkError/>} />
            <Route path='/home/cart' element={<Cart/>} />
            <Route path='/home/address' element={<SelectAddress/>} />
            <Route path='/home/cart/payment' element={<Payment/>} />
            <Route path='/home/payment/success' element={<OrderConfirmation/>} />
            <Route path='/admin' element={<ProtectedRouteAdmin><Admin/></ProtectedRouteAdmin>} />
          </Routes>
        </Router>
    </>
  )
}

export default App
