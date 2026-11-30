import MediaRow from '../components/MediaRow';
import {useMedia} from '../hooks/apiHooks';

const Home = () => {
  const {mediaArray} = useMedia();

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">My Media</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-slate-100 *:p-3 *:border-b *:border-slate-300">
              <th className="text-left" scope="col">Thumbnail</th>
              <th className="text-left" scope="col">Title</th>
              <th className="text-left" scope="col">Username</th>
              <th className="text-left" scope="col">Description</th>
              <th className="text-left" scope="col">Created</th>
              <th className="text-left" scope="col">Size</th>
              <th className="text-left" scope="col">Type</th>
              <th className="text-left" scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mediaArray.map((item) => (
              <MediaRow key={item.media_id} item={item} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Home;
