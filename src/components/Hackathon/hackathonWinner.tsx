import picture1 from '../../assets/images/Picture1.png'
import picture2 from '../../assets/images/Picture2.png'
import picture3 from '../../assets/images/Picture3.png'
import picture4 from '../../assets/images/Picture4.png'
import picture5 from '../../assets/images/Picture5.png'
import insightLogo from '../../assets/images/insight-logo.png'
import downloadIcon from '../../assets/images/download-icon.png'


const HackathonWinner = () => {
    return (
        <div className="strategy-block hackathon-winner-section py-4 py-sm-5 text-white">
            <div className="container-lg my-4 my-sm-5">
                <h3 className="common-head1 mb-4 mb-sm-5">Hackathon winner</h3>
                <div className="hackathon-winner-wrapper pb-5 d-flex">
                    <p className="hackathon-winners-description">We are proud to honor the top-performing teams whose exceptional talent, strategic thinking, and innovative solutions set them apart. Their contributions reflect the core values of the Tech Data Hackathon—excellence, collaboration, and impact-driven innovation.</p>
                    <div className="tabs-links bg-white p-2">
                        <ul className="nav nav-pills" id="pills-tab" role="tablist">
                            <li className="nav-item" role="presentation">
                                <button className="nav-link active" id="pills-home-tab" data-bs-toggle="pill" data-bs-target="#pills-home" type="button" role="tab" aria-controls="pills-home" aria-selected="true">Hackathon winner</button>
                            </li>
                            <li className="nav-item" role="presentation">
                                <button className="nav-link" id="pills-profile-tab" data-bs-toggle="pill" data-bs-target="#pills-profile" type="button" role="tab" aria-controls="pills-profile" aria-selected="false">Ist Runner up</button>
                            </li>
                            <li className="nav-item" role="presentation">
                                <button className="nav-link" id="pills-contact-tab" data-bs-toggle="pill" data-bs-target="#pills-contact" type="button" role="tab" aria-controls="pills-contact" aria-selected="false">2nd Runner up</button>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="tab-content" id="pills-tabContent">
                    <div className="tab-pane fade show active" id="pills-home" role="tabpanel" aria-labelledby="pills-home-tab" tabIndex={0}>
                        <div className="hackathon-winners"> <img src={picture1} alt="winner-image" srcSet="" /><img src={picture2} alt="winner-image" srcSet="" /><img src={picture3} alt="winner-image" srcSet="" /><img src={picture4} alt="winner-image" srcSet="" /><img src={picture5} alt="winner-image" srcSet="" />
                            <div className="winner-details d-flex">
                                <div className="sponsor-logo"> <img src={insightLogo} alt="" srcSet="" /></div>
                                <div className="sponsor-description">
                                    <h3>Judith Rodriguez <span className="department">Health Care</span></h3>
                                    <p>Lorem ipsum dolor sit amet consectetur. Egestas sed mi at amet erat facilisis etiam. Interdum augue felis iaculis facilisis dolor. Varius donec donec turpis posuere eleifend gravida ultrices at. Bibendum arcu egestas posuere mollis commodoLorem ipsum dolor sit amet consectetur. Egestas sed mi at amet erat facilisis etiam. Interdum augue felis iaculis facilisis dolor. Varius donec donec turpis posuere eleifend gravida ultrices at. Bibendum arcu egestas posuere mollis commodo</p><a className="download-btn" href={picture1} download>
                                        <div className="download-icon"> <img src={downloadIcon} alt="" srcSet="" /></div><span>
                                            Learn More</span></a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="tab-pane fade" id="pills-profile" role="tabpanel" aria-labelledby="pills-profile-tab" tabIndex={0}>
                        <div className="hackathon-winners">
                            <img src={picture1} alt="winner-image" srcSet="" />
                            <img src={picture2} alt="winner-image" srcSet="" />
                            <img src={picture3} alt="winner-image" srcSet="" /><img src={picture4} alt="winner-image" srcSet="" /><img src={picture5} alt="winner-image" srcSet="" />
                            <div className="winner-details d-flex">
                                <div className="sponsor-logo"> <img src={insightLogo} alt="" srcSet="" /></div>
                                <div className="sponsor-description">
                                    <h3>Judith Rodriguez <span className="department">Health Care</span></h3>
                                    <p>Lorem ipsum dolor sit amet consectetur. Egestas sed mi at amet erat facilisis etiam. Interdum augue felis iaculis facilisis dolor. Varius donec donec turpis posuere eleifend gravida ultrices at. Bibendum arcu egestas posuere mollis commodoLorem ipsum dolor sit amet consectetur. Egestas sed mi at amet erat facilisis etiam. Interdum augue felis iaculis facilisis dolor. Varius donec donec turpis posuere eleifend gravida ultrices at. Bibendum arcu egestas posuere mollis commodo</p><a className="download-btn" href={picture1} download>
                                        <div className="download-icon"> <img src={downloadIcon} alt="" srcSet="" /></div><span>
                                            Learn More</span></a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="tab-pane fade" id="pills-contact" role="tabpanel" aria-labelledby="pills-contact-tab" tabIndex={0}>
                        <div className="hackathon-winners"> <img src={picture1} alt="winner-image" srcSet="" /><img src={picture2} alt="winner-image" srcSet="" /><img src={picture3} alt="winner-image" srcSet="" /><img src={picture4} alt="winner-image" srcSet="" /><img src={picture5} alt="winner-image" srcSet="" />
                            <div className="winner-details d-flex">
                                <div className="sponsor-logo"> <img src={insightLogo} alt="" srcSet="" /></div>
                                <div className="sponsor-description">
                                    <h3>Judith Rodriguez <span className="department">Health Care</span></h3>
                                    <p>Lorem ipsum dolor sit amet consectetur. Egestas sed mi at amet erat facilisis etiam. Interdum augue felis iaculis facilisis dolor. Varius donec donec turpis posuere eleifend gravida ultrices at. Bibendum arcu egestas posuere mollis commodoLorem ipsum dolor sit amet consectetur. Egestas sed mi at amet erat facilisis etiam. Interdum augue felis iaculis facilisis dolor. Varius donec donec turpis posuere eleifend gravida ultrices at. Bibendum arcu egestas posuere mollis commodo</p><a className="download-btn" href={picture1} download>
                                        <div className="download-icon"> <img src={downloadIcon} alt="" srcSet="" /></div><span>
                                            Learn More</span></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HackathonWinner