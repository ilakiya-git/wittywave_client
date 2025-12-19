import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signup } from "../auth";
import { useAuth } from "../AuthContext";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const result = await signup(formData);
      setUser(result.user);
      navigate("/");
    } catch (err) {
      alert("Unable to register: " + err.message);
    }
    setIsSubmitting(false);
  };

  return (
    <section className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center px-6" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1557683316-973673baf926?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)'}}>
      <div className="w-full max-w-4xl bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-semibold text-center text-gray-800 mb-8">
          Get in Touch
        </h1>

        {/* Contact Info */}
        <div className="flex flex-col md:flex-row gap-6 mb-10">
          <div className="flex-1 border border-gray-200 rounded-xl p-5 text-center">
            <p className="text-sm text-gray-500 mb-1">Email Support</p>
            <p className="font-medium text-gray-800">support@memeapp.com</p>
          </div>

          <div className="flex-1 border border-gray-200 rounded-xl p-5 text-center">
            <p className="text-sm text-gray-500 mb-1">Call Us</p>
            <p className="font-medium text-gray-800">+1 555 123 4567</p>
          </div>
        </div>

        {/* Signup Form */}
        <div className="border-t pt-8">
          <h2 className="text-2xl font-semibold text-gray-700 mb-6 text-center">
            Create an Account
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5 max-w-xl mx-auto">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Create Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition"
            >
              {isSubmitting ? "Creating account..." : "Register"}
            </button>
          </form>
          
          <div className="text-center mt-6">
            <p className="text-gray-600">Already have an account?</p>
            <Link to="/login" className="text-green-500 hover:text-green-600 font-bold">Login here</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
