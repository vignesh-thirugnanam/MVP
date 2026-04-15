const UserProfileCard = ({ user }) => {
  return (
    <div className="card p-3">

      <div className="d-flex align-items-center mb-2">
        <img
          src={user.profileImageUrl || "/avatar.png"}
          className="rounded-circle me-3"
          width="60"
          height="60"
          alt="avatar"
        />

        <div>
          <h6 className="mb-0">
            {user.name} {user.emailVerified && "✅"}
          </h6>
          <small className="text-muted">
            📍 {user.area}, {user.city}
          </small>
        </div>
      </div>

      {user.bio && (
        <p className="text-muted small">
          “{user.bio}”
        </p>
      )}

      <div className="d-flex justify-content-between small">
        <span>🕒 Joined {new Date(user.createdAt).toLocaleDateString()}</span>
      </div>
    </div>
  );
};

export default UserProfileCard;