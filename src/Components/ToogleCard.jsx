import { useState } from "react";

function ToogleCard () {
    const [active, setActive] = useState(false);

    const handleToggle = () => {
        setActive(!active);
    };

    return (
        <div className={`card text-center p-4 shadow-sm transition bg-${active ? "warning" : "light"}`}
        style={{cursor: "pointer"}}
        onClick={handleToggle}>
            <h5 className="mb-3">click to {active ? "deactivate": "activate"}</h5>
            <p className="mb-0 text-muted">
                This Card Toggle background color using <code>Classroom</code>
            </p>
        
        </div>
    )
}

export default ToogleCard