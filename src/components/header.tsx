import logo from '../assets/images/logo.svg'
import lang from '../assets/images/lang.svg'
import callIcon from '../assets/images/call-icon.svg'
import { useEffect, useState } from 'react';



const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  
    useEffect(() => {
      const handleScroll = () => {
        const offset = window.scrollY;
        setScrolled(offset > 0);
      };
  
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }, []);
  return (
    <nav
      className={`nav navbar navbar-expand-xl navbar-index fixed-top w-100 navbar-dark ${
        scrolled ? "bg-color" : ""
      }`}
    >
      <div className="container-fluid theme-container-fluid">
        <div className="row w-100 mx-auto">
          <div className="col-xl-3"><a className="navbar-brand" href="#"><img className="img-fluid" src={logo} alt="logo" /></a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent" aria-controls="navbarContent" aria-expanded="false" aria-label="Toggle navigation"><span className="navbar-toggler-icon"></span></button>
          </div>
          <div className="col-xl-9 my-auto mobile-scroll">
            <div className="row">
              <div className="col-xl-8 my-auto">
                <div className="navbar-collapse collapse" id="navbarContent">
                  <ul className="navbar-nav main-links">
                    <li className="nav-item active"><a className="nav-link" aria-current="page" href="#">About us</a></li>
                    <li className="nav-item"><a className="nav-link" aria-current="page" href="#strategy-block">Strategy </a></li>
                    <li className="nav-item"><a className="nav-link" aria-current="page" href="#faq-block">FAQs</a></li>
                    <li className="nav-item"><a className="nav-link" aria-current="page" href="#our-partners">Our Partners </a></li>
                  </ul>
                </div>
              </div>
              <div className="col-xl-4 my-auto">
                <div className="navbar-collapse collapse justify-content-sm-end" id="navbarContent">
                  <ul className="navbar-nav quick-actions">
                    <li className="nav-item"><a className="nav-link" aria-current="page" href="#"><span className="position-relative">AR</span></a></li>
                    <li className="nav-item accessibility dropdown d-none d-xl-block">
                      <div className="theme-switcher"><a className="accec-ico nav-link" id="accessDrop" type="button" data-bs-toggle="dropdown" aria-expanded="false"><img className="img-fluid" src={lang} alt="language icon" /></a>
                        <ul className="acces-list dropdown-menu" aria-labelledby="accessDrop">
                          <li className="title">
                            <h3>Accessibility</h3>
                          </li>
                          <li>
                            <div className="d-flex">
                              <div className="flex-grow-1">Font size</div>
                              <div className="flex-shrink-0"></div>
                              <div className="d-flex">
                                <div className="nav-item"><a className="decreasetext nav-link" href="#" title="Decrease text size">A-</a></div>
                                <div className="nav-item"><a className="resettext nav-link" href="#" title="Reset text size">A</a></div>
                                <div className="nav-item"><a className="increasetext nav-link" href="#" title="Increase text size">A+</a></div>
                              </div>
                            </div>
                          </li>
                          <li>
                            <div className="d-flex align-items-center">
                              <div className="flex-grow-1">Contrast</div>
                              <div className="flex-shrink-0">
                                <div className="d-flex">
                                  <div className="nav-item"></div><a className="nav-link contrast" data-cc="1" href="javascript:void(0)">
                                    <div className="t-changer"></div></a>
                                </div>
                              </div>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </li>
                    <li className="nav-item"><a className="nav-link contact-link" aria-current="page" href="#footer"> <img src={callIcon} alt="call icon" /><span className="position-relative">Contact Us</span></a></li>
                    <li className="nav-item d-inline d-xl-none mobile-access">
                      <div className="d-flex">
                        <div className="nav-item"><a className="decreasetext nav-link" href="#" title="Decrease text size">A-</a></div>
                        <div className="nav-item"><a className="resettext nav-link" href="#" title="Reset text size">A</a></div>
                        <div className="nav-item"><a className="increasetext nav-link" href="#" title="Increase text size">A+</a></div><a className="nav-link contrast" data-cc="1" href="javascript:void(0)">
                          <div className="t-changer"></div></a>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
};

export default Header;