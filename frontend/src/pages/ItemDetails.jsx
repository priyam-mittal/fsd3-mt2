import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import { getItem, updateItem, deleteItem } from '../services/item.service';

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getItem(id).then(setItem).catch((err) => setError(err.message));
  }, [id]);

  const changeStatus = async (status) => {
    try {
      setItem(await updateItem(id, { status }));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this item report?')) return;
    await deleteItem(id);
    navigate('/browse');
  };

  if (error) return <main className="page"><div className="alert error">{error}</div></main>;
  if (!item) return <main className="page"><p>Loading item details...</p></main>;

  return (
    <main className="page">
      <div className="details-card">
        <div className="details-header"><div><p className="eyebrow">{item.category}</p><h1>{item.itemName}</h1></div><StatusBadge status={item.status} /></div>
        <dl className="details-grid">
          <div><dt>Report Type</dt><dd>{item.reportType}</dd></div>
          <div><dt>Location</dt><dd>{item.location}</dd></div>
          <div><dt>Report Date</dt><dd>{new Date(item.reportDate).toLocaleDateString()}</dd></div>
          <div><dt>Student Name</dt><dd>{item.studentName}</dd></div>
          <div><dt>Roll Number</dt><dd>{item.rollNumber}</dd></div>
          <div><dt>Contact Email</dt><dd>{item.contactEmail}</dd></div>
        </dl>
        <div className="description-block"><h3>Description</h3><p>{item.description}</p></div>
        <div className="status-actions">
          <button onClick={() => changeStatus('Claimed')} disabled={item.status === 'Claimed'}>Mark Claimed</button>
          <button className="primary-button" onClick={() => changeStatus('Returned')} disabled={item.status === 'Returned'}>Mark Returned</button>
          <button className="danger-button" onClick={handleDelete}>Delete Report</button>
        </div>
      </div>
    </main>
  );
}

export default ItemDetails;
