import Header from "./components/Header";
import Header2 from "./components/Header2"
import Slider from "./components/Slider"
import NewsSection from "./components/NewsSection"
import Footer from "./components/Footer"
import FooterBottom from "./components/FooterBottom"



// or "./components/layout/Header" depending on your folder structure

export default function Home() {
  return (
    <>
      
      <Header2 />  
        <Slider />  
        
        <NewsSection />
       
      
      {/* Your Home Page Content */}
    

      <Footer />
    </>
  );
}