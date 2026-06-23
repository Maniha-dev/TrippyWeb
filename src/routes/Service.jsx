import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Serviceimg from"../assets/night.jpg"
import Trip from "../components/Trip";
import Footer from "../components/Footer";
function Service(){
    return(
    <>
     <Navbar />
            <Hero 
            cName="hero-mid"
            heroImg={Serviceimg}
            title="Services"
            btnClass="hide"     
            />
        <Trip/>
        <Footer/>
    </>

    )
}

export default Service;