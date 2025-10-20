import Banner from "../components/banner";
import Footer from "../components/footer";
import Header from "../components/header";
import ElectionCriteria from "../components/electionCriteria";
import FaqSection from "../components/Home/faqSection";
import JoinAI from "../components/joinAI";
import PanelList from "../components/panelList";
import Partners from "../components/Home/partners";
import StrategyPillars from "../components/Home/strategyPillars";
import StrategyThemes from "../components/Home/strategyThemes";
import Overview from "../components/overview";


const Home = () => {
  let descriptionContent:string = "The NPC Qatar Datathon 2025 is at fostering innovation and excellence in data science. Hosted by the National Planning Council of Qatar in partnership with Microsoft, this Datathon provides a unique platform for students and recent graduates to apply their academic knowledge to real-world challenges.";
  return (
    <>
    <Header/>
    <div className="index-page"> 
     <Banner />
      <Overview description={descriptionContent} />
      <StrategyThemes />
      <StrategyPillars />
      <PanelList />
      <FaqSection />
      <ElectionCriteria />
      <Partners />
      <JoinAI />
    </div>
    <Footer/>
   
    </>
  )};

export default Home;
