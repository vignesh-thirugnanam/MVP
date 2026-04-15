const OfferHelpModal = ({ offerData, handleOfferChange, handleSubmitOffer }) => {
  return (
    <div className="modal fade" id="offerModal" tabIndex="-1">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Offer Help</h5>
            <button className="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div className="modal-body">
            <form onSubmit={handleSubmitOffer}>
              <div className="mb-3">
                <label className="form-label">Category</label>
                <select
                  className="form-select"
                  name="category"
                  value={offerData.category}
                  onChange={handleOfferChange}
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
                  value={offerData.location}
                  onChange={handleOfferChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  name="description"
                  rows="3"
                  value={offerData.description}
                  onChange={handleOfferChange}
                  required
                />
              </div>

              <button className="btn btn-success w-100">Submit Offer</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferHelpModal;