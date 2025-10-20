import download from '../assets/images/download.svg'

const ElectionCriteria = () => {
  return (
    <div className="d-none election-criteria py-4 py-sm-5">
        <div className="container-lg py-4 py-sm-5 mb-5">
          <h3 className="common-head1 mb-4 mb-sm-5">Election Criteria</h3>
          <div className="row"> 
            <div className="col-lg-8">
              <p>Tech Data Hackathon 2025 Qatar is a premier coding and innovation event aimed at fostering creativity, problem-solving, and data-driven decision-making. The hackathon brings together talented individuals</p>
            </div>
            <div className="col-lg-4"><a className="theme-btn bg-primary text-white d-flex-center" href=""> <img className="img-fluid" src={download} alt="download icon"/><span>Download File</span></a></div>
          </div>
        </div>
      </div>
  )
}

export default ElectionCriteria