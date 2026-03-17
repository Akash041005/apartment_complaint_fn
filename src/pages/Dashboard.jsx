import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ComplaintForm from '../components/ComplaintForm';
import { getCurrentUser, logout, getComplaints, isAuthenticated } from '../services/api';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/login');
      return;
    }

    const currentUser = getCurrentUser();
    setUser(currentUser);

    loadComplaints();
  }, [navigate]);

  const loadComplaints = async () => {
    try {
      const data = await getComplaints();
      setComplaints(data);
    } catch (err) {
      console.error('Failed to load complaints');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleComplaintsUpdated = (updatedComplaints) => {
    setComplaints(updatedComplaints);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="container">
      <div className="dashboard-header">
        <div className="user-info">
          <span className="user-name">{user?.name}</span>
          <span className="user-apartment">Apartment: {user?.apartmentId}</span>
        </div>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>

      <h2>Submit a Complaint</h2>
      <ComplaintForm onComplaintSubmitted={handleComplaintsUpdated} />

      <div className="complaints-list">
        <h3>Your Complaints ({complaints.length})</h3>
        
        {complaints.length === 0 ? (
          <p className="no-complaints">No complaints submitted yet</p>
        ) : (
          complaints.map((complaint) => (
            <div key={complaint._id} className="complaint-item">
              <p className="complaint-text">{complaint.complaintText}</p>
              <div className="complaint-meta">
                <span className={`status ${complaint.status}`}>
                  {complaint.status.replace('_', ' ')}
                </span>
                <span>{formatDate(complaint.createdAt)}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
