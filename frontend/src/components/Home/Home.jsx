import PostsContainer from './PostsContainer'
import Sidebar from './Sidebar/Sidebar'
import MetaData from '../Layouts/MetaData';

const Home = () => {
  return (
    <>
      <MetaData title="SocialHub" />

      <div className="flex h-full md:w-4/5 lg:w-4/6 mt-20 mx-auto">
        <PostsContainer />
        <Sidebar />
      </div>
    </>
  )
}

export default Home