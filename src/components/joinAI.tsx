import globe from '../assets/images/globe.svg'


const JoinAI = () => {
    return (
        <div className="join-ai py-4 py-sm-5">
            <div className="container-fluid py-4 py-sm-5 theme-container-fluid">
                <div className="inner-content text-white w-100">
                    <div className="row">
                        <div className="col-sm-10 d-flex flex-column justify-content-center">
                            <h3 className="common-head1">Join the AI Innovations Qatar 2025</h3>
                            <p>The neural network is trained by exposing it to a large dataset with known inputs and outputs.
                            </p>
                            <ul className="list-inline d-flex register-links">
                                <li> <a href="register-user.html">Register as Attendee</a></li>
                            </ul>
                        </div>
                        <div className="col-sm-2 mt-auto d-none d-sm-block"><img className="img-fluid" src={globe} alt="globe icon" /></div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default JoinAI