import { useState, useEffect } from "react";
import CreateRequestModal from "./modals/CreateRequestModal";
import OfferHelpModal from "./modals/OfferHelpModal";
import CommunityDetailsModal from "./modals/CommunityDetailsModal";
import "./Dashboard.css";
import RespondModal from "./modals/RespondModal";

const Dashboard = () => {

  const [responses, setResponses] = useState([]);
  const [selectedUserProfile, setSelectedUserProfile] = useState(null);
  const [myResponseFeedback, setMyResponseFeedback] = useState([]);
  const [responseRequest, setResponseRequest] = useState(null);
  const [responseCount, setResponseCount] = useState(0);
  const [responseMessage, setResponseMessage] = useState("");
  const [myProfile, setMyProfile] = useState(null);
  const [profileUser, setProfileUser] = useState(null);
  const [communityOffers, setCommunityOffers] = useState([]);
  

  const [activeFeed, setActiveFeed] = useState("MY");
  const [users, setUsers] = useState([]);
  const [inboxResponses, setInboxResponses] = useState([]);
  const [communityRequests, setCommunityRequests] = useState([]);
  const [selectedCommunityRequest, setSelectedCommunityRequest] = useState(null);
  const openUserProfile = async (userId) => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `http://localhost:8080/api/profile/${userId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (!res.ok) {
      alert("Failed to load profile");
      return;
    }

    const data = await res.json();
    setSelectedUserProfile(data);

    const modalEl = document.getElementById("userProfileModal");
    window.bootstrap.Modal.getOrCreateInstance(modalEl).show();

  } catch (err) {
    console.error(err);
    alert("Something went wrong");
  }
};


const fetchCommunityOffers = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(
      "http://localhost:8080/api/offers/community",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (res.ok) {
      const data = await res.json();
      setCommunityOffers(data);
    }
  } catch (err) {
    console.error("Failed to load community offers", err);
  }
};

  const [offerData, setOfferData] = useState({
    category: "",
    location: "",
    description: ""
  });
  useEffect(() => {
  const modalEl = document.getElementById("profileModal");
  if (modalEl && window.bootstrap) {
    window.profileModalInstance =
      window.bootstrap.Modal.getOrCreateInstance(modalEl);
  }
}, []);

const fetchMyResponseFeedback = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch(
    "http://localhost:8080/api/notifications/responses/my",
    {
      headers: { Authorization: `Bearer ${token}` }
    }
  );

  if (res.ok) {
    const data = await res.json();
    setMyResponseFeedback(data);
  }
};
  useEffect(() => {
  if (activeFeed === "MY_RESPONSES") {
    fetchMyResponseFeedback();
  }
}, [activeFeed]);

  const [requestData, setRequestData] = useState({
    category: "",
    location: "",
    urgency: "NORMAL",
    description: ""
  });
  const handleAccept = async (responseId) => {
  const token = localStorage.getItem("token");

  const res = await fetch(
    `http://localhost:8080/api/requests/responses/${responseId}/accept`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!res.ok) {
    alert("Failed to accept response ❌");
    return;
  }

  alert("Response accepted ✅");

  // refresh UI
  fetchInboxResponses();
};

const viewProfile = async (userId) => {
  const token = localStorage.getItem("token");

  const res = await fetch(
    `http://localhost:8080/api/users/${userId}`,
    {
      headers: { Authorization: `Bearer ${token}` }
    }
  );

  if (!res.ok) {
    alert("Failed to load profile");
    return;
  }

  const data = await res.json();
  setProfileUser(data);

  window.profileModalInstance.show();
};

  const [myRequests, setMyRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMyProfile = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch(
    "http://localhost:8080/api/profile", // adjust if your endpoint is /users/me
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (res.ok) {
    const data = await res.json();
    setMyProfile(data);
  }
};
useEffect(() => {
  if (activeFeed === "PROFILE") {
    fetchMyProfile();
  }
}, [activeFeed]);


  /* ================= RESPONSES ================= */
  const fetchInboxResponses = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch(
    "http://localhost:8080/api/requests/inbox",
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  const data = await res.json();
  setInboxResponses(data);
};
const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;

  return {
    Authorization: `Bearer ${token}`
  };
};
const handleReject = async (responseId) => {
  const headers = getAuthHeaders();
  if (!headers) return;

  const res = await fetch(
    `http://localhost:8080/api/requests/responses/${responseId}/reject`,
    {
      method: "POST",
      headers
    }
  );

  if (!res.ok) {
    alert("Failed to reject response ❌");
    return;
  }

  alert("Response rejected ❌");

  // ✅ PENDING-only inbox removes it automatically
  fetchInboxResponses();
  fetchResponseNotifications();
};




 const fetchResponses = async (request) => {
  const token = localStorage.getItem("token");

  const res = await fetch(
    `http://localhost:8080/api/requests/${request.id}/responses`,
    {
      headers: { Authorization: `Bearer ${token}` }
    }
  );

  const data = await res.json();
  setResponses(data);
  setResponseRequest(request);

  fetchResponseNotifications(); // ✅ clear badge

  const modal = window.bootstrap.Modal.getOrCreateInstance(
    document.getElementById("responsesModal")
  );
  modal.show();
};

  const fetchResponseNotifications = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch(
      "http://localhost:8080/api/notifications/responses/count",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (res.ok) {
      const count = await res.json();
      setResponseCount(count);
    }
  };

  const sendResponse = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch(
    `http://localhost:8080/api/requests/${selectedCommunityRequest.id}/respond`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ message: responseMessage })
    }
  );

  if (!res.ok) {
    alert("Failed to send response ❌");
    return;
  }

  alert("Response sent ✅");

  // ✅ IMPORTANT
  fetchResponseNotifications(); // update badge
  fetchInboxResponses();        // update responses tab

  const modal = window.bootstrap.Modal.getOrCreateInstance(
    document.getElementById("respondModal")
  );
  modal.hide();

  setResponseMessage("");
};
useEffect(() => {
  const interval = setInterval(() => {
    fetchResponseNotifications();
  }, 5000); // 5 seconds

  return () => clearInterval(interval);
}, []);

useEffect(() => {
  if (activeFeed === "RESPONSES") {
    fetchInboxResponses();
  }
}, [activeFeed]);
  /* ================= HELPERS ================= */

  const getUrgencyBadgeClass = (urgency) => {
    switch (urgency) {
      case "HIGH":
        return "bg-danger";
      case "NORMAL":
        return "bg-primary";
      case "LOW":
        return "bg-success";
      default:
        return "bg-secondary";
    }
  };

  /* ================= HANDLERS ================= */

  const handleCommunityItemClick = (request) => {
    setSelectedCommunityRequest(request);

    const modalEl = document.getElementById("communityDetailsModal");
    const modal = window.bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.show();
  };

  const handleDeleteRequest = async (requestId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this request?"
    );
    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        `http://localhost:8080/api/requests/${requestId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (!res.ok) {
        throw new Error("Failed to delete request");
      }

      setMyRequests((prev) =>
        prev.filter((req) => req.id !== requestId)
      );

    } catch {
      alert("Could not delete the request");
    }
  };

  const handleOfferChange = (e) => {
    setOfferData({
      ...offerData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmitOffer = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:8080/api/offers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(offerData)
      });

      if (!res.ok) {
        throw new Error("Failed to create offer");
      }

      const modalEl = document.getElementById("offerModal");
      const modal = window.bootstrap.Modal.getOrCreateInstance(modalEl);
      modal.hide();

      setOfferData({
        category: "",
        location: "",
        description: ""
      });

      alert("Help offer created ✅");

    } catch {
      alert("Something went wrong");
    }
  };

  /* ================= FETCHERS ================= */

  const fetchCommunityRequests = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:8080/api/requests", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await res.json();
      setCommunityRequests(data);

    } catch (err) {
      console.error(err);
    }
  };

  const fetchMyRequests = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:8080/api/requests/my", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await res.json();
      setMyRequests(data);

    } catch (err) {
      console.error(err);
    }
  };

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:8080/api/users", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await res.json();
      setUsers(data);

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMyRequests();
    fetchCommunityRequests();
     fetchCommunityOffers();
    fetchUsers();
    fetchResponseNotifications();
  }, []);

  /* ================= FORM ================= */

  const handleChange = (e) => {
    setRequestData({
      ...requestData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmitRequest = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:8080/api/requests",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(requestData)
        }
      );

      const modalEl = document.getElementById("requestModal");
      window.bootstrap.Modal.getOrCreateInstance(modalEl).hide();

      setRequestData({
        category: "",
        location: "",
        urgency: "NORMAL",
        description: ""
      });

      alert("Help request created successfully ✅");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* UI REMAINS THE SAME — ONLY FORMATTING */}
      {/* (Your JSX render tree continues unchanged) */}
      <div className="dashboard-layout">
      {/* ===== LEFT SIDEBAR ===== */}
      <div className="dashboard-sidebar">
        <div className="dashboard-logo">LocalHelp</div>

        <div
  className={`sidebar-item ${activeFeed === "PROFILE" ? "active" : ""}`}
  onClick={() => setActiveFeed("PROFILE")}
>
  👤 My Profile
</div>

        <div
          className={`sidebar-item ${activeFeed === "COMMUNITY" ? "active" : ""}`}
          onClick={() => setActiveFeed("COMMUNITY")}
        >
          🌍 Community
        </div>
        <div
  className={`sidebar-item ${activeFeed === "MY" ? "active" : ""}`}
  onClick={() => {
    setActiveFeed("MY");
    setResponseCount(0); // optional: clear badge on open
  }}
>
  👤 My Requests
  {responseCount > 0 && (
    <span className="badge bg-danger ms-2">
      {responseCount}
    </span>
  )}
</div>
<div
  className={`sidebar-item ${activeFeed === "RESPONSES" ? "active" : ""}`}
  onClick={() => setActiveFeed("RESPONSES")}
>
  🔔 Responses
</div>
<div
  className={`sidebar-item ${
    activeFeed === "MY_RESPONSES" ? "active" : ""
  }`}
  onClick={() => setActiveFeed("MY_RESPONSES")}
>
  📨 My Responses
</div>


        
        <div
  className={`sidebar-item ${activeFeed === "CONNECT" ? "active" : ""}`}
  onClick={() => setActiveFeed("CONNECT")}
>
  🤝 Connect
</div>

        <hr />

        <div
          className="sidebar-item"
          onClick={() => {
            const modal =
              window.bootstrap.Modal.getOrCreateInstance(
                document.getElementById("requestModal")
              );
            modal.show();
          }}
        >
          ➕ Create Request
        </div>

        <div
          className="sidebar-item"
          onClick={() => {
            const modal =
              window.bootstrap.Modal.getOrCreateInstance(
                document.getElementById("offerModal")
              );
            modal.show();
          }}
        >
          🤝 Offer Help
        </div>
      </div>

      {/* ===== MAIN FEED ===== */}
      <div className="dashboard-main">
        <div className="feed-header">

          <div className="feed-header">
  {activeFeed === "MY" && "My Requests"}
  {activeFeed === "COMMUNITY" && "Community Feed"}
  {activeFeed === "CONNECT" && "Connect"}
  {activeFeed === "RESPONSES" && "Responses to My Requests"}
  {activeFeed === "PROFILE" && "My Profile"}
  {activeFeed === "MY_RESPONSES" && "My Response Feedback"}
  
</div>
        
        </div>

        <div className="feed-scroll">

          {activeFeed === "PROFILE" && (
  myProfile ? (
    <div className="feed-card">
      <h5 className="mb-2">👤 My Profile</h5>

      <p><strong>Name:</strong> {myProfile.name}</p>
      <p><strong>Email:</strong> {myProfile.email}</p>

      <hr />

      <h6>📊 My Activity</h6>

      <p className="mb-1">
        🆘 Help requests created:{" "}
        <strong>{myProfile.requestsCreated}</strong>
      </p>

      <p className="mb-1">
        🤝 Help responses given:{" "}
        <strong>{myProfile.helpsGiven}</strong>
      </p>
    </div>
  ) : (
    <div className="alert alert-info">Loading profile...</div>
  )
)}
          {/* ===== MY REQUESTS ===== */}
          {activeFeed === "MY" &&
            (myRequests.length === 0 ? (
              <div className="alert alert-info">
                You haven’t created any requests yet.
              </div>
            ) : (
              myRequests.map((req) => (
                <div key={req.id} className="feed-card">
                  <div className="d-flex justify-content-between">
                    <h6>{req.category} • {req.urgency}</h6>
                    <span
                      className={`badge ${
                        req.status === "OPEN"
                          ? "bg-primary"
                          : req.status === "ACCEPTED"
                          ? "bg-warning"
                          : "bg-success"
                      }`}
                    >
                      {req.status}
                    </span>
                  </div>

                  <p>{req.description}</p>

                  <small className="text-muted d-block mb-2">
                    📍 {req.location} • 🕒{" "}
                    {new Date(req.createdAt).toLocaleString()}
                  </small>

                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDeleteRequest(req.id)}
                  >
                    🗑 Delete
                  </button>
                  <button
  className="btn btn-sm btn-outline-primary mt-2"
  onClick={() => fetchResponses(req)}
>
  📩 View Responses
</button>
                </div>
              ))
            ))}

          {/* ===== COMMUNITY REQUESTS ===== */}
          {activeFeed === "COMMUNITY" && (
  <>
    {/* ===== HELP REQUESTS ===== */}
    {communityRequests.length === 0 && communityOffers.length === 0 ? (
      <div className="alert alert-info">
        No community activity available.
      </div>
    ) : (
      <>
        {communityRequests.map((req) => (
          <div
            key={`req-${req.id}`}
            className="feed-card"
            style={{ cursor: "pointer" }}
            onClick={() => handleCommunityItemClick(req)}
          >
            <div className="d-flex justify-content-between">
              <h6>
                🆘 {req.category} •{" "}
                <span className={`badge ${getUrgencyBadgeClass(req.urgency)}`}>
                  {req.urgency}
                </span>
              </h6>
              <span className="badge bg-secondary">{req.status}</span>
            </div>

            <p>{req.description}</p>

            <small className="text-muted d-block">
              📍 {req.location} • 🕒{" "}
              {new Date(req.createdAt).toLocaleString()}
            </small>

            <small className="text-muted">
              👤 Posted by <strong>{req.createdBy}</strong>
            </small>
          </div>
        ))}

        {/* ===== HELP OFFERS ===== */}
        {communityOffers.map((offer) => (
          <div
            key={`offer-${offer.id}`}
            className="feed-card border border-success"
          >
            <div className="d-flex justify-content-between">
              <h6>🤝 {offer.category}</h6>
              <span className="badge bg-success">Offering Help</span>
            </div>

            <p>{offer.description}</p>

            <small className="text-muted d-block">
              📍 {offer.location} • 🕒{" "}
              {new Date(offer.createdAt).toLocaleString()}
            </small>

            <small className="text-muted">
              👤 Offered by <strong>{offer.offeredBy}</strong>
            </small>
          </div>
        ))}
      </>
    )}
  </>
)}
            {activeFeed === "CONNECT" && (
  users.length === 0 ? (
    <div className="alert alert-info">
      No users available.
    </div>
  ) : (
    users.map(user => (
      <div key={user.id} className="feed-card">
        <h6>{user.name}</h6>

        <p className="mb-1">
          📍 {user.area}, {user.city}
        </p>

        <small className="text-muted">
          ✉️ {user.email}
        </small>

        <div className="mt-2">
          <button className="btn btn-sm btn-outline-primary me-2">
            Connect
          </button>

          <button
            className="btn btn-sm btn-outline-secondary"
            onClick={() => openUserProfile(user.id)}
          >
            View Profile
          </button>
        </div>
      </div>
    ))
  )
)}
{activeFeed === "RESPONSES" && (
  inboxResponses.length === 0 ? (
    <div className="alert alert-info">
      No responses received yet.
    </div>
  ) : (
    inboxResponses.map(r => (
      <div key={r.id} className="feed-card">
        <h6>📝 {r.request.category}</h6>

        <p className="mb-1">
          <strong>{r.responder.name}</strong> responded:
        </p>

        <p className="text-muted">“{r.message}”</p>

        <small className="text-muted">
          🕒 {new Date(r.createdAt).toLocaleString()}
        </small>

        <div className="mt-2 d-flex align-items-center gap-2">

          {/* ✅ ACCEPT always enabled */}
          <button
            className="btn btn-sm btn-outline-success"
            onClick={() => handleAccept(r.id)}
          >
            ✅ Accept
          </button>

          {/* ✅ REJECT always enabled with confirmation */}
          <button
            className="btn btn-sm btn-outline-danger"
            onClick={() => {
              const confirmReject = window.confirm(
                "Are you sure you want to reject this help?"
              );
              if (!confirmReject) return;

              handleReject(r.id);
            }}
          >
            ❌ Reject
          </button>

          {/* ✅ STATUS BADGES */}
          {r.status === "ACCEPTED" && (
            <span className="badge bg-success ms-2">
              Accepted ✅
            </span>
          )}

          {r.status === "REJECTED" && (
            <span className="badge bg-danger ms-2">
              Rejected ❌
            </span>
          )}

          {/* ✅ View profile (same as before) */}
          <button
            className="btn btn-sm btn-outline-secondary ms-auto"
            onClick={() => viewProfile(r.request.user.id)}
          >
            👤 View Project Owner
          </button>

        </div>
      </div>
    ))
  )
)}

{activeFeed === "MY_RESPONSES" && (
  myResponseFeedback.length === 0 ? (
    <div className="alert alert-info">
      You have no response updates yet.
    </div>
  ) : (
    myResponseFeedback.map(r => (
      <div key={r.id} className="feed-card">
        <h6>📄 {r.request.category}</h6>

        <p>
          Your response was{" "}
          <strong>
            {r.status === "ACCEPTED" ? "✅ ACCEPTED" : "❌ REJECTED"}
          </strong>
        </p>

        <p className="text-muted">
          “{r.message}”
        </p>

        <small className="text-muted">
          🕒 {new Date(r.createdAt).toLocaleString()}
        </small>
      </div>
    ))
  )
)}

  
        </div>
      </div>
    </div>
    {/* ===== CONNECT USERS ===== */}
    <div className="modal fade" id="profileModal" tabIndex="-1">
  <div className="modal-dialog modal-dialog-centered">
    <div className="modal-content p-4">

      {profileUser ? (
        <>
          <h5 className="mb-2">👤 {profileUser.name}</h5>

          <p className="mb-1">
            ✉️ {profileUser.email}
          </p>

          <p className="mb-1">
            📍 {profileUser.area}, {profileUser.city}
          </p>

          <p className="text-muted">
            🕒 Joined{" "}
            {new Date(profileUser.createdAt).toLocaleDateString()}
          </p>

          <button
            className="btn btn-sm btn-outline-secondary mt-3"
            data-bs-dismiss="modal"
          >
            Close
          </button>
        </>
      ) : (
        <div>Loading profile...</div>
      )}

    </div>
  </div>
</div>
<div
  className="modal fade"
  id="userProfileModal"
  tabIndex="-1"
>
  <div className="modal-dialog modal-dialog-centered">
    <div className="modal-content p-4">

      {selectedUserProfile ? (
        <>
          <h5 className="mb-2">👤 {selectedUserProfile.name}</h5>

          <hr />

          <h6>📊 Activity</h6>

          <p className="mb-1">
            🆘 Help requests created:{" "}
            <strong>{selectedUserProfile.requestsCreated}</strong>
          </p>

          <p className="mb-3">
            🤝 Help responses given:{" "}
            <strong>{selectedUserProfile.helpsGiven}</strong>
          </p>

          <button
            className="btn btn-sm btn-outline-secondary"
            data-bs-dismiss="modal"
          >
            Close
          </button>
        </>
      ) : (
        <div>Loading profile...</div>
      )}

    </div>
  </div>
</div>


    {/* ===== MODALS (UNCHANGED) ===== */}
    <CreateRequestModal
      requestData={requestData}
      handleChange={handleChange}
      handleSubmitRequest={handleSubmitRequest}
      loading={loading}
      error={error}
    />

    <OfferHelpModal
      offerData={offerData}
      handleOfferChange={handleOfferChange}
      handleSubmitOffer={handleSubmitOffer}
    />
    <RespondModal
  request={selectedCommunityRequest}
  onSubmit={{
    setMessage: setResponseMessage,
    send: sendResponse
  }}
/>


    <CommunityDetailsModal
      request={selectedCommunityRequest}
      getUrgencyBadgeClass={getUrgencyBadgeClass}/>
      
    </>
  );
};

export default Dashboard;