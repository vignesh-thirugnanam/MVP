const ProfileModal = ({ user }) => {
  if (!user) return null;

  return (
    <div className="modal fade" id="profileModal">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content p-3">

          <UserProfileCard user={user} />

          <div className="mt-3">
            <button className="btn btn-outline-danger btn-sm">
              🚩 Report User
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProfileModal;