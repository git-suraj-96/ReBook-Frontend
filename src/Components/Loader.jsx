import '../Styles/Loader.css';
import { useContext } from 'react';
import {LoaderContext} from '../Context/LoaderContext';

const Loader = () => {
    const {style} = useContext(LoaderContext);

    return(
        <div style={{display: `${style}`}}  className="loader-width">
            <div className="loader-flex">
                <div className="loader-loader"></div>
            </div>
        </div>
    );
}

export default Loader;