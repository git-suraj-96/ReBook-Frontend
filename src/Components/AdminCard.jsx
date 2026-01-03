import "../Styles/AdminCard.css";

const AdminCard = (props) => {
  return (
    <div className="admin-card">
      <div>
        <img src={props.image} alt="" />
      </div>
      <div className="admin-card-second">
        <p className="long-desc">{props.desc}</p>
        <p>PaymentMethod: {props.paymentMethod}</p>
        <p>PaymentStatus: {props.paymentStatus}</p>
        <p>Total: ₹{props.finalPrice}</p>
        <p>Seller: {props.sellerEmail}({props.sellerNumber})</p>
        <div className="admin-card-bottom">
          <p>View details</p>
          <p className="pending">{props.orderStatus}</p>
        </div>
      </div>
    </div>
  );
};

export default AdminCard;
