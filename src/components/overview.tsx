import overview1 from '../assets/images/overview1.jpg'
import overview2 from '../assets/images/overview2.jpg'

interface OverviewProps {
  description: string,
}

const Overview = ({description}: OverviewProps) => {
    
    return (
        <div className="overview-block my-5">
            <div className="container-lg">
                <div className="overview-inner py-4 py-sm-5">
                    <h2 className="common-head1 mb-3 mb-sm-5 mt-4 mt-sm-5">Overview</h2>
                    <div className="row pb-4">
                    <div className="col-xl-7">
                        <h6 className="mb-3">{description}</h6>
                    </div>
                    <div className="col-xl-5 mt-4 mt-xl-0">
                        <div className="image-section"> 
                        <div className="image"> <img className="img-fluid w-100" src={overview1} alt="Overview image"/></div>
                        <div className="image"> <img className="img-fluid w-100" src={overview2} alt="Overview image"/></div>
                        </div>
                    </div>
                    </div>
                </div>
            </div>
        </div>
    )
};

export default Overview;