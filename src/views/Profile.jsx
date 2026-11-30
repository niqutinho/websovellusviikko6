import {useUserContext} from '../hooks/contextHooks';

const Profile = () => {
  const {user} = useUserContext();

  return (
    <section className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white p-6 shadow-lg">
      <h2 className="mb-4 text-2xl font-bold">Profile</h2>
      <dl className="space-y-3">
        <div>
          <dt className="text-sm font-semibold text-slate-500">Username</dt>
          <dd className="text-lg">{user.username}</dd>
        </div>
        {user.email && (
          <div>
            <dt className="text-sm font-semibold text-slate-500">Email</dt>
            <dd className="text-lg">{user.email}</dd>
          </div>
        )}
      </dl>
    </section>
  );
};

export default Profile;
