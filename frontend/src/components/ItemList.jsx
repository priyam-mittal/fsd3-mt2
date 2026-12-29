import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

function ItemList({ items, onDelete }) {
  if (!items.length) return <div className="empty-state">No item reports found.</div>;

  return (
    <div className="item-grid">
      {items.map((item) => (
        <article className="item-card" key={item._id}>
          <div className="card-top">
            <span className={`report-type ${item.reportType.toLowerCase()}`}>{item.reportType}</span>
            <StatusBadge status={item.status} />
          </div>
          <h3>{item.itemName}</h3>
          <p className="category">{item.category}</p>
          <p>{item.description}</p>
          <p className="location">Location: {item.location}</p>
          <div className="card-actions">
            <Link className="secondary-button" to={`/items/${item._id}`}>View Details</Link>
            <button className="danger-button" onClick={() => onDelete(item._id)}>Delete</button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ItemList;
