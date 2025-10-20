import edit from '../../assets/images/edit-01.png'
import graphIcon from '../../assets/images/graph-icon.png'


const HackathonInfo = () => {
    return (
        <div className="hackaton-info hackaton-info-mb mx-2 mx-md-4 py-4 py-sm-5 bg-light">
            <div className="container-lg my-4 my-sm-5">
                <h3 className="common-head1 mb-4 mb-sm-5">Hackathon Info </h3>
                <div className="info-items-wrapper">
                    <div className="info-item d-flex">
                        <div className="icon-content-wrapper d-flex"><img src={edit} alt="" srcSet="" />
                            <div className="number-categ"> <span>450+</span>
                                <p>Registerations </p>
                            </div>
                        </div><img src={graphIcon} alt="" srcSet="" />
                    </div>
                    <div className="info-item d-flex">
                        <div className="icon-content-wrapper d-flex"><img src={edit} alt="" srcSet="" />
                            <div className="number-categ"> <span>450+</span>
                                <p>Registerations </p>
                            </div>
                        </div><img src={graphIcon} alt="" srcSet="" />
                    </div>
                    <div className="info-item d-flex">
                        <div className="icon-content-wrapper d-flex"><img src={edit} alt="" srcSet="" />
                            <div className="number-categ"> <span>450+</span>
                                <p>Registerations </p>
                            </div>
                        </div><img src={graphIcon} alt="" srcSet="" />
                    </div>
                    <div className="info-item d-flex">
                        <div className="icon-content-wrapper d-flex"><img src={edit} alt="" srcSet="" />
                            <div className="number-categ"> <span>450+</span>
                                <p>Registerations  </p>
                            </div>
                        </div><img src={graphIcon} alt="" srcSet="" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HackathonInfo