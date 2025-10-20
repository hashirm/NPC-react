import quote from '../../assets/images/quote.png'
import judges from '../../assets/images/judges-pic-02.png'


const Attendee = () => {
    return (
        <div className="hackaton-info mx-2 mx-md-4 py-4 py-sm-5 bg-light">
            <div className="container-lg my-4 my-sm-5 position-relative">
                <h3 className="common-head1 mb-4 mb-sm-5">What Our Attendee Say About Us?</h3>
                <div className="swiper-nav-wrapper">
                    <div className="custom-prev-02"> </div>
                    <div className="custom-next-02"> </div>
                </div>
                <div className="swiper developer-slider">
                    <div className="swiper-wrapper developers-wrapper">
                        <div className="swiper-slide developer-info">
                            <h5>Lorem ipsum dolor sit amet.</h5>
                            <p>Lorem ipsum dolor sit amet consectetur. Velit velit blandit sit viverra. Sit velit quis imperdiet arcu. Fermentum cras dolor a ultrices lorem magnis. Convallis sed nibh posuere nascetur. Pellentesque laoreet pretium fames at. Orci varius id consequat aliquam. Sodales ullamcorper vel est viverra vel.</p>
                            <div className="quote"><img src={quote} alt="" srcSet="" /></div>
                            <div className="name-position-wrapper"> <img src={judges} alt="" srcSet="" />
                                <div className="name-position"><span className="name">Corina McCoy </span>
                                    <p className="position">AI Developer</p>
                                </div>
                            </div>
                        </div>
                        <div className="swiper-slide developer-info">
                            <h5>Lorem ipsum dolor sit amet.</h5>
                            <p>Lorem ipsum dolor sit amet consectetur. Velit velit blandit sit viverra. Sit velit quis imperdiet arcu. Fermentum cras dolor a ultrices lorem magnis. Convallis sed nibh posuere nascetur. Pellentesque laoreet pretium fames at. Orci varius id consequat aliquam. Sodales ullamcorper vel est viverra vel.</p>
                            <div className="quote"><img src={quote} alt="" srcSet="" /></div>
                            <div className="name-position-wrapper"> <img src={judges} alt="" srcSet="" />
                                <div className="name-position"><span className="name">Corina McCoy </span>
                                    <p className="position">AI Developer</p>
                                </div>
                            </div>
                        </div>
                        <div className="swiper-slide developer-info">
                            <h5>Lorem ipsum dolor sit amet.</h5>
                            <p>Lorem ipsum dolor sit amet consectetur. Velit velit blandit sit viverra. Sit velit quis imperdiet arcu. Fermentum cras dolor a ultrices lorem magnis. Convallis sed nibh posuere nascetur. Pellentesque laoreet pretium fames at. Orci varius id consequat aliquam. Sodales ullamcorper vel est viverra vel.</p>
                            <div className="quote"><img src={quote} alt="" srcSet="" /></div>
                            <div className="name-position-wrapper"> <img src={judges} alt="" srcSet="" />
                                <div className="name-position"><span className="name">Corina McCoy </span>
                                    <p className="position">AI Developer</p>
                                </div>
                            </div>
                        </div>
                        <div className="swiper-slide developer-info">
                            <h5>Lorem ipsum dolor sit amet.</h5>
                            <p>Lorem ipsum dolor sit amet consectetur. Velit velit blandit sit viverra. Sit velit quis imperdiet arcu. Fermentum cras dolor a ultrices lorem magnis. Convallis sed nibh posuere nascetur. Pellentesque laoreet pretium fames at. Orci varius id consequat aliquam. Sodales ullamcorper vel est viverra vel.</p>
                            <div className="quote"><img src={quote} alt="" srcSet="" /></div>
                            <div className="name-position-wrapper"> <img src={judges} alt="" srcSet="" />
                                <div className="name-position"><span className="name">Corina McCoy </span>
                                    <p className="position">AI Developer</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Attendee