import { useState } from "react";

function PasswordInput () {
    const [visible, setVisible] = useState(false);
    const [password, setPassword] = useState("");

    const togggleVisibility = () => setVisible((prev) => !prev);

    return (
        <div className="card p-4 shadow-sm">
            <h5 className="mb-3">Enter Password</h5>

            <div className="input-group">
                <input type={visible ? "text" : "password"}
                className="form-control"
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Password"
                id="password-holder"
                name= "password-holder"
                />

                <button className="btn btn-outline-secondary"
                type="button"
                onClick={togggleVisibility}>
                    {visible ? "Hide" : "Show"}
                </button>
            </div>
            {password && (
            <p className="mt-2 small text-muted">
                Password: <strong>{password}</strong>
            </p>
        )}
        </div>
    )
}

export default PasswordInput