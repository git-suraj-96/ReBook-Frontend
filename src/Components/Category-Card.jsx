import '../Styles/Category-Card.css'

const CategoryCard = (props) => {
    return (
        <div className="category-card-item">
            <span>🎓</span>
            <h4>{props.level}</h4>
            <p>{props.levelRange}</p>
        </div>
    );
};

CategoryCard.defaultProps = {
    level: "Books",
    levelRange: "Competitve"
}

export default CategoryCard;