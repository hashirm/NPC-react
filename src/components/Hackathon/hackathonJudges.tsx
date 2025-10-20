
import judge1 from '../../assets/images/judge-pic-01.png'
import judge2 from '../../assets/images/judges-pic-02.png'
import judge3 from '../../assets/images/judges-pic-03.png'
import judge4 from '../../assets/images/judges-pic-04.png'
import npcLogo from '../../assets/images/npc-logo.svg'


const HackathonJudges = () => {
    return (
        <div className="judges-slider-section py-4 py-sm-5">
            <div className="container-lg my-4 my-sm-5">
                <h3 className="common-head1 mb-4 mb-sm-5">Hackathon Judges</h3>
                <div className="judges-slider-wrapper position-relative">
                    <div className="swiper-nav-wrapper">
                        <div className="swiper-button-prev custom-prev"> </div>
                        <div className="swiper-button-next custom-next"> </div>
                    </div>
                    <div className="swiper hackathon-judges-swiper">
                        <div className="swiper-wrapper hackathon-judges-swiper-wrapper">
                            <div className="swiper-slide judge-slide">
                                <div className="judge"> <img src={judge1} alt="" srcSet="" /></div>
                                <div className="judge-details">
                                    <h4>
                                        Dennis Callis </h4>
                                    <p>Lorem ipsum dolor sit amet consectetur. Egestas sed mi at amet erat facilisis etiam.</p>
                                    <div className="logo"> <img src={npcLogo} alt="" srcSet="" /></div>
                                </div>
                            </div>
                            <div className="swiper-slide judge-slide">
                                <div className="judge"> <img src={judge2} alt="" srcSet="" /></div>
                                <div className="judge-details">
                                    <h4>
                                        Dennis Callis </h4>
                                    <p>Lorem ipsum dolor sit amet consectetur. Egestas sed mi at amet erat facilisis etiam.</p>
                                    <div className="logo"> <img src={npcLogo} alt="" srcSet="" /></div>
                                </div>
                            </div>
                            <div className="swiper-slide judge-slide">
                                <div className="judge"> <img src={judge3} alt="" srcSet="" /></div>
                                <div className="judge-details">
                                    <h4>
                                        Dennis Callis </h4>
                                    <p>Lorem ipsum dolor sit amet consectetur. Egestas sed mi at amet erat facilisis etiam.</p>
                                    <div className="logo"> <img src={npcLogo} alt="" srcSet="" /></div>
                                </div>
                            </div>
                            <div className="swiper-slide judge-slide">
                                <div className="judge"> <img src={judge4} alt="" srcSet="" /></div>
                                <div className="judge-details">
                                    <h4>
                                        Dennis Callis </h4>
                                    <p>Lorem ipsum dolor sit amet consectetur. Egestas sed mi at amet erat facilisis etiam.</p>
                                    <div className="logo"> <img src={npcLogo} alt="" srcSet="" /></div>
                                </div>
                            </div>
                            <div className="swiper-slide judge-slide">
                                <div className="judge"> <img src={judge1} alt="" srcSet="" /></div>
                                <div className="judge-details">
                                    <h4>
                                        Dennis Callis </h4>
                                    <p>Lorem ipsum dolor sit amet consectetur. Egestas sed mi at amet erat facilisis etiam.</p>
                                    <div className="logo"> <img src={npcLogo} alt="" srcSet="" /></div>
                                </div>
                            </div>
                            <div className="swiper-slide judge-slide">
                                <div className="judge"> <img src={judge1} alt="" srcSet="" /></div>
                                <div className="judge-details">
                                    <h4>
                                        Dennis Callis </h4>
                                    <p>Lorem ipsum dolor sit amet consectetur. Egestas sed mi at amet erat facilisis etiam.</p>
                                    <div className="logo"> <img src={npcLogo} alt="" srcSet="" /></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HackathonJudges