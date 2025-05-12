import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './FindCarByImage.css';
import logoCarCompare from '../../images/logoCarCompare.png';

const FindCarByImage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [carData, setCarData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);

  const fileInputRef = useRef(null);
  const resultsSectionRef = useRef(null);

  useEffect(() => {
    fetch('http://localhost:8081/api/users/me', {
      credentials: 'include',
    })
      .then((res) => res.text())
      .then((text) => setIsLoggedIn(text.startsWith('Logged in as:')))
      .catch((err) => console.error('Session check error:', err));
  }, []);

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim() !== '') {
      navigate(`/searchcars?query=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
      setCarData(null);
    }
  };

  const handleFindCar = async () => {
    const file = fileInputRef.current?.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    setIsLoading(true);
    setCarData(null);

    try {
      const response = await fetch('http://localhost:8081/api/image/identify', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.found && data.matches.length > 0) {
        const car = data.matches[0];
        setCarData({
          make: car.brand,
          model: car.model,
          year: car.productionYears,
          imageUrl: car.imageUrls?.split(/,\s*/)[0],
          specs: car.engineSpecsTitle + ', ' + car.power + ', ' + car.driveType,
        });
      } else {
        const guess = data.ai_guess || '';
        const brandMatch = guess.match(/Brand:\s*(.*?)(?:,|$)/i);
        const modelMatch = guess.match(/Model:\s*(.*?)(?:,|$)/i);
        const yearMatch = guess.match(/Year(?: range)?:\s*(.*?)(?:,|$)/i);

        setCarData({
          make: brandMatch ? brandMatch[1].trim() : 'Unknown',
          model: modelMatch ? modelMatch[1].trim() : 'Unknown',
          year: yearMatch ? yearMatch[1].trim() : 'N/A',
          imageUrl: null,
          specs: 'No matching car found in database.',
        });

      }
    } catch (err) {
      console.error('Error:', err);
      setCarData({
        make: 'Error',
        model: 'Something went wrong',
        year: 'N/A',
        imageUrl: null,
        specs: 'Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    fetch('http://localhost:8081/api/users/logout', {
      method: 'POST',
      credentials: 'include',
    }).then(() => {
      setIsLoggedIn(false);
      window.location.reload();
    });
  };

  useEffect(() => {
    if (carData && resultsSectionRef.current) {
      resultsSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [carData]);

  return (
    <div className="findcarbyimage">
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
            <button className="auth-btn" onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <>
              <button className="auth-btn" onClick={() => navigate('/login')}>Login</button>
              <button className="auth-btn" onClick={() => navigate('/signup')}>Sign Up</button>
            </>
          )}
        </div>
      </header>

      <div className="fc-main-content">
        <h1 className="fc-title">Identify Any Vehicle</h1>
        <p className="fc-description">Upload an image and we'll tell you what car it is.</p>

        <div className="fc-upload-wrapper">
          {previewUrl && (
            <div className="fc-preview-box">
              <img src={previewUrl} alt="preview" />
            </div>
          )}

          <div className="fc-upload-container">
            <label htmlFor="file-upload" className="fc-upload-btn">Choose Image</label>
            <input
              type="file"
              id="file-upload"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleImageUpload}
              style={{ display: 'none' }}
            />
            {previewUrl && (
              <button className="fc-find-btn" onClick={handleFindCar}>Find</button>
            )}
          </div>
        </div>


        {isLoading && (
          <div className="fc-loading">
            <div className="fc-spinner" />
          </div>
        )}

        {carData && !isLoading && (
          <div className="fc-car-results" ref={resultsSectionRef}>
            {carData.imageUrl && (
              <img src={carData.imageUrl} alt={carData.model} className="fc-car-image" />
            )}
            <div className="fc-car-info">
              <p><strong>Make:</strong> {carData.make}</p>
              <p><strong>Model:</strong> {carData.model}</p>
              <p><strong>Year:</strong> {carData.year}</p>
              <p><strong>Specs:</strong> {carData.specs}</p>
            </div>
          </div>
        )}
      </div>

      <div className="fc-empty-section" />
    </div>
  );
};

export default FindCarByImage;
