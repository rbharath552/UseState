import { useState } from "react";

function Profile() {
  const [profile, setProfile] = useState({
    name: "John",
    role: "Junior Dev",
    experience: "1 year"
  });

  const promote = () => {
    setProfile({
      ...profile,
      role: "Senior Dev",
      experience: "3 years"
    });
  };

  return (
    <div className="p-4 border w-48">
      <h2>{profile.name}</h2>
      <p>{profile.role}</p>
      <p>{profile.experience}</p>

      <button
        className="bg-blue-500 text-white px-3 py-1 mt-2"
        onClick={promote}
      >
        Promote
      </button>
    </div>
  );
}
export default Profile