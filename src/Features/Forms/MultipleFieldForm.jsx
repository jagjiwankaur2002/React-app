import { useState } from "react";

function MultipleFieldForm () {

    const [formData, setFormData] = useState ( {
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        const { name, value} = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Signup Info : ${formData.name}\n Email: ${formData.email}`);
        setFormData({name: "", email: "", password: ""});
    };
    return (
        <div className="d-flex justify-content-center align-items-center">
        <form onSubmit={handleSubmit} 
        style={{width: "750px"}}>
            <div className="card p-4 shadow-sm">
                <h5 className="mb-3">
                    Multi-Field Form
                </h5>
                <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="John Doe"
                    required />
                </div>

                     <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="johndoe@example.com"
                    required />
                </div>

                    <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="password"
                    required />
                </div>

                <button type="submit"
              className="btn btn-info w-100"  >
                Sign up
              </button>
            </div>
        </form>
        </div>
    )
}

export default MultipleFieldForm