import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    // Unified navigation handler with error logging
    const goTo = (path) => {
        console.log("Attempting to navigate to:", path);
        navigate(path);
    };

    return (
        <div className="container-fluid p-0 animate-fadeIn">
            {/* HERO SECTION */}
            <section className="container py-5 mt-5">
                <div className="row align-items-center">
                    <div className="col-lg-6 mb-5 mb-lg-0">
                        <h1 className="display-3 fw-bold mb-4">
                            Shape Your Future <br />
                            <span className="text-primary">With SMS Portal</span>
                        </h1>
                        <p className="lead text-muted mb-5" style={{ fontSize: '1.2rem' }}>
                            Manage your academic journey with our streamlined Student Management System. 
                            Apply for courses, track your status, and excel in your studies.
                        </p>
                        
                        {/* THE BUTTONS - Ensure these paths match App.js exactly */}
                        <div className="d-flex gap-3 mt-4" style={{ position: 'relative', zIndex: 10 }}>
                            <button 
                                className="btn btn-primary btn-lg px-5 rounded-pill shadow btn-interactive"
                                onClick={() => goTo('/register')}
                            >
                                Get Started
                            </button>
                            <button 
                                className="btn btn-outline-dark btn-lg px-5 rounded-pill btn-interactive"
                                onClick={() => goTo('/login')} 
                            >
                                Login
                            </button>
                        </div>
                    </div>
                    
                    <div className="col-lg-6 text-center">
                        <div className="floating">
                            <img 
                                src="https://cdni.iconscout.com/illustration/premium/thumb/student-graduating-from-university-5381395-4500171.png" 
                                alt="Education Illustration" 
                                className="img-fluid"
                                style={{ maxHeight: '450px' }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* FEATURES SECTION WITH GLASS EFFECT */}
            <section className="py-5 bg-light mt-5">
                <div className="container">
                    <div className="row g-4 text-center">
                        <div className="col-md-4">
                            <div className="card glass-card h-100 p-4 border-0 shadow-sm">
                                <div className="fs-1 mb-3">🎓</div>
                                <h5 className="fw-bold">Easy Enrollment</h5>
                                <p className="small text-muted">Apply to your favorite courses in just one click.</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="card glass-card h-100 p-4 border-0 shadow-sm">
                                <div className="fs-1 mb-3">⏱️</div>
                                <h5 className="fw-bold">Real-time Status</h5>
                                <p className="small text-muted">Track your admission status from pending to approved instantly.</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="card glass-card h-100 p-4 border-0 shadow-sm">
                                <div className="fs-1 mb-3">🛡️</div>
                                <h5 className="fw-bold">Secure Portal</h5>
                                <p className="small text-muted">Your data is protected with industry-standard encryption.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;