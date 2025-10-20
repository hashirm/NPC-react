import { strategyPillars } from "../../constant"
import data2 from '../../assets/images/data2.jpg'

const StrategyPillars = () => {
    return (
        <div className="hackathon-pillers py-4 py-sm-5" id="strategy-block">
            <div className="container-lg py-4 py-sm-5">
                <h3 className="common-head1 mb-4 mb-sm-5">NDS-3 Strategies supported by the Datathon themes  </h3>
                {strategyPillars.map(({title, description}) => (
                    <>
                        <p> <strong>{title}</strong></p>
                        <p>{description}</p>
                    </>
                ))}
                <div className="image-block radius-24 mt-4 mb-4 mb-sm-5"><img className="img-fluid w-100" src={data2} alt="data image" /></div>
            </div>
        </div>
    )
}

export default StrategyPillars