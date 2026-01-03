import '../Styles/Cart-Component.css';

const CartComponent = (props) => {
    return (
        <div className='cart-c-element'>
            <div className='cart-c-element-left'>
                <img src={props.image} alt="Item-Image" />
            </div>
            <div className='cart-c-element-right'>
                <h3>{props.desc}</h3>
                <div className='cart-c-flex'>
                    <p>Book: <span>{props.title}</span> </p>
                    <p>Author: <span>{props.author}</span> </p>
                </div>
                <div className="cart-right-price">
                    <h3>₹ {(props.sellingPrice).toLocaleString('en-IN')}</h3>
                    <p className="p-d-selling-price">₹ {(props.originalPrice).toLocaleString('en-IN')}</p>
                    <p className="p-d-offer">Save {(props.discount).toLocaleString('en-IN')}%</p>
                </div>
                <p className='cart-item-qty'>Qty: 1</p>
                <div className='cart-item-btns'>
                    <p onClick={props.clickRemove}>Remove</p>
                    <p>Add to Wishlist</p>
                </div>
            </div>
        </div>
    )
}

export default CartComponent;