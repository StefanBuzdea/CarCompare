import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage/HomePage';
import LoginPage from './components/LoginPage/LoginPage';
import SignUpPage from './components/SignupPage/SignupPage';
import ForgotPassword from './components/ForgotPassword/ForgotPassword';
import ResetPassword from './components/ResetPassword/ResetPassword';
import ContactPage from './components/ContactPage/ContactPage';
import CarPage from './components/CarPage/CarPage';
import SearchCars from './components/SearchCars/SearchCars';
import ComparePage from './components/ComparePage/ComparePage';
import FindCarByImage from './components/FindCarByImage/FindCarByImage';
import AdminPage from './components/AdminPage/AdminPage';
import FinishedCompare from './components/FinishedCompare/FinishedCompare';

const App = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignUpPage />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/carpage/:id" element={<CarPage />} />
                <Route path="/searchcars" element={<SearchCars />} />
                <Route path="/comparecars" element={<ComparePage />} />
                <Route path="/findcarbyimage" element={<FindCarByImage />} />
                <Route path="/adminpage" element={<AdminPage />} />
                <Route path="/finishedcompare" element={<FinishedCompare />} />

            </Routes>
        </Router>
    );
};

export default App;
