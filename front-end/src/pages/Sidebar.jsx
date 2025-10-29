import './Style.css';

const Sidebar = () => {
    return(
        <>
        <div className="navbar">
            <div className="contain d-flex flex-column">
                <div className="top">
                    <div className="logo d-flex justify-content-center align-items-center gap-3">
                        <img src="https://erp.sjctni.edu/StudERP/dashboard/img/sjclogo.jpg" alt="SJC logo" width={40}/>
                        <h2 className='fs-6'><b>SJC ERP</b></h2>
                    </div>
                    <h4 className='mt-4 fs-6' style={{fontWeight:"700"}}>Dashboard</h4>
                </div>
                <div className="bottom">
                    <div className="link">
                        <a href="#"><p>Profile</p></a>
                    </div>
                    <div className="link">
                        <a href="#"><p>Hour wise Attendance</p></a>
                    </div>
                    <div className="link">
                        <a href="#">
                            <p>Fees Structure</p>
                        </a>
                    </div>
                    <div className="link">
                        <a href="#">
                            <p>CoE</p>
                        </a>
                    </div>
                    <div className="link">
                        <a href="#">
                            <p>SHEPHERD</p>
                        </a>
                    </div>
                    <div className="link">
                        <a href="#">
                            <p>MOOC</p>
                        </a>
                    </div>
                    <div className="link">
                        <a href="#">
                            <p>Certificate</p>
                        </a>
                    </div>
                    <div className="link">
                        <a href="#">
                            <p>Leave Management</p>
                        </a>
                    </div>
                    <div className="link">
                        <a href="#">
                            <p>Feedback</p>
                        </a>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
}

export default Sidebar;