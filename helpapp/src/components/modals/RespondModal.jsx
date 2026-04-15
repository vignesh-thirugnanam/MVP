const RespondModal = ({ request, onSubmit }) => {
  if (!request) return null;

  return (
    <div className="modal fade" id="respondModal" tabIndex="-1">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">
              Respond to {request.createdBy}
            </h5>
            <button
              className="btn-close"
              data-bs-dismiss="modal"
            ></button>
          </div>

          <div className="modal-body">
            <textarea
              className="form-control"
              rows="4"
              placeholder="Write how you can help..."
              onChange={(e) => onSubmit.setMessage(e.target.value)}
            />
          </div>

          <div className="modal-footer">
            <button
              className="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              Cancel
            </button>
            <button
              className="btn btn-primary"
              onClick={onSubmit.send}
            >
              Send Response
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default RespondModal;