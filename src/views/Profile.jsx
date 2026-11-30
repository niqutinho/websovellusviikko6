import {useUserContext} from '../hooks/contextHooks';

const Profile = () => {
  const {user} = useUserContext();

  return (
    <section>
      <h2>Profile</h2>
      <p>Username: {user.username}</p>
      {user.email && <p>Email: {user.email}</p>}
    </section>
  );
};

export default Profile;
