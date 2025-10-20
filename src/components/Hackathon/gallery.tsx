import appScreenshot1 from '../../assets/images/app-screenshot-01.png'
import appScreenshot12 from '../../assets/images/app-screenshot-01-02.png'
import appScreenshot22 from '../../assets/images/app-screenshot-02-02.png'
import appScreenshot3 from '../../assets/images/app-screenshot-03.png'

const Gallery = () => {
    return (
        <div className="our-gallery py-4 py-sm-5">
            <div className="container-lg my-4 my-sm-5">
                <h3 className="common-head1">Our Gallery</h3>
                <div className="gallery-images-wrapper">
                    <div className="swiper-nav-wrapper">
                        <div className="custom-prev"> </div>
                        <div className="custom-next"> </div>
                    </div>
                    <div className="swiper gallery-swiper-wrapper">
                        <div className="swiper-wrapper">
                            <div className="swiper-slide swiper-slide-active"><a data-fancybox="gallery" href={appScreenshot1}> <img src={appScreenshot1} alt="" /></a></div>
                            <div className="swiper-slide"><a data-fancybox="gallery" href={appScreenshot12}> <img src={appScreenshot12} alt="" /></a></div>
                            <div className="swiper-slide"><a data-fancybox="gallery" href={appScreenshot22}> <img src={appScreenshot22} alt="" /></a></div>
                            <div className="swiper-slide"><a data-fancybox="gallery" href={appScreenshot3}> <img src={appScreenshot3} alt="" /></a></div>
                            <div className="swiper-slide">
                                <a data-fancybox="gallery" href="https://www.w3schools.com/html/mov_bbb.mp4">
                                    <video controls>
                                        <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/webm"/>
                                        <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4"/>
                                    </video>
                                </a>
                            </div>
                            {/* If we need pagination */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Gallery