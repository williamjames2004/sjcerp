import Sidebar from "./Sidebar";
import './Style.css';

const Dashboard = () =>{
    return(
        <>
            <div className="container-fluid dashboardframe">
                <Sidebar/>
                <div className="right">
                    
                </div>
            </div>
        </>
    );
}

export default Dashboard;