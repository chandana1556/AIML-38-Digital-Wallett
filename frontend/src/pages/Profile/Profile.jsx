import { useAuth } from "../../context/AuthContext";

function Profile() {
  const { user } = useAuth();

  const initials = user?.fullName
    ? user.fullName
      .split(" ")
      .map((name) => name[0])
      .join("")
      .toUpperCase()
    : "U";

  return (
    <center>
      <main
        style={{
          padding: "40px",
          background: "#f7f9fc",
          minHeight: "100vh",
        }}
      >
        <h1 style={{ color: "#1e3a8a" }}>My Profile</h1>

        <section
          style={{
            maxWidth: "560px",
            padding: "28px",
            borderRadius: "12px",
            background: "white",
            boxShadow: "0 4px 16px #00000012",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              display: "grid",
              placeItems: "center",
              borderRadius: "50%",
              color: "#1e3a8a",
              background: "#dbeafe",
              fontWeight: 700,
            }}
          >
            {initials}
          </div>

          <h2>{user?.fullName || "User"}</h2>

          <p style={{ color: "#64748b" }}>
            {user?.email || "No email"}
          </p>

          <p>
            Account status:{" "}
            <strong
              style={{
                color: user?.isVerified ? "#15803d" : "#dc2626",
              }}
            >
              {user?.isVerified ? "Verified" : "Not Verified"}
            </strong>
          </p>

          {user?.phoneNumber && (
            <p>
              <strong>Phone:</strong> {user.phoneNumber}
            </p>
          )}
        </section>
      </main>
    </center>
  );
}

export default Profile;