import { useState } from 'react';
import { submitComplaint, getComplaints } from '../services/api';

const ComplaintForm = ({ onComplaintSubmitted }) => {
  const [complaintText, setComplaintText] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!complaintText.trim()) return;

    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      await submitComplaint(complaintText);
      setMessage({ type: 'success', text: 'Complaint submitted successfully!' });
      setComplaintText('');
      const complaints = await getComplaints();
      if (onComplaintSubmitted) {
        onComplaintSubmitted(complaints);
      }
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to submit complaint' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {message.text && (
        <div className={message.type}>{message.text}</div>
      )}

      <div className="form-group">
        <label>Describe Your Complaint</label>
        <textarea
          value={complaintText}
          onChange={(e) => setComplaintText(e.target.value)}
          placeholder="Please describe your complaint in detail..."
          required
        />
      </div>

      <button type="submit" disabled={loading || !complaintText.trim()}>
        {loading ? 'Submitting...' : 'Submit Complaint'}
      </button>
    </form>
  );
};

export default ComplaintForm;
