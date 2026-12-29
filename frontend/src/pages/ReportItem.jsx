import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ItemForm from '../components/ItemForm';
import { createItem } from '../services/item.service';

function ReportItem() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const submit = async (payload) => {
    setSubmitting(true);
    setError('');
    setSuccess('');
    try {
      await createItem(payload);
      setSuccess('Item report submitted successfully.');
      setTimeout(() => navigate('/browse'), 500);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page">
      <div className="page-heading"><div><p className="eyebrow">New report</p><h1>Report an Item</h1></div></div>
      {error && <div className="alert error">{error}</div>}
      {success && <div className="alert success">{success}</div>}
      <ItemForm onSubmit={submit} submitting={submitting} />
    </main>
  );
}

export default ReportItem;
