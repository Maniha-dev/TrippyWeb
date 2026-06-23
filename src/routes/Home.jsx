import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Homeimg from"../assets/12.jpg";
import Footer from "../components/Footer";
import Destination from "../components/Destination";
import Trip from "../components/Trip";
function Home(){
    return(
    <>
    
           <Navbar />
            <Hero 
            cName="hero"
            heroImg={Homeimg}
            title="Your Journey Your Story"
            text="Travel to your favourite destination with us"
            url="/"
            btnClass="show"
            buttonText="Travel Plan"
            />
            <Destination />
            <Trip/>
            <Footer />
    </>
    )
}

export default Home;