import Header from "./Header";
import Hero from "./Hero";
import Category from "./Category";
import Recently from "./Recently";
import Footer from "./Footer";
import AllBooks from "./AllBooks";
import Loader from "./Loader";

const Home = ({value}) =>{
    return (
        <>
            <Header value={value}/>
            <Hero/>
            <Category/>
            <Recently/>
            <AllBooks/>
            <Footer />
            <Loader/>
        </>
    );
}

export default Home;