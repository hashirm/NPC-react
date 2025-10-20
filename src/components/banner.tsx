import twitter from '../assets/images/twitter.svg'
import facebook from '../assets/images/fb.svg'
import linkedin from '../assets/images/linkedin.svg'
import instagram from '../assets/images/instagram.svg'
import youtube from '../assets/images/youtube.svg'
import dots from '../assets/images/dots.svg'
import scrollDown from '../assets/images/scroll-down.svg'
import banner from '../assets/images/banner-image.svg'
import calendar from '../assets/images/calendar.svg'
import locationIcon2 from '../assets/images/location-icon2.svg'
import registerNow from '../assets/images/register-now.svg'
import bannerImage from '../assets/images/banner-image.svg'
import downRightArrow from '../assets/images/down-right-arrow.svg'


const Banner = ({ isHacthon = false }) => {
    return (
        <>
            <ul className="banner-social position-fixed">
                <li className="show"> <a href=""> <img className="img-fluid" src={twitter} alt="twitter" /></a></li>
                <li className="show"> <a href=""> <img className="img-fluid" src={facebook} alt="facebook" /></a></li>
                <li> <a href=""> <img className="img-fluid" src={linkedin} alt="linkedin" /></a></li>
                <li> <a href=""> <img className="img-fluid" src={instagram} alt="instagram" /></a></li>
                <li> <a href=""> <img className="img-fluid" src={youtube} alt="youtube" /></a></li>
                <li className="show"> <a className="show-toggle" href="javascript:void(0)"> <img className="img-fluid" src={dots} alt="show more icon" /></a></li>
                <li className="show line"><span>Share</span></li>
            </ul>
            <div className="index-banner d-flex">
                <div className="scroll-down position-absolute z-2"><img src={scrollDown} alt="scroll down" /></div>
                <video className="video" autoPlay loop muted playsInline>
                    <source src="/src/assets/video/banner.mp4" type="video/mp4" />
                </video>
                <div className="banner-content text-white position-relative z-1 w-100">
                    <div className="container-lg">
                        <div className="row">
                            {isHacthon ?
                                <>
                                    <div className="col-10 col-lg-6 mt-auto">
                                        <ul className="key-points">
                                            <li>Explore</li>
                                            <li>Innovate</li>
                                            <li>Lead</li>
                                        </ul>
                                        <h1 className="my-4 my-xxl-5">Is Artificial Intelligence accessible to businesses of all sizes For accessible </h1>
                                        <h5>Join us in driving Qatar’s digital future, where AI is accelerating innovation across key industries.Discover cutting-edge solutions and engage</h5>
                                        <ul className="nav nav-pills mb-3 bg-white" id="pills-tab" role="tablist">
                                            <li className="nav-item" role="presentation">
                                                <button className="last-general nav-link" id="pills-lastday-tab" data-bs-toggle="pill" data-bs-target="#pills-lastday" type="button" role="tab" aria-controls="pills-lastday" aria-selected="false">Last Day</button>
                                            </li>
                                            <li className="nav-item" role="presentation">
                                                <button className="last-general nav-link active" id="pills-generalRecape-tab" data-bs-toggle="pill" data-bs-target="#pills-generalRecape" type="button" role="tab" aria-controls="pills-generalRecape" aria-selected="true">General Recap</button>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="col-auto col-lg-6 mt-auto d-none d-lg-block"><img className="img-fluid w-100" src={banner} alt="banner image" /></div>
                                </>
                                :
                                <>
                                    <div className="col-sm-6 my-auto">
                                        <ul className="key-points">
                                            <li>Explore</li>
                                            <li>Innovate</li>
                                            <li>Lead</li>
                                        </ul>
                                        <h1 className="my-4 my-xxl-5">Shaping Our Future with Data</h1>
                                        <h5 className="my-4 my-xxl-5">Join us in driving Qatar’s digital future, where AI is accelerating innovation across key industries. Discover cutting-edge solutions and engage</h5>
                                        <div className="date bg-white banner-bg-block1 d-flex-center my-3"><img src={calendar} alt="calender" /><span className="text-primary">15th - 22nd Feb 2025</span><img src={downRightArrow} alt="arrow icon" /></div>
                                        <div className="date bg-white banner-bg-block1 style2 d-flex-center mb-3"><img src={locationIcon2} alt="location icon" /><span className="text-primary">Location</span>
                                            <div className="inner-bg d-flex-center text-center">Qatar National Convention Center (QNCC) </div>
                                        </div><a className="register-link d-flex" href="#">Register Now <img className="img-fluid" src={registerNow} alt="register now" /></a>
                                    </div>
                                    <div className="col-sm-6 mt-auto d-none d-sm-block"><img className="img-fluid w-100" src={bannerImage} alt="banner image" /></div>
                                </>
                            }
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Banner