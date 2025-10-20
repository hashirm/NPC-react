
import Header from "../components/header";
import Footer from "../components/footer";
import ChatBot from "../components/chatBot";
import Overview from "../components/overview";
import Banner from "../components/banner";
import JoinAI from "../components/joinAI";
import ElectionCriteria from "../components/electionCriteria";
import PanelList from "../components/panelList";
import HackathonWinner from "../components/Hackathon/hackathonWinner";
import HackathonJudges from "../components/Hackathon/hackathonJudges";
import HackathonInfo from "../components/Hackathon/hackathonInfo";
import Gallery from "../components/Hackathon/gallery";
import Attendee from "../components/Hackathon/attendee";
import ai from '../assets/images/ai-potential-img.png'
import overview2 from '../assets/images/overview2.jpg'

const HackathonLanding = () => {

    let descriptionContent: string = "The NPC Qatar Datathon 2025 is at fostering innovation and excellence in data science. Hosted by the National Planning Council of Qatar in partnership with Microsoft, this Datathon provides a unique platform for students and recent graduates to apply their academic knowledge to real-world challenges.";

    return (
        <>
            <Header />
            <div className="index-page landing-page">
                <Banner isHacthon />
                <div className="tab-content" id="pills-tabContent">
                    <div className="tab-pane fade" id="pills-lastday" role="tabpanel" aria-labelledby="pills-lastday-tab" tabIndex={0}>
                        <Overview description={descriptionContent} />
                    </div>
                    <div className="tab-pane fade show active" id="pills-generalRecape" role="tabpanel" aria-labelledby="pills-generalRecape-tab" tabIndex={0}>General Recape
                        <div className="overview-block general-recape my-5">
                            <div className="container-lg">
                                <div className="overview-inner py-4 py-sm-5">
                                    <h2 className="common-head1 mb-3 mb-sm-5 mt-4 mt-sm-5">Unleashing <br /> the potential of AI</h2>
                                    <div className="row pb-4">
                                        <div className="col-xl-5 mt-4 mt-xl-0">
                                            <div className="image-section landing-image-section">
                                                <div className="image"> <img className="img-fluid w-100" src={ai} alt="Overview image" /></div>
                                                <div className="image"> <img className="img-fluid w-100" src={overview2} alt="Overview image" /></div>
                                            </div>
                                        </div>
                                        <div className="col-xl-7">
                                            <h6 className="mb-3">The NPC Qatar Datathon 2025 is at fostering innovation and excellence in data science. Hosted by the National Planning Council of Qatar in partnership with Microsoft, this Datathon provides a unique platform for students and recent graduates to apply their academic knowledge to real-world challenges.  </h6>
                                            <p>Tech Data Hackathon 2025 Qatar is a premier coding and innovation event aimed at fostering creativity, problem-solving, and data-driven decision-making. The hackathon brings together talented individuals from diverse backgrounds—including developers, AI enthusiasts, business strategists, and UI/UX designers.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <HackathonWinner />
                <HackathonJudges />
                <HackathonInfo />
                <Gallery />
                <Attendee />
                <PanelList />
                <ElectionCriteria />
                <JoinAI />
            </div>
            <ChatBot />
            <Footer />
        </>

    )
};

export default HackathonLanding;