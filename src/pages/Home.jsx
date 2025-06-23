import Navbar from '../components/Navbar/Navbar.jsx';
import Footer from '../components/Footer/Footer.jsx';
import Slider from '../components/Slider.jsx';
import HowItWorks from '../components/HowItWorks/HowItWorks.jsx';

function Home() {

  return (
    <div>
      <Navbar />
      <Slider />
      {/* <div className="page-content">
        <h1>Landing Page</h1>
        <p>Welcome to the landing page!</p>
      </div> */}
      <HowItWorks/>
      <Footer />
    </div>
  );
}

export default Home;
