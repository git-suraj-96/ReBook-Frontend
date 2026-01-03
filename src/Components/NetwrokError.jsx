import { useEffect } from "react";
import { useNavigate} from 'react-router-dom';
import '../Styles/NetworkError.css'
import { Snowfall } from 'react-snowfall';

const NetworkError = () => {
    const navigate = useNavigate();

    useEffect(()=>{
        try{
            navigate('/');
        }catch(err){
            console.log(err);
        }
    }, [])
    
    return(
        <>
            <Snowfall snowflakeCount={500} />
            <main className="error-main">         
                
                
                <div className="error-box">
                
                    <h1>Something Went Wrong...</h1>
                </div>
            </main>
        </>
    )
}

export default NetworkError;