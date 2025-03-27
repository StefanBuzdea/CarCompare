import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './FindCarByImage.css';
import logoCarCompare from '../../images/logoCarCompare.jpg';

const FindCarByImage = () => {

  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleSearch = (e) => {
    if (e.key === "Enter" && searchQuery.trim() !== "") {
      navigate(`/searchcars?query=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const [imageSelected, setImageSelected] = useState(false);
  const [carData, setCarData] = useState(null);

  // Referință pentru a face scroll la secțiunea de rezultate
  const resultsSectionRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageSelected(true);
      setCarData(null); // Resetează carData pentru o nouă încărcare
    }
  };

  const handleFindCar = () => {
    // Simulare de API pentru carData
    setCarData({
      make: 'AC',
      model: 'AC 428 Convertible',
      year: '1966',
      imageUrl: 'https://s1.cdn.autoevolution.com/images/gallery/ac-428-convertible-1966-7054_1.jpg',
      specs: '7.0L V8, 350 HP, Rear Wheel Drive',
    });
  };

  // Scroll după ce carData este setat
  useEffect(() => {
    if (carData && resultsSectionRef.current) {
      // Derulează secțiunea în partea de sus
      resultsSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });

      // Așteaptă puțin pentru ca derularea să se finalizeze, apoi aplică un offset
      setTimeout(() => {
        window.scrollBy(0, 0); // Ajustează -50 pentru a face ca imaginea să aibă un mic spațiu deasupra
      }, 300); // Timeout pentru a permite finalizarea derulării

      // După ce s-a efectuat scroll-ul și datele au fost afișate, resetează butonul
      setTimeout(() => {
        setImageSelected(false); // Reîntoarce butonul la starea inițială "Upload Image"
      }, 600); // Delay pentru a asigura că scroll-ul s-a încheiat înainte de a reseta butonul
    }

    fetch("http://localhost:8081/api/users/me", {
      credentials: "include"
    })
      .then(res => res.text())
      .then(text => {
        setIsLoggedIn(text.startsWith("Logged in as:"));
      })
      .catch(err => console.error("Session check error:", err));
  }, [carData]);

  const handleLogout = () => {
    fetch("http://localhost:8081/api/users/logout", {
      method: "POST",
      credentials: "include"
    }).then(() => {
      setIsLoggedIn(false);
      window.location.reload();
    });
  };

  return (
    <div className="findcarbyimage">
      {/* Header */}
      <header className="header">
        <div className="logo">
          <a href="/">
            <img src={logoCarCompare} alt="Car Compare Logo" className="logo-image" />
          </a>
        </div>
        <div className="search-container">
          <input
            type="text"
            className="search-bar"
            placeholder="Search cars..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearch}
          />
        </div>
        <div className="auth-buttons">
          {isLoggedIn ? (
            <button className="auth-btn" onClick={handleLogout}>Logout</button>
          ) : (
            <>
              <button className="auth-btn" onClick={() => window.location.href = '/login'}>Login</button>
              <button className="auth-btn" onClick={() => window.location.href = '/signup'}>Sign Up</button>
            </>
          )}
        </div>
      </header>

      {/* Main content */}
      <div className="fc-main-content">
        <h1 className="fc-title">Identify Any Vehicle</h1>
        <p className="fc-description">Upload an image of any vehicle, and CarCompare will instantly recognize the make, model, year, and more.</p>

        {/* Image upload and button */}
        <div className="fc-upload-container">
          {!imageSelected ? (
            <div>
              <label htmlFor="file-upload" className="fc-upload-btn">Upload Image</label>
              <input type="file" id="file-upload" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
            </div>
          ) : (
            <button className="fc-find-btn" onClick={handleFindCar}>Find</button>
          )}
        </div>

        {/* Results section */}
        {carData && (
          <div className="fc-car-results" ref={resultsSectionRef}>
            <img src={carData.imageUrl} alt={carData.model} className="fc-car-image" />
            <div className="fc-car-info">
              <p><strong>Make:</strong> {carData.make}</p>
              <p><strong>Model:</strong> {carData.model}</p>
              <p><strong>Year:</strong> {carData.year}</p>
              <p><strong>Specs:</strong> {carData.specs}</p>
            </div>
          </div>
        )}
      </div>

      {/* Empty section */}
      <div className="fc-empty-section" />
    </div>
  );
};

export default FindCarByImage;
