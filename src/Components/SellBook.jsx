import { useRef } from "react";
import "../Styles/SellBook.css";
import imageUploaderIcon from '../assets/image-upload.png'
import Header from './Header'
import { ToastContainer, toast } from 'react-toastify';
import axios from 'axios';
import Footer from './Footer';
import Loader from './Loader';
import { useContext } from "react";
import {LoaderContext} from '../Context/LoaderContext';

const SellBook = () => {
  const {setLoaderStyle} = useContext(LoaderContext);

  // Book details
  const authorName = useRef(null);
  const bookTitle = useRef(null);
  const bookDesc = useRef(null);
  const bookEdition = useRef(null);
  const bookCategory = useRef(null);
  const bookCondition = useRef(null);
  const bookMarks = useRef(null);
  const bookPage = useRef(null);
  const bookOriginalPrice = useRef(null);
  const bookSellingPrice = useRef(null);

  // book Image
  const frontImage = useRef(null);
  const backImage = useRef(null);
  const randomFirstImage = useRef(null);
  const randomSecondImage = useRef(null);
  const randomThirdImage = useRef(null);

  // Seller Address
  const fullName = useRef(null);
  const mobileNumber = useRef(null);
  const houseOrFlatNo = useRef(null);
  const streetLandmark = useRef(null);
  const pincode = useRef(null);
  const city = useRef(null);
  const district = useRef(null);
  const state = useRef(null);
  const country = useRef(null);
  const time = useRef(null);


  const handleSubmitBtn = async () => {
    if(!(authorName.current.value && bookTitle.current.value && bookDesc.current.value && bookEdition.current.value && bookCategory.current.value && bookCondition.current.value && bookMarks.current.value && bookPage.current.value && bookOriginalPrice.current.value && bookSellingPrice.current.value && frontImage.current.value && backImage.current.value && randomFirstImage.current.value && randomSecondImage.current.value && randomThirdImage.current.value && fullName.current.value && mobileNumber.current.value && houseOrFlatNo.current.value && streetLandmark.current.value && pincode.current.value && city.current.value && district.current.value && state.current.value && country.current.value && time.current.value)){
      return toast.warn("All fields are required");      
    };

    setLoaderStyle("block");

    const data = new FormData();

    // 🔹 Book details
    data.append("authorName", authorName.current.value);
    data.append("bookTitle", bookTitle.current.value);
    data.append("bookDesc", bookDesc.current.value);
    data.append("bookEdition", bookEdition.current.value);
    data.append("bookCategory", bookCategory.current.value);
    data.append("bookCondition", bookCondition.current.value);
    data.append("bookMarks", bookMarks.current.value);
    data.append("bookPage", bookPage.current.value);
    data.append("bookOriginalPrice", bookOriginalPrice.current.value);
    data.append("bookSellingPrice", bookSellingPrice.current.value);

    // 🔹 Images
    const allImagesfiles = [frontImage.current.files[0], backImage.current.files[0], randomFirstImage.current.files[0], randomSecondImage.current.files[0], randomThirdImage.current.files[0]];
    allImagesfiles.forEach(path => {
      data.append('Images[]', path);
    });  

    // 🔹 Address
    data.append("fullName", fullName.current.value);
    data.append("mobileNumber", mobileNumber.current.value);
    data.append("houseOrFlatNo", houseOrFlatNo.current.value);
    data.append("streetLandmark", streetLandmark.current.value);
    data.append("pincode", pincode.current.value);
    data.append("city", city.current.value);
    data.append("district", district.current.value);
    data.append("state", state.current.value);
    data.append("country", country.current.value);
    data.append("time", time.current.value);

    const api = import.meta.env.VITE_REACT_SERVER;
    const token = localStorage.getItem('token');
    data.append('token', token)

    const response = await axios.post(`${api}/home/sellBook`, data);
    setLoaderStyle("none");

    if(response.data.message){
      toast.success(response.data.message);
    }else{
      toast.info(response.data.message);
    };

    // console.log(response);
  };

  const handleOnChangeUpload = (fileName) =>{
    toast.info(fileName + " Uploaded Successfully.");
  };


  return (
    <>
      <ToastContainer />
      <Header />
      <main className="sellbook-main">
        <div className="container-1 container">
          <h2>Books Details</h2>
          <div>
            <p>* AuthorName</p>
            <input type="text" ref={authorName} />
          </div>
          <div>
            <p>* Title</p>
            <input type="text" ref={bookTitle} />
          </div>
          <div>
            <p>* Short Description</p>
            <input type="text" ref={bookDesc} />
          </div>
          <div>
            <p>* Edition/Year</p>
            <input ref={bookEdition} type="text" />
          </div>
          <div>
            <p>* Subject/Category</p>
            <input
              type="text"
              ref={bookCategory}
              placeholder="EX:-School Books, College Books, Competitive, Novels,or Short Stories etc."
            />
          </div>
          <div>
            <p>* Book Condition</p>
            <textarea ref={bookCondition} placeholder="Write about your book condition"></textarea>
          </div>

          <div>
            <p>* Marks/Writing Info</p>
            <select ref={bookMarks}>
              <option value="Few Pencil Marks">Few Pencil Marks</option>
              <option value="Few Pens Marks">Few Pens Marks</option>
              <option value="No Writing At All">No Writing At All</option>
              <option value="Some Highleted lines">Some Highleted lines</option>
            </select>
          </div>

          <div>
            <p>* Page Count</p>
            <select ref={bookPage}>
              <option value="All Pages Intact">All Pages Intact</option>
              <option value="Some Pages are Missing">
                Some Pages are Missing
              </option>
            </select>
          </div>

          <div>
            <p>* Original Price</p>
            <input ref={bookOriginalPrice} type="number" />
          </div>
          <div>
            <p>* Selling Price</p>
            <input ref={bookSellingPrice} type="number" />
          </div>
        </div>

        <div className="container-2 container">
          <h2>Books Image</h2>
          <div>
            <p>* Front Image</p>
            <div>
              <input onChange={()=> handleOnChangeUpload("Front-Image")} ref={frontImage} type="file" />
              <img src={imageUploaderIcon} alt="" />
            </div>
          </div>

          <div>
            <p>* Back Image</p>
            <div>
              <input onChange={()=> handleOnChangeUpload("Back-Image")} ref={backImage} type="file" />
              <img src={imageUploaderIcon} alt="" />
            </div>
          </div>
          <div>
            <p>* Random Image Image-1</p>
            <div>
              <input onChange={()=> handleOnChangeUpload("Random-First-Image")} ref={randomFirstImage} type="file" />
              <img src={imageUploaderIcon} alt="" />
            </div>
          </div>
          <div>
            <p>* Random Image Image-2</p>
            <div>
              <input onChange={()=> handleOnChangeUpload("Random-Second-Image")} ref={randomSecondImage} type="file" />
              <img src={imageUploaderIcon} alt="" />
            </div>
          </div>
          <div>
            <p>* Random Image Image-3</p>
            <div>
              <input onChange={()=> handleOnChangeUpload("Random-Third-Image")} ref={randomThirdImage} type="file" />
              <img src={imageUploaderIcon} alt="" />
            </div>
          </div>
        </div>

        <div className="container-3 container">
          <h2>Pickup Address</h2>
          <div>
            <p>* FullName</p>
            <input ref={fullName} type="text" />
          </div>
          <div>
            <p>* MobileNumber</p>
            <input ref={mobileNumber} type="number" />
          </div>
          <div>
            <p>* House/Flat-No/Shop-No</p>
            <input ref={houseOrFlatNo} type="text" />
          </div>
          <div>
            <p>* Street/Area/Landmark</p>
            <input ref={streetLandmark} type="text" />
          </div>
          <div>
            <p>* Pincode</p>
            <input ref={pincode} type="text" />
          </div>
          <div>
            <p>* City/Town/Village</p>
            <input ref={city} type="text" />
          </div>
          <div>
            <p>* District</p>
            <input ref={district} type="text" />
          </div>
          <div>
            <p>* State</p>
            <input ref={state} type="text" />
          </div>
          <div>
            <p>* Country</p>
            <input ref={country} type="text" />
          </div>
          <div>
            <p>* Pickup Time</p>
            <input ref={time} type="time" />
          </div>
          <div className="submit-btn">
            <button type="submit" onClick={handleSubmitBtn}>Submit</button>
          </div>
        </div>
      </main>
      <Footer />
      <Loader/>
    </>
  );
};

export default SellBook;
