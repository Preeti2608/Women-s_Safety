import { auth } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { saveUserProfile } from "../services/profile";

import React, { useState } from 'react';
import { Shield, User, Phone, Mail, MapPin, Calendar } from 'lucide-react';

interface SignUpProps {
  onComplete: (userData: any) => void;
  onNavigateToLogin?: () => void;
}

export function SignUp({ onComplete, onNavigateToLogin }: SignUpProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    age: '',
    city: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);

  const [successMsg, setSuccessMsg] = useState("");



  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);

    try {
      // 1. Create the account in Firebase
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      // 2. SUCCESS! Show the pop-up immediately
      alert("✅ Account created successfully!");

      // 3. Now save the extra details to the database in the background
      await saveUserProfile(userCredential.user.uid, {
        name: formData.name,
        phone: formData.phone,
        city: formData.city,
        age: formData.age,
        email: formData.email,
        role: "user",
      });

      // 4. Clean up and move to login
      setLoading(false);
      if (onNavigateToLogin) onNavigateToLogin();

    } catch (error: any) {
      setLoading(false);
      if (error.code === "auth/email-already-in-use") {
        alert("This email is already registered. Please login.");
      } else {
        alert("Signup failed: " + error.message);
      }
    }
  };
//   const handleSubmit = async (e: React.FormEvent) => {
//   e.preventDefault();

//   if (loading) return;          // 🔒 prevent double click
//   setLoading(true);

//   try {
//     const userCredential = await createUserWithEmailAndPassword(
//       auth,
//       formData.email,
//       formData.password
//     );

//     const user = userCredential.user;

//     await saveUserProfile(user.uid, {
//       name: formData.name,
//       phone: formData.phone,
//       city: formData.city,
//       age: formData.age,
//       email: formData.email,
//       role: "user",
//     });

//     // ✅ SUCCESS FEEDBACK
//     // ✅ SUCCESS FEEDBACK
// setSuccessMsg("Account created successfully! Please login.");


// // auto redirect after 1 second
// setTimeout(() => {
//   onNavigateToLogin && onNavigateToLogin();
// }, 1000);


//   } catch (error: any) {
//     if (error.code === "auth/email-already-in-use") {
//       alert("Account already exists. Please login.");
//     } else {
//       alert(error?.message || "Signup failed");
//     }
//   } finally {
//     setLoading(false);
//   }
// };


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 px-6 py-8">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="mb-2 text-gray-900">Create Account</h1>
          <p className="text-gray-600">Join our safe community</p>
        </div>

        {/* Form */}
        {successMsg && (
  <div className="mb-4 p-3 text-green-700 bg-green-100 border border-green-300 rounded-lg text-center">
    {successMsg}
  </div>
)}

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
          {/* Name */}
          <div>
            <label className="block text-gray-700 mb-2">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                placeholder="Enter your name"
                required
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-gray-700 mb-2">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                placeholder="+1 (555) 000-0000"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          {/* Password */}
<div>
  <label className="block text-gray-700 mb-2">Password</label>
  <input
    type="password"
    name="password"
    value={formData.password}
    onChange={handleChange}
    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600"
    placeholder="Create a password"
    required
  />
</div>


          {/* Age (Optional) */}
          <div>
            <label className="block text-gray-700 mb-2">Age (Optional)</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                placeholder="18"
                min="13"
              />
            </div>
          </div>

          {/* City */}
          <div>
            <label className="block text-gray-700 mb-2">City</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                placeholder="New York"
                required
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
  type="submit"
  disabled={loading}
  className={`w-full py-4 rounded-xl mt-6 transition-colors ${
    loading
      ? "bg-purple-400 cursor-not-allowed"
      : "bg-purple-600 hover:bg-purple-700 text-white"
  }`}
>
  {loading ? "Creating Account..." : "Create Account"}
</button>


          {/* Login Link */}
          <p className="text-center text-gray-600 text-sm mt-4">
            Already have an account?{' '}
            <button
              type="button"
              className="text-purple-600 hover:text-purple-700"
              onClick={onNavigateToLogin}
            >
              Login
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}