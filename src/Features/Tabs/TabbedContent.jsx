import { useState } from "react";

function TabbedContent () {

    const [activeTab, setActiveTab] = useState("home");
    const handleTabClick = (tabName) => {
        setActiveTab(tabName);
    };

    return (
        <div className="my-4">
            <ul className="nav nav-pills justify-content-center mb-3">
          <li className="nav-item">
            <button 
            className={`nav-link ${activeTab === "home" ? "active" : ""}`}
             onClick={() => handleTabClick("home")}> 
             Home
                </button>
                </li>   

             <li className="nav-item">
            <button className={`nav-link ${activeTab === "profile" ? "active" : ""}`}
             onClick={() => handleTabClick("profile")}> 
             Profile
                </button>
                </li>  


            <li className="nav-item">
            <button className={`nav-link ${activeTab === "settings" ? "active" : ""}`}
             onClick={() => handleTabClick("settings")}> 
             Settings
                </button>
                </li>         
            </ul>

            <div className="card p-4 shadow-sm text-center">
                {activeTab === "home" && (
                  <div>
                    <h5>Welcome to the Home Tab!</h5>
                    <p>This is the default tab shown on load</p>
                      </div>
                )}


                 {activeTab === "profile" && (
                  <div>
                    <h5>Welcome to the Profile Tab!</h5>
                    <p>Here you can update your details</p>
                      </div>
                )}

                 {activeTab === "settings" && (
                  <div>
                    <h5>Welcome to the Settings Tab!</h5>
                    <p>Explore the settings here </p>
                      </div>
                )}
                </div>
          
        </div>
    );
}

export default TabbedContent