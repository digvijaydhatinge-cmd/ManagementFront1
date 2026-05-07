import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const [students, setStudents] = useState([]);
    const navigate = useNavigate();

    // 1. Fetch data and check for Admin permissions
    const fetchStudents = async () => {
        try {
            const res = await axios.get("http://localhost:8080/api/applications");
            setStudents(res.data);
        } catch (err) {
            console.error("Error fetching data", err);
        }
    };

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));
        
        // Security: If no user or role is not ADMIN, kick them to Home
        if (!user || user.role !== 'ADMIN') {
            navigate('/'); // Redirect to Home if not authorized
        } else {
            fetchStudents();
        }
    }, [navigate]);

    // 2. Handle Logout (Redirects to Home)
    const handleLogout = () => {
        localStorage.removeItem("user"); // Clear user session
        navigate('/'); // Redirect to Home Page
    };

    // 3. Approve/Reject Logic
    const updateStatus = async (id, newStatus) => {
        try {
            await axios.put(`http://localhost:8080/api/applications/status/${id}`, {
                status: newStatus
            });
            fetchStudents(); 
        } catch (err) {
            alert("Update failed");
        }
    };

    return (
        <div className="container mt-4">
            {/* Header with Logout Button */}
            <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
                <h2 className="fw-bold">Admin Portal</h2>
                <button 
                    className="btn btn-danger px-4 shadow-sm" 
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </div>

            {/* Table Section */}
            <div className="card shadow-sm border-0">
                <div className="card-body p-0">
                    <table className="table table-striped table-hover mb-0">
                        <thead className="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Course</th>
                                <th>Status</th>
                                <th className="text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.map((s) => (
                                <tr key={s.id} className="align-middle">
                                    <td>{s.id}</td>
                                    <td>{s.name}</td>
                                    <td>{s.email}</td>
                                    <td>{s.course || 'N/A'}</td>
                                    <td>
                                        <span className={`badge ${
                                            s.status === 'APPROVED' ? 'bg-success' : 
                                            s.status === 'REJECTED' ? 'bg-danger' : 'bg-warning text-dark'
                                        }`}>
                                            {s.status}
                                        </span>
                                    </td>
                                    <td className="text-center">
                                        <button 
                                            className="btn btn-success btn-sm me-2"
                                            onClick={() => updateStatus(s.id, 'APPROVED')}
                                            disabled={s.status === 'APPROVED'}
                                        >
                                            Approve
                                        </button>
                                        <button 
                                            className="btn btn-danger btn-sm"
                                            onClick={() => updateStatus(s.id, 'REJECTED')}
                                            disabled={s.status === 'REJECTED'}
                                        >
                                            Reject
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;