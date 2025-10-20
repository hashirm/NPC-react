import logo from '../assets/images/logo.svg'
import phoneCall from '../assets/images/phone-call.svg'
import mailIcon2 from '../assets/images/mail-icon2.svg'
import twitter from '../assets/images/twitter.svg'
import facebook from '../assets/images/fb.svg'
import linkedin from '../assets/images/linkedin.svg'
import instagram from '../assets/images/instagram.svg'
import youtube from '../assets/images/youtube.svg'

const Footer = () => {
    return (

        <footer id="footer">
            <div className="container-fluid theme-container-fluid">
                <div className="footer-top py-4 py-sm-5">
                    <div className="row">
                        <div className="col-xl-2 my-auto"><a className="d-block mx-auto text-center mb-4 mb-xl-0" href=""><img className="img-fluid" src={logo} alt="logo" /></a></div>
                        <div className="col-xl-10">
                            <div className="row">
                                <div className="col-sm-4">
                                    <div className="list-block1">
                                        <h5 className="text-white">Explore </h5>
                                        <ul className="footer-links text-white">
                                            <li><a href="">Event Dates</a></li>
                                            <li><a href="">Hackathon panelist</a></li>
                                            <li><a href="">About us</a></li>
                                            <li><a href="">FAQ's</a></li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="col-sm-4">
                                    <div className="list-block1">
                                        <h5 className="text-white">Contact us </h5>
                                        <ul className="footer-links text-white">
                                            <li><a href="">Headquarters</a></li>
                                            <li><a href="">doha exhibition and convention center</a></li>
                                            <li><a href=""><img src={phoneCall} alt="phone no." /><span>+974 223334455</span></a></li>
                                            <li><a href=""><img src={mailIcon2} alt="email id" /><span>tct@npc.qa</span></a></li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="col-sm-4">
                                    <div className="list-block1 text-center h-100 pt-4">
                                        <h4 className="text-center mb-3 mb-sm-4">Get in Touch with<br />us Today </h4>
                                        <ul className="social-share d-flex justify-content-center">
                                            <li> <a href=""> <img className="img-fluid" src={facebook} alt="facebook" /></a></li>
                                            <li> <a href=""> <img className="img-fluid" src={linkedin} alt="linkedin" /></a></li>
                                            <li> <a href=""> <img className="img-fluid" src={instagram} alt="instagram" /></a></li>
                                            <li> <a href=""> <img className="img-fluid" src={twitter} alt="twitter" /></a></li>
                                            <li> <a href=""> <img className="img-fluid" src={youtube} alt="youtube" /></a></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="copy-right py-4 py-sm-5">
                    <div className="row">
                        <div className="col-sm-6">
                            <p className="text-white mb-0">Copyrights © 2025 events.ai All rights reserved</p>
                        </div>
                        <div className="col-sm-6">
                            <ul className="footer-links text-white mb-0 list-inline">
                                <li className="list-inline-item"> <a href="">Terms of Use</a></li>
                                <li className="list-inline-item"> <a href="">Cookie Policy</a></li>
                                <li className="list-inline-item"> <a href="">Privacy Policy</a></li>
                                <li className="list-inline-item"> <a href="">Accessibility</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </footer>

    )
};

export default Footer;


