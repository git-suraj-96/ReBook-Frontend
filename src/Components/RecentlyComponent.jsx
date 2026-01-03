import '../Styles/RecentlyComponent.css';

const RecentlyCard = (props) => {
    if (!(props.imgSrc || props.value || props.name)) {
        return null;
    }

    return (
        <div className='recently-component-card'>
            <img src={props.imgSrc} alt="Image" />
            <p className='recently-card-name'>{props.name}</p>
            <p className='recently-card-level'>{props.level}</p>
            <div className='r-c-price'>
                <p className='recently-card-price'>₹ {props.price}</p>
                <p className='recently-card-price r-c-original'>₹ {props.original_price}</p>
            </div>
        </div>
    );
}

export default RecentlyCard;