import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const StudentDashboard = () => {
    const [course, setCourse] = useState('');
    const [studentData, setStudentData] = useState(null);
    const navigate = useNavigate();

    const fetchStudentData = async () => {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user) { navigate('/'); return; }
        try {
            const res = await axios.get(`http://localhost:8080/api/applications`);
            const currentStudent = res.data.find(s => s.id === user.id);
            setStudentData(currentStudent);
        } catch (err) { console.error(err); }
    };

    useEffect(() => { fetchStudentData(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`http://localhost:8080/api/applications/apply/${studentData.id}`, { course });
            alert("Application submitted!");
            fetchStudentData();
        } catch (err) { alert("Error submitting"); }
    };

    return (
        <div className="container mt-5">
            <div className="d-flex justify-content-between align-items-center mb-5 animate-slide">
                <h2 className="fw-bold">Welcome, <span className="text-primary">{studentData?.name}</span></h2>
                <button className="btn btn-outline-danger rounded-pill px-4" onClick={() => { localStorage.clear(); navigate('/'); }}>
                    Logout
                </button>
            </div>

            <div className="card shadow-sm border-0 p-4 mx-auto" style={{ maxWidth: '550px' }}>
                <h4 className="text-center mb-4">Admission Status</h4>

                {studentData?.course ? (
                    <div className="text-center py-3">
                        <div className="alert alert-light border shadow-sm mb-4">
                            <small className="text-muted d-block">Registered Course</small>
                            <span className="h5">{studentData.course}</span>
                        </div>
                        
                        <h6 className="mb-3">Application Status:</h6>
                        <span className={`badge rounded-pill p-3 px-4 fs-6 badge-pulse ${
                            studentData.status === 'APPROVED' ? 'bg-success' : 
                            studentData.status === 'REJECTED' ? 'bg-danger' : 'bg-primary'
                        }`}>
                            {studentData.status}
                        </span>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label className="form-label fw-bold">Choose your path</label>
                            <select className="form-select form-select-lg" onChange={(e) => setCourse(e.target.value)} required>
                                <option value="">Select a Course...</option>
                                <option value="Java Full Stack">Java Full Stack</option>
                                <option value="Python Data Science">Python Data Science</option>
                                <option value="MERN Stack">MERN Stack</option>
                            </select>
                        </div>
                        <button type="submit" className="btn btn-primary btn-lg w-100 rounded-3 shadow">
                            Submit Application
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default StudentDashboard;