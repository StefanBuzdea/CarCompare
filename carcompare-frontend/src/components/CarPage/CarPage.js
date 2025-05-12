import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import './CarPage.css';
import logoCarCompare from '../../images/logoCarCompare.png';

const CarPage = () => {

    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState("");

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleSearch = (e) => {
        if (e.key === "Enter" && searchQuery.trim() !== "") {
            navigate(`/searchcars?query=${encodeURIComponent(searchQuery.trim())}`);
        }
    };

    const { id } = useParams();
    const [car, setCar] = useState(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [reviews, setReviews] = useState([]);
    const [userVotes, setUserVotes] = useState({});
    const [loggedInUserId, setLoggedInUserId] = useState(null);
    const [showReviewPopup, setShowReviewPopup] = useState(false);
    const [newReviewText, setNewReviewText] = useState("");
    const [editingReview, setEditingReview] = useState(null);
    const [editText, setEditText] = useState("");
    const [isAdmin, setIsAdmin] = useState(false);






    const fetchReviews = useCallback(() => {
        fetch(`http://localhost:8081/api/reviews/by-car/${id}`, { credentials: "include" })
            .then(res => res.json())
            .then(data => {
                const sortedReviews = data.sort((a, b) => b.upvotes - a.upvotes);
                setReviews(sortedReviews);
            })
            .catch(err => console.error("Error fetching reviews:", err));
    }, [id]);




    useEffect(() => {
        fetch(`http://localhost:8081/api/cars/${id}`)
            .then(response => response.json())
            .then(data => setCar(data))
            .catch(error => console.error("Error fetching car details:", error));

        fetch("http://localhost:8081/api/users/session-info", {
            credentials: "include"
        })
            .then(res => res.json())
            .then(data => {
                if (data.username && data.userId) {
                    setIsLoggedIn(true);
                    setLoggedInUserId(data.userId);

                    setIsAdmin(data.isAdmin === true);

                    // Dacă userul este logat, luăm voturile lui
                    fetch("http://localhost:8081/api/reviews/user-votes", {
                        credentials: "include"
                    })
                        .then(res => res.json())
                        .then(votes => {
                            const voteMap = {};
                            votes.forEach(v => {
                                voteMap[v.reviewId] = v.voteType;
                            });
                            setUserVotes(voteMap);
                        })
                        .catch(err => console.error("Error fetching user votes:", err));
                } else {
                    setIsLoggedIn(false);
                    setIsAdmin(false);
                }
            })
            .catch(err => console.error("Session check error:", err));


        fetchReviews();
    }, [id, fetchReviews]);

    const handleLogout = () => {
        fetch("http://localhost:8081/api/users/logout", {
            method: "POST",
            credentials: "include"
        }).then(() => {
            setIsLoggedIn(false);
            window.location.reload();
        });
    };

    if (!car) {
        return <p>Loading car details...</p>;
    }

    // Evită eroarea .split() pe undefined
    const imageUrls = car.imageUrls ? car.imageUrls.split(', ') : ["https://via.placeholder.com/200"];

    const nextImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % imageUrls.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex - 1 + imageUrls.length) % imageUrls.length);
    };


    const handleVote = (reviewId, voteType) => {
        if (!loggedInUserId) {
            alert("You must be logged in to vote.");
            return;
        }

        const existingVote = userVotes[reviewId];

        // Dacă userul a dat deja acel vot și apasă din nou, atunci îl ștergem
        if (existingVote === voteType) {
            fetch(`http://localhost:8081/api/reviews/unvote?reviewId=${reviewId}`, {
                method: "POST",
                credentials: "include"
            })
                .then(res => res.text())
                .then(response => {
                    if (response === "Vote removed") {
                        setUserVotes(prev => {
                            const updatedVotes = { ...prev };
                            delete updatedVotes[reviewId];
                            return updatedVotes;
                        });
                        fetchReviews();
                    }
                })
                .catch(err => console.error(err));
            return;
        }
        // Dacă nu a votat sau schimbă votul
        fetch(`http://localhost:8081/api/reviews/vote?reviewId=${reviewId}&voteType=${voteType}`, {
            method: "POST",
            credentials: "include"
        })
            .then(res => res.text())
            .then(response => {
                if (response === "Vote registered") {
                    setUserVotes(prev => ({ ...prev, [reviewId]: voteType }));
                    fetchReviews();
                }
            })
            .catch(err => console.error(err));
    };

    const startEditReview = (review) => {
        setEditingReview(review);
        setEditText(review.review);
    };

    const saveEditedReview = () => {
        fetch("http://localhost:8081/api/reviews/edit", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({
                reviewId: editingReview.id,
                newText: editText
            })
        })
            .then(res => res.text())
            .then(msg => {
                if (msg === "Review updated") {
                    setEditingReview(null);
                    setEditText("");
                    fetchReviews();
                } else {
                    alert(msg);
                }
            })
            .catch(err => console.error(err));
    };

    const deleteReview = (reviewId) => {
        if (!window.confirm("Are you sure you want to delete this review?")) return;

        fetch(`http://localhost:8081/api/reviews/delete/${reviewId}`, {
            method: "DELETE",
            credentials: "include"
        })
            .then(res => res.text())
            .then(msg => {
                if (msg === "Review deleted") {
                    fetchReviews();
                } else {
                    alert(msg);
                }
            })
            .catch(err => console.error(err));
    };



    return (
        <div className="car-page">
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

            <main className="car-page-main">
                <div className="cp-car-content">
                    <div className="cp-car-images-section">
                        <div className="cp-image-container">
                            <button className="cp-arrow cp-left" onClick={prevImage}>{"<"}</button>
                            <img
                                src={imageUrls[currentImageIndex]}
                                alt={`${car.brand} ${car.model}`}
                                className="cp-car-image"
                            />
                            <button className="cp-arrow cp-right" onClick={nextImage}>{">"}</button>
                        </div>
                        <div className="cp-title-button-container">
                            <h2>{car.model}</h2>
                            <button
                                className="cp-compare-btn"
                                onClick={() =>
                                    navigate("/comparecars", {
                                        state: {
                                            brand: car.brand,
                                            model: car.model,
                                            year: car.productionYears?.split(",")[0]?.trim() || ""
                                        }
                                    })
                                }
                            >
                                Compare With Another Car
                            </button>


                        </div>

                        {isAdmin && (
                                <button
                                    className="cp-delete-car-btn"
                                    onClick={() => {
                                        const confirmDelete = window.confirm("Are you sure you want to delete this car permanently?");
                                        if (confirmDelete) {
                                            fetch(`http://localhost:8081/api/cars/delete/${id}`, {
                                                method: "DELETE",
                                                credentials: "include",
                                            })
                                                .then(res => res.text())
                                                .then(msg => {
                                                    alert(msg);
                                                    window.location.href = "/"; // redirecționează la homepage
                                                })
                                                .catch(err => console.error("Delete car error:", err));
                                        }
                                    }}
                                >
                                    Delete Car
                                </button>
                            )}
                    </div>

                    <div className="cp-car-info-section">
                        <div className="cp-car-specs">
                            <h3>Specifications</h3>
                            <table className="cp-specs-table">
                                <tbody>
                                    <tr><th>Engine</th><td>{car.engineSpecsTitle || "N/A"}</td></tr>
                                    <tr><th>Cylinders</th><td>{car.cylinders || "N/A"}</td></tr>
                                    <tr><th>Displacement</th><td>{car.displacement || "N/A"}</td></tr>
                                    <tr><th>Power</th><td>{car.power || "N/A"}</td></tr>
                                    <tr><th>Torque</th><td>{car.torque || "N/A"}</td></tr>
                                    <tr><th>Fuel Type</th><td>{car.fuel || "N/A"}</td></tr>
                                    <tr><th>Top Speed</th><td>{car.topSpeed || "N/A"}</td></tr>
                                    <tr><th>Weight</th><td>{car.unladenWeight || "N/A"}</td></tr>
                                    <tr><th>Length</th><td>{car.length || "N/A"}</td></tr>
                                    <tr><th>Width</th><td>{car.width || "N/A"}</td></tr>
                                    <tr><th>Height</th><td>{car.height || "N/A"}</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                <section className="cp-user-reviews">
                    <h3>User Reviews</h3>
                    {isLoggedIn && (
                        <button
                            className="cp-add-review-btn"
                            onClick={() => setShowReviewPopup(true)}
                        >
                            + Add Review
                        </button>
                    )}

                    {reviews.length === 0 ? (
                        <p className="cp-no-reviews">No reviews yet for this car.</p>
                    ) : (
                        <div className="cp-reviews">
                            {reviews.map((review) => (
                                <div key={review.id} className="cp-review">

                                    {isAdmin && (
                                        <button
                                            className="cp-admin-delete-review"
                                            onClick={() => {
                                                if (window.confirm("Are you sure you want to delete this review?")) {
                                                    fetch(`http://localhost:8081/api/reviews/delete/${review.id}`, {
                                                        method: "DELETE",
                                                        credentials: "include"
                                                    })
                                                        .then(res => res.text())
                                                        .then(msg => {
                                                            if (msg === "Review deleted") {
                                                                fetchReviews();
                                                            } else {
                                                                alert("Failed to delete review.");
                                                            }
                                                        });
                                                }
                                            }}
                                            title="Delete this review"
                                        >
                                            Delete
                                        </button>
                                    )}


                                    <div className="cp-review-header">
                                        <strong>{review.username}</strong>
                                        <span className="cp-review-date">{new Date(review.createdAt).toLocaleString()}</span>
                                    </div>
                                    <p className="cp-review-text">{review.review}</p>
                                    <div className="cp-review-footer">
                                        <div className="cp-review-votes">
                                            <div
                                                className={`cp-vote-box ${userVotes[review.id] === 'upvote' ? 'voted' : ''}`}
                                                onClick={() => handleVote(review.id, 'upvote')}
                                                title="Like"
                                            >
                                                👍 {review.upvotes}
                                            </div>
                                            <div
                                                className={`cp-vote-box ${userVotes[review.id] === 'downvote' ? 'voted' : ''}`}
                                                onClick={() => handleVote(review.id, 'downvote')}
                                                title="Dislike"
                                            >
                                                👎 {review.downvotes}
                                            </div>
                                        </div>

                                        {loggedInUserId === review.userId && (
                                            <div className="cp-review-actions">
                                                <button className="cp-review-edit" onClick={() => startEditReview(review)}>Edit</button>
                                                <button className="cp-review-delete" onClick={() => deleteReview(review.id)}>Remove</button>
                                            </div>
                                        )}
                                    </div>

                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {showReviewPopup && (
                    <div className="cp-review-popup-overlay">
                        <div className="cp-review-popup">
                            <button className="cp-popup-close" onClick={() => setShowReviewPopup(false)}>✖</button>
                            <h4>Tell Us Your Opinion</h4>
                            <textarea
                                className="cp-review-input"
                                placeholder="Write your review here..."
                                value={newReviewText}
                                onChange={(e) => setNewReviewText(e.target.value)}
                            />
                            <button
                                className="cp-review-submit"
                                onClick={() => {
                                    if (newReviewText.trim() === "") {
                                        alert("Review cannot be empty.");
                                        return;
                                    }
                                    fetch("http://localhost:8081/api/reviews/add", {
                                        method: "POST",
                                        headers: {
                                            "Content-Type": "application/json",
                                        },
                                        credentials: "include",
                                        body: JSON.stringify({
                                            carId: id,
                                            review: newReviewText
                                        })
                                    })
                                        .then(res => res.text())
                                        .then(msg => {
                                            if (msg === "Review added successfully") {
                                                setNewReviewText("");
                                                setShowReviewPopup(false);
                                                fetchReviews();
                                            } else {
                                                alert(msg);
                                            }
                                        })
                                        .catch(err => console.error(err));
                                }}
                            >
                                Post
                            </button>
                        </div>
                    </div>
                )}

                {editingReview && (
                    <div className="cp-review-popup-overlay">
                        <div className="cp-review-popup">
                            <button className="cp-popup-close" onClick={() => setEditingReview(null)}>✖</button>
                            <h4>Edit Your Review</h4>
                            <textarea
                                className="cp-review-input"
                                value={editText}
                                onChange={(e) => setEditText(e.target.value)}
                            />
                            <button className="cp-review-submit" onClick={saveEditedReview}>Save</button>
                        </div>
                    </div>
                )}


            </main>
        </div>
    );
};

export default CarPage;
