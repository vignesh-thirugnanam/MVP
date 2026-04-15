const CreateRequestModal = ({
  requestData,
  handleChange,
  handleSubmitRequest,
  loading,
  error
}) => {
  return (
    <div className="modal fade" id="requestModal" tabIndex="-1">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Create Help Request</h5>
            <button className="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div className="modal-body">
            <form onSubmit={handleSubmitRequest}>
              <div className="mb-3">
                <label className="form-label">Category</label>
                <select
                  className="form-select"
                  name="category"
                  value={requestData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select category</option>
                  <option value="GROCERY">Grocery</option>
                  <option value="MEDICAL">Medical</option>
                  <option value="TRANSPORT">Transport</option>
                  <option value="HOUSEHOLD">Household</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Location</label>
                <input
                  className="form-control"
                  name="location"
                  value={requestData.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Urgency</label>
                <select
                  className="form-select"
                  name="urgency"
                  value={requestData.urgency}
                  onChange={handleChange}
                >
                  <option value="LOW">Low</option>
                  <option value="NORMAL">Normal</option>
                  <option value="HIGH">High</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  name="description"
                  rows="3"
                  value={requestData.description}
                  onChange={handleChange}
                  required
                />
              </div>

              {error && <p className="text-danger text-center">{error}</p>}

              <button className="btn btn-primary w-100" disabled={loading}>
                {loading ? "Submitting..." : "Submit Request"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateRequestModal;