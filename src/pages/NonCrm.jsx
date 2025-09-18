import { useState } from "react";

const allowedPins = [
  "73487","79539","119872","156949","159027","160341",
  "161394","161595","164349","182373","186303","252099",
  "252658","252953","252977","255689","259514","265915",
  "1544364","1544837","1547812"
];

// your Apps Script Web App URL
const GAS_URL = "https://script.google.com/macros/library/d/1kbFjU_2Hi5fJ9t_iS45ewFy8WcdojjAPe3EP_HQzC-TtcYKfcp6mQwPM/1";

const NonCrm = () => {
  const [pin, setPin] = useState("");
  const [password, setPassword] = useState("");
  const [step, setStep] = useState("login"); // login | form
  const [userPin, setUserPin] = useState(null);
  const [formData, setFormData] = useState({
    name: "", phone: "", designation: "", program: "", problem: ""
  });
  const [users, setUsers] = useState({}); // local memory of PIN/password

  // SSO login / PIN handling
  const handleLogin = (e) => {
    e.preventDefault();
    if (!pin || !password) return alert("Enter PIN and password");
    if (!allowedPins.includes(pin)) return alert("PIN not allowed");

    if (users[pin]) {
      if (users[pin] === password) {
        setUserPin(pin);
        setStep("form");
      } else {
        alert("Wrong password");
      }
    } else {
      setUsers({ ...users, [pin]: password });
      alert("New PIN registered!");
      setUserPin(pin);
      setStep("form");
    }
  };

  // Submit NonCrm form
  const handleSubmitForm = async (e) => {
    e.preventDefault();
    const payload = { pin: userPin, ...formData };

    try {
      const response = await fetch(GAS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (result.status === "success") {
        alert("Data submitted successfully!");
        setFormData({ name: "", phone: "", designation: "", program: "", problem: "" });
      } else {
        alert("Error: " + result.message);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to submit data. Check console.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white shadow-xl rounded-xl p-6 w-full max-w-md">
        {step === "login" && (
          <form onSubmit={handleLogin} className="space-y-4">
            <h2 className="text-xl font-bold text-center">PIN Login</h2>
            <input type="text" placeholder="Enter PIN" value={pin}
              onChange={(e) => setPin(e.target.value)}
              className="input input-bordered w-full" />
            <input type="password" placeholder="Enter Password" value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input input-bordered w-full" />
            <button type="submit" className="btn btn-primary w-full">Continue</button>
          </form>
        )}

        {step === "form" && (
          <form onSubmit={handleSubmitForm} className="space-y-4">
            <h2 className="text-xl font-bold text-center">NonCrm Form</h2>
            <input type="text" placeholder="Name" value={formData.name}
              onChange={(e)=>setFormData({...formData,name:e.target.value})} className="input input-bordered w-full"/>
            <input type="text" placeholder="Phone" value={formData.phone}
              onChange={(e)=>setFormData({...formData,phone:e.target.value})} className="input input-bordered w-full"/>
            <input type="text" placeholder="Designation" value={formData.designation}
              onChange={(e)=>setFormData({...formData,designation:e.target.value})} className="input input-bordered w-full"/>
            <input type="text" placeholder="Program" value={formData.program}
              onChange={(e)=>setFormData({...formData,program:e.target.value})} className="input input-bordered w-full"/>
            <textarea placeholder="Problem Details" value={formData.problem}
              onChange={(e)=>setFormData({...formData,problem:e.target.value})} className="textarea textarea-bordered w-full"/>
            <button type="submit" className="btn btn-primary w-full">Submit Data</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default NonCrm;
