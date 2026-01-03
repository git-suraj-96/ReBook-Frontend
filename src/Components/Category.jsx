import '../Styles/Category.css'
import CategoryCard from './Category-Card';
import {Link} from 'react-router-dom';

const Category = () =>{
    return (
        <main className="category-main">
            <div className='category-heading'>
                <div>
                    <h1>Most popular category</h1>
                    <p>Find exactly what you need for your studies</p>
                </div>
            </div>

            <div className='category-card'>
                <Link to={'/home/collection/schoolbook'}><CategoryCard level={"School Book"} levelRange={"Class 1 to 12"} /></Link>  
                <Link to={'/home/collection/collegebook'}><CategoryCard level={"College Books"} levelRange={"Enginnering, Medical, Arts"}/></Link>
                <Link to={'/home/collection/competetivebook'}><CategoryCard level={"Competetive Exams"} levelRange={"Jee, Neet, UPSC"}/></Link>
                <Link to={'/home/collection/storybook'}><CategoryCard level={"Story Book"} levelRange={"For Everyone"} /></Link>
            </div>
        </main>
    );
};

export default Category;