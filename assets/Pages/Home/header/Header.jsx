import React, { useRef, useState, useEffect } from "react";
import "./header.css";
import { Link } from 'react-router-dom';
import firstimg from '@/assets/images/2880x64_1_02.10.png';
import { RiArrowDropDownLine } from "react-icons/ri";
import { MdOutlineClose } from "react-icons/md";
import { MdPhonelink } from "react-icons/md";
import { FaRegSquare } from "react-icons/fa";
import { useSelector } from "react-redux";
// import Special from "../../../companents/special-Div/Special";

const Header = ({ onToggleKataloq, isKataloqOpen, wishlistItems = [], setWishlistItems, cartItems = [], setCartItems }) => {
   const [showPaymentPopup ,setShowPaymentPopup]= useState(false); // odenis ucun

   //
 // redux-dan wishlist
   // -input ve clickle cixan div ucun
  
const [isLogoVisible, setIsLogoVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setIsLogoVisible(false);
      } else {
        setIsLogoVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);



 

  // localStorage-dan cart çəkmək istəyirsənsə:
  React.useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cartItems"));
    if (savedCart && Array.isArray(savedCart)) setCartItems(savedCart);
  }, []);

  //
   const [showPopup, setShowPopup] = useState(false); //*6060 zeng ucun

  const handleCallClick = () => {
    setShowPopup(!showPopup); 
  };
//

// input ucun gpt kodu
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [queryResults, setQueryResults] = useState([]);
  const [products, setProducts] = useState([]); // bütün məhsullar API-dən gəlir

  // 🔹 1. API-dən məhsulları çək
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://690c1ccf6ad3beba00f73fc7.mockapi.io/myproduct"); // 🔸 Buraya öz API linkini yaz
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("Məhsulları çəkməkdə səhv:", error);
      }
    };

    fetchProducts();
  }, []);

  // 🔹 2. Input dəyişəndə filterlə
  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.trim() === "") {
      setQueryResults([]);
    } else {
      const filtered = products.filter((item) =>
        item.category?.toLowerCase().includes(value.toLowerCase())
      );
      setQueryResults(filtered);
    }
  };
//

const  [showAccountPopup,setshowAccountPopup]=useState(false); // web account ucun
  //
   const [isOpen, setIsOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState("AZ");
  const [isRotated, setIsRotated] = useState(false);

// special-div
 const [specialDiv, setspecialDiv] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setspecialDiv(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);



//

  //

   const [isActive, setIsActive] = useState(false);
  const handleToggle = () => setIsActive(!isActive);
  //
  // me
 

  
  const handleLangSelect = (lang) => {
    
    const newLang = selectedLang === "AZ" ? "RUS" : "AZ";
    setSelectedLang(newLang);
    setIsOpen(false);
    setIsRotated(false);

 


 setTimeout(() => {
      window.location.reload(); 
    }, 300);
  };
  return (
    <>
    
<div className="header-login-container">
  {localStorage.getItem("isLoggedIn") === "true" ? (
    <>
      <button
        className="logout-btn"
        onClick={() => {
          localStorage.removeItem("isLoggedIn"); // login-i sıfırla
          window.location.reload(); // səhifəni yenilə
        }}
      >
        Çıxış et
      </button>
    </>
  ) : (
    <>
      <button
        className="login-btn"
        onClick={() => {
          localStorage.setItem("isLoggedIn", "true"); // nümunə üçün login et
          window.location.reload();
        }}
      >
        Daxil ol
      </button>
      <button
        className="register-btn"
        onClick={() => {
          localStorage.setItem("isLoggedIn", "true"); // nümunə üçün register et
          window.location.reload();
        }}
      >
        Qeydiyyat
      </button>
    </>
  )}
</div>


      <header>
        <div className="header-containerOne"
        >
          <img src={firstimg} alt="" />
        </div>
        <div className="header-containerTwo" >
          <div className="H-two-left-div">         
              <Link to="/"> <img src="https://kontakt.az/static/version1760442461/frontend/Swissup/breeze-customized/az_Latn_AZ/images/logo.svg" alt="" />
            </Link>
            <a href="https://www.euronics.com/"><img src="https://kontakt.az/static/version1760442461/frontend/Swissup/breeze-customized/az_Latn_AZ/images/logo/euronics-header-logo.svg" alt="" />  </a>

          </div>

          <div className="H-two-right-div">
          <div className="H-two-leftNav">
  <nav>
    <ul>
      <li className='red-active'>
        <Link to="/detail/onlinetradein">Online Trade-in</Link>
      </li>
      <li className='Stores'>
        <Link to="/detail/magazalar">Mağazalar</Link>
      </li>
      <li className='Corporate sales'>
        <Link to="/detail/korporativsatislar">
          Korporativ <br /> satışlar
        </Link>
      </li>
    </ul>
  </nav>
</div>


            <div className="H-two-rightNav">
              <nav>
                <ul>
                  <li className='web-call'  onClick={handleCallClick}> <span className='red'>*</span> <span className='call'>6060</span></li>
                  <li className='payment' onClick={()=>setShowPaymentPopup(true)}>Aylıq Ödəniş</li>
                  <li className='weblogin' onClick={()=>setshowAccountPopup(true)}>Daxil ol</li>
                </ul>
              </nav>
  

        


              {showAccountPopup &&(
                <div className="account-overley">
                  <div className="account" onClick={(e)=>e.stopPropagation()}>
<div className="account-head">
  <div className="account-logo">
<img src="https://kontakt.az/static/version1761219996/frontend/Swissup/breeze-customized/az_Latn_AZ/images/svg-icon-kontakt-id.svg" alt="" />
  </div>
  <button className='account-close'  onClick={() => setshowAccountPopup(false)} >
    X
  </button>
</div>
<div className="noAccount">
<img src="https://kontakt.az/static/version1761219996/frontend/Swissup/breeze-customized/az_Latn_AZ/images/svg-icon-info-filled.svg" alt="" />
<span>Şəxsi kabinet hal-hazırda aktiv deyil.</span>
</div>
<button className='account-exit'  onClick={() => setshowAccountPopup(false)}>Bağlamaq</button>

                  </div>
                </div>
              )

              }
{showPaymentPopup &&  (
  <div className="overlay">
    <div className="modal" onClick={(e)=>e.stopPropagation()}>
      <div className="modal-head">
        <h3>Aylıq Ödəniş</h3> 
         <button className='close-btn' onClick={() => setShowPaymentPopup(false)}>
 X
      </button>
      </div>
      <div className="modal-imgs">
  <a href="https://www.million.az/services/ecommerce/KontaktHome" target="_blank">
    <img src="https://kontakt.az/media/wysiwyg/Payment_partners_logos/million-optimized.png" alt="" />
  </a>
  <a href="https://portmanat.az/project/kontaktHome" target="_blank">
    <img src="https://kontakt.az/media/wysiwyg/Payment_partners_logos/Portmanataz_logo-optimized.png" alt="" />
  </a>
  <a href="https://hesab.az/unregistered/#/direct-pay/store/kontakthome/parameters?portalPay=kontakt&lang=az" target="_blank">
    <img src="https://kontakt.az/media/wysiwyg/Payment_partners_logos/hesab-gray-optimized.png" alt="" />
  </a>
</div>


    </div>

  </div>
)

}

              {showPopup && (
  <div className="call-popup">
    <div className="call-popupHead">
      <div className="callLeftdiv">
        <MdPhonelink />
        <span>Telefon Əlaqəsi</span>
      </div>
      <div className="callRightdiv"> <span>-</span> <FaRegSquare /><button onClick={() => setShowPopup(false)}>X</button></div>
    </div>

    <div className="call-phoneWith">
 <img className="notebook" src="https://kontakt.az/media/catalog/product/cache/a404967cc40694dc557cd869288440a4/t/m/tm-dg-kot-1114-nb-3097_1-30d9bb53.webp" alt="" />
    </div>
<div className="h3-p">
<h3>Mobil cihazınızı kompüterinizdən istifadə edin.</h3>
<p>Zəng edə,söhbətlərdən xəbərdar qala,telefon bildirişlərinə baxa və daha çoxunu edə bilərsiniz</p>
</div>

<div className="end-div">
<h3>İşə başlamaq üçün cihazınızı seçin</h3>
<div className="btn-div">
  <button><a href="">Android</a></button>  <button><a href="">IPhone</a></button>
</div>

<div className="end-p">
  <p>Telefon Əlaqəsinin tam funksionallığını təcrübədən keçirmək üçün Android cihanzınız 8.0 və ya daha yeni versiyada,yaxud İPhone-unuz İOS 16.0 və ya daha yeni versiyada işləməlidir. Android Google LLC-nin əmtəə nişanıdır. İPhone Apple İnc-in əmtəə nişanıdır.</p> <span>Məxfilik Bildirişi</span>
</div>
</div>
   
  </div>
)}
            </div>
          </div>
        </div>


        <div className="header-containerThree">
 <div className="H-three-head-div" onClick={onToggleKataloq}>
            {isKataloqOpen ? (
              <img
                src="https://kontakt.az/static/version1760442461/frontend/Swissup/breeze-customized/az_Latn_AZ/images/svg-icon-squares-unfill.svg"
                alt=""
            
              />
            ) : (
              <img
                src="https://kontakt.az/static/version1760956279/frontend/Swissup/breeze-customized/az_Latn_AZ/images/svg-icon-squares.svg"
                alt=""
                  className="kub"
              />
            )}
            <span>Kataloq</span>
            <a href="">
              <img
                className={`kontakt-home-logo ${!isLogoVisible ? "hidden" : ""}`}
                src="https://images.seeklogo.com/logo-png/46/2/kontakt-home-logo-png_seeklogo-468718.png"
                alt="Kontakt Home Logo"
              />
            </a>
          </div>



  <div className="H-input-div">
      <input
        type="text"
        placeholder="Axtarış..."
        value={searchQuery}
        onChange={handleInputChange}
        onFocus={() => setIsSearchOpen(true)}
        onBlur={() => setTimeout(() => setIsSearchOpen(false), 200)}
        className="header-search-input"
      />

      
      {isSearchOpen && queryResults.length > 0 && (
        <div className="input-popup">
          {queryResults.map((item) => (
            <div key={item.id} className="input-popup-card">
              <img src={item.image || "/no-image.png"} alt={item.name} />
              <span className="input-popup-name">{item.name}</span>
              <div className="input-popup-price">
                <span className="prev-price">{item["previous-price"]}₼</span>
                <span className="next-price">{item["next-price"]}₼</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <img
        src="https://kontakt.az/static/version1760442461/frontend/Swissup/breeze-customized/az_Latn_AZ/images/icon/search.svg"
        alt=""
      />
    </div>







    <div className="H-three-servicNav">
      <nav>
        <ul>
          <li className='icon-heart'>
            <Link to="/detail/whislist">
              <img
                src="https://kontakt.az/static/version1760442461/frontend/Swissup/breeze-customized/az_Latn_AZ/images/svg-icon-wishlist.svg"
                alt="Wishlist"
              />
              {wishlistItems.length > 0 && (
                <span className="wishlist-count">{wishlistItems.length}</span>
              )}
            </Link>
          </li>
          <li className='basket'>
            <Link to="/detail/addtocard">
              <img
                src="https://kontakt.az/static/version1760442461/frontend/Swissup/breeze-customized/az_Latn_AZ/images/svg-icon-cart-minicart.svg"
                alt="Cart"
              />
              {cartItems.length > 0 && (
                <span className="cart-count">{cartItems.length}</span>
              )}
            </Link>
          </li>
        </ul>
      </nav>
    </div>

        </div>
      </header>
    </>
  )
}

export default Header
