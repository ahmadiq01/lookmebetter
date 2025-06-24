import Navbar from '../components/Navbar/Navbar.jsx';
import Footer from '../components/Footer/Footer.jsx';
import Slider from '../components/Slider/Slider.jsx';
import HowItWorks from '../components/HowItWorks/HowItWorks.jsx';
import HeadShotCategories from '../components/HeadShotCategories/HeadShotCategories.jsx'
import ChoosePackage from '../components/ChoosePackage/ChoosePackage.jsx'

function Home() {

  return (
    <div>
      <Navbar />
      <Slider />
      <HowItWorks/>
      <HeadShotCategories />
      <ChoosePackage />
      <Footer />
    </div>
  );
}

export default Home;
