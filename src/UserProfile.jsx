// UserProfile.jsx
import UserInfo from './UserInfo';

function UserProfile() {
  // Data stored in the parent
  const userData = {
    name: "Yasmeena riyaz",
    age: 25
  };

  return (
    <div style={{ margin: '20px' }}>
      <h1>Parent Component</h1>
      {/* Passing data to child via props */}
      <UserInfo name={userData.name} age={userData.age} />
    </div>
  );
}

export default UserProfile;
