import { strategyThemes } from "../../constant"

const StrategyThemes = () => {
    return (
        <div className="strategy-block py-4 py-sm-5 text-white">
            <div className="container-lg my-4 my-sm-5">
                <h3 className="common-head1 mb-4 mb-sm-5">Themes of the Datathon</h3>
                <div className="strategy-item-blocks pb-5">
                    <div className="row gy-4 justify-content-center">
                        {strategyThemes.map(({ title, count, description }) => (
                            <div key={count} className="col-sm-6 col-lg-4">
                                <div className="strategy-block-item">
                                    <div className="strategy-inner">
                                        <div className="count">{count}</div>
                                        <div className="common-head2 text-primary">{title}</div>
                                        <p>{description}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default StrategyThemes