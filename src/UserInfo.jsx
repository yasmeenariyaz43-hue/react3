// UserInfo.jsx
function UserInfo({ name, age }) {
  return (
    <div style={{ padding: '10px', borderLeft: '4px solid #007bff', backgroundColor: '#1b1b1bff' }}>
      <h2>User Profile Details</h2>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Age:</strong> {age}</p>
    </div>
  );
}

export default UserInfo;
