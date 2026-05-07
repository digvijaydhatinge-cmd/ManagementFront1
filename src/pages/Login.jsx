import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="container py-5 animate-fadeIn">
            <div className="row align-items-center" style={{ minHeight: '80vh' }}>
                <div className="col-lg-6">
                    <h1 className="display-3 fw-bold mb-4">Shape Your Future</h1>
                    <div className="d-flex gap-3" style={{ position: 'relative', zIndex: 10 }}>
                        <button 
                            className="btn btn-primary btn-lg px-5 rounded-pill"
                            onClick={() => navigate('/register')}
                        >
                            Get Started
                        </button>
                        
                        {/* THIS IS THE ONLY CHANGE NEEDED IN HOME */}
                        <button 
                            className="btn btn-outline-dark btn-lg px-5 rounded-pill"
                            onClick={() => navigate('/login')} 
                        >
                            Login
                        </button>
                    </div>
                </div>
                {/* ... rest of your code ... */}
            </div>
        </div>
    );
};

export default Home;