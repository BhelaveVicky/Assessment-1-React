import Footer from "./components/Footer";
import Header from "./components/Header";
import ProfileSection from "./components/ProfileSection";
import JobBoard  from "./components/JobBoard";
import { user } from "./Data"

function App(){
  return (
    <>
    <Header />
    <ProfileSection  name={user.name} role={user.role} bio={user.bio} hire={user.hire}/>
    <JobBoard />
    <Footer />
    </>
  )
}

export default App;