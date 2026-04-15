const CommunityDetailsModal = ({ request, getUrgencyBadgeClass }) => {
  if (!request) return null;

  return (
    <div className="modal fade" id="communityDetailsModal" tabIndex="-1">
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Community Request Details</h5>
            <button className="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div className="modal-body">
            <h6>
              {request.category}{" "}
              <span className={`badge ${getUrgencyBadgeClass(request.urgency)}`}>
                {request.urgency}
              </span>
            </h6>

            <p>{request.description}</p>

            <ul className="list-group">
              <li className="list-group-item">
                📍 <strong>Location:</strong> {request.location}
              </li>
              <li className="list-group-item">
                👤 <strong>Posted by:</strong> {request.createdBy}
              </li>
              <li className="list-group-item">
                🕒 <strong>Created at:</strong>{" "}
                {new Date(request.createdAt).toLocaleString()}
              </li>
              <li className="list-group-item">
                📌 <strong>Status:</strong> {request.status}
              </li>
            </ul>
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" data-bs-dismiss="modal">
              Close
            </button><button
  className="btn btn-primary"
  onClick={() => {
    const modal = window.bootstrap.Modal.getOrCreateInstance(
      document.getElementById("respondModal")
    );
    modal.show();
  }}
>
  Respond
</button>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityDetailsModal;
