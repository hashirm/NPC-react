import panel from '../assets/images/panel-image1.png'


const PanelList = () => {
    return (
        <div className="hackathon-panelist py-4 py-sm-5 d-none">
            <div className="container-lg py-4 py-sm-5 mb-5">
                <div className="row mb-4 mb-sm-5">
                    <div className="col-sm-9">
                        <h3 className="common-head1">Hackathon panelist </h3>
                    </div>
                    <div className="col-sm-3 mt-3 mt-sm-0">
                        <div className="swiper-controls">
                            <div className="swiper-button-prev d-inline-block"></div>
                            <div className="swiper-button-next d-inline-block"></div>
                        </div>
                    </div>
                </div>
                <div className="swiper our-value-swiper">
                    <div className="swiper-wrapper">
                        <div className="swiper-slide">
                            <div className="panel-block-item position-relative">
                                <div className="image-block"> <img className="img-fluid" src={panel} alt="panel image" /></div>
                                <div className="hover-details position-absolute">
                                    <div className="name">Hamad Al Marri </div>
                                    <div className="designation">Chairman               </div>
                                </div>
                            </div>
                        </div>
                        <div className="swiper-slide">
                            <div className="panel-block-item position-relative">
                                <div className="image-block"> <img className="img-fluid" src={panel} alt="panel image" /></div>
                                <div className="hover-details position-absolute">
                                    <div className="name">Hamad Al Marri </div>
                                    <div className="designation">Chairman               </div>
                                </div>
                            </div>
                        </div>
                        <div className="swiper-slide">
                            <div className="panel-block-item position-relative">
                                <div className="image-block"> <img className="img-fluid" src={panel} alt="panel image" /></div>
                                <div className="hover-details position-absolute">
                                    <div className="name">Hamad Al Marri </div>
                                    <div className="designation">Chairman               </div>
                                </div>
                            </div>
                        </div>
                        <div className="swiper-slide">
                            <div className="panel-block-item position-relative">
                                <div className="image-block"> <img className="img-fluid" src={panel} alt="panel image" /></div>
                                <div className="hover-details position-absolute">
                                    <div className="name">Hamad Al Marri </div>
                                    <div className="designation">Chairman               </div>
                                </div>
                            </div>
                        </div>
                        <div className="swiper-slide">
                            <div className="panel-block-item position-relative">
                                <div className="image-block"> <img className="img-fluid" src={panel} alt="panel image" /></div>
                                <div className="hover-details position-absolute">
                                    <div className="name">Hamad Al Marri </div>
                                    <div className="designation">Chairman               </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PanelList