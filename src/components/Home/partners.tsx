import microsoft from '../../assets/images/microsoft.svg'
import npcLogo from '../../assets/images/npc-logo.svg'


const Partners = () => {
    return (
        <div className="our-partners text-white py-4 py-sm-5" id="our-partners">
            <div className="container-lg py-4 py-sm-5 mb-5">
                <h3 className="common-head1 mb-4 mb-sm-5">Our Partners </h3>
                <div className="row">
                    <div className="col-sm-5"></div>
                </div>
                <div className="swiper our-partners-swiper mt-4">
                    <div className="swiper-wrapper">
                        <div className="swiper-slide">
                            <div className="image-block"> <img className="img-fluid" src={microsoft} alt="partner" /></div>
                        </div>
                        <div className="swiper-slide">
                            <div className="image-block"> <img className="img-fluid" src={npcLogo} alt="partner" /></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Partners