
const FaqSection = () => {
    return (
        <div className="faq py-4 py-sm-5" id="faq-block">
            <div className="container-lg py-4 py-sm-5">
                <h3 className="common-head1 mb-4 mb-sm-5">Frequently Asked Questions</h3>
                <div className="accordion" id="accordionExample">
                    <div className="accordion-item">
                        <h2 className="accordion-header" id="headingOne">
                            <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">What are the key dates for the NPC Qatar Datathon 2025?<span className="icon"></span></button>
                        </h2>
                        <div className="accordion-collapse collapse show" id="collapseOne" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
                            <div className="accordion-body">
                                <h5>Pre-Event: February 13th (Thursday)</h5>
                                <ul>
                                    <li>Technical Orientation & Training</li>
                                    <li>4:30 PM - 7:30 PM</li>
                                    <li>NPC Offices</li>
                                    <li>Platform access granted</li>
                                    <li>Must attend!</li>
                                </ul>
                                <h5>Launch: February 15th (Saturday)</h5>
                                <ul>
                                    <li>Grand Opening Ceremony</li>
                                    <li>10:00 AM</li>
                                    <li>QNCC Auditorium</li>
                                    <li>Welcome packs distribution</li>
                                </ul>
                                <h5>Working Period (Feb 15th-19th)<br /> At QNCC:</h5>
                                <ul>
                                    <li>Spaces available daily</li>
                                    <li>2:00 PM - 8:00 PM</li>
                                    <li>In-person mentor support</li>
                                    <li>Technical training sessions</li>
                                </ul>
                                <h5>Virtual Support:</h5>
                                <ul>
                                    <li>24/7 Discord channel access</li>
                                    <li>Online mentor assistance</li>
                                    <li>Technical documentation</li>
                                    <li>Resource libraries</li>
                                    <li>Team collaboration tools</li>
                                </ul>
                                <h5>Final Week: February 20th (Thursday)</h5>
                                <ul>
                                    <li>Project Exhibition Day</li>
                                    <li>All teams showcase</li>
                                    <li>Innovation exhibition</li>
                                    <li>Judging sessions</li>
                                    <li>Industry networking</li>
                                    <li>Public showcase</li>
                                </ul>
                                <h5>February 22nd (Saturday)</h5>
                                <ul>
                                    <li>Grand Finale & Awards</li>
                                    <li>Winner announcements</li>
                                    <li>Closing ceremony</li>
                                    <li>Prize distribution</li>
                                    <li>Celebration</li>
                                    <li>Final networking</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="accordion-item">
                        <h2 className="accordion-header" id="headingTwo">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">What prizes are available for the winners?<span className="icon"></span></button>
                        </h2>
                        <div className="accordion-collapse collapse" id="collapseTwo" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
                            <div className="accordion-body">Top performers will win laptops, iPads, and electronic notebooks. Additionally, winners will have the opportunity to interview with NPC, exploring career opportunities and contributing to Qatar's transformative vision. </div>
                        </div>
                    </div>
                    <div className="accordion-item">
                        <h2 className="accordion-header" id="headingThree">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">How can I register for the NPC Qatar Datathon 2025?<span className="icon"></span></button>
                        </h2>
                        <div className="accordion-collapse collapse" id="collapseThree" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
                            <div className="accordion-body">Registration is simple. Click on the registration link above and complete the registration form by February 10th, 2025. Make sure to provide all required information to secure your spot. </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FaqSection