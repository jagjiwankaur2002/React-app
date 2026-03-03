import { useState } from "react";

function StatusBanner(){
    const [status, setStatus] = useState("");

    return (
        <div className="card p-4 shadow-sm text-center">
            <h4 className="mb-4">Action Status</h4>

            <div className="btn-group mb-3">
             <button className="btn btn-success" onClick={() => setStatus("success")}>
                Mark Success
                </button> 

                <button className="btn btn-warning" onClick={() => setStatus("warning")}>
                Mark Warning
                </button>  

                <button className="btn btn-danger" onClick={() => setStatus("danger")}>
                Mark Danger
                </button> 

                 <button className="btn btn-info" onClick={() => setStatus("info")}>
                More info...
                </button>  
            </div>

            {status && (
                <div className={`alert alert-${status}`}>
                    {status === "success" && "operation completed successfully!"}
                      {status === "danger" && "Something wrong, try later!"}
                        {status === "warning" && "Uploading , this is an warning alert!"}
                        {status === "info" && "Uploading , this is an info alert!"}
                </div>
            )}
        </div>
    )
}

export default StatusBanner