import React, { useState, ChangeEvent } from "react";
import { IoIosArrowBack } from "react-icons/io";
import { useAppDispatch } from "../../hooks/redux-hooks";
import { useNavigate } from "react-router-dom";
import { reportCase } from "../../slices/statsSlice";
const Reporting = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    phonenumber: "",
    gender: "",
    incident: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async () => {
    // e.preventDefault();
    const action = await dispatch(reportCase(formData));
    if (reportCase.fulfilled.match(action)) {
      setFormData({
        firstname: "",
        lastname: "",
        phonenumber: "",
        gender: "",
        incident: "",
      });
    }
  };
  const action = () => {
    navigate(-1);
  };

  return (
    <div className="max-w-2xl mx-auto py-6 px-4">
      <div
        onClick={() => {
          action();
        }}
        className="mb-6 flex items-center gap-2 text-amber-400 hover:text-amber-300 cursor-pointer w-fit transition-colors"
      >
        <IoIosArrowBack className="w-6 h-6 p-1 bg-[#17171c] border border-amber-500/30 rounded-full" />
        <span className="text-sm font-semibold">Back</span>
      </div>

      <div className="bg-[#17171c] border border-amber-500/25 rounded-2xl p-8 shadow-2xl flex flex-col items-center gap-5">
        <h2 className="font-serif-legal text-2xl font-bold text-white text-center">
          Report an Incident
        </h2>
        <p className="text-slate-400 text-xs text-center -mt-2 mb-2">
          File an official legal assistance report with our response system.
        </p>

        <div className="w-full flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-300">First Name</label>
          <input
            style={{ backgroundColor: "#121215", color: "#ffffff", border: "1px solid rgba(212, 175, 55, 0.25)" }}
            className="focus:border-amber-400 w-full h-11 rounded-xl p-3 text-sm outline-none transition-all placeholder:text-slate-500"
            placeholder="First Name"
            type="text"
            name="firstname"
            value={formData.firstname}
            onChange={handleChange}
          />
        </div>

        <div className="w-full flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-300">Last Name</label>
          <input
            style={{ backgroundColor: "#121215", color: "#ffffff", border: "1px solid rgba(212, 175, 55, 0.25)" }}
            className="focus:border-amber-400 w-full h-11 rounded-xl p-3 text-sm outline-none transition-all placeholder:text-slate-500"
            placeholder="Last Name"
            type="text"
            name="lastname"
            value={formData.lastname}
            onChange={handleChange}
          />
        </div>

        <div className="w-full flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-300">Phone Number</label>
          <input
            style={{ backgroundColor: "#121215", color: "#ffffff", border: "1px solid rgba(212, 175, 55, 0.25)" }}
            className="focus:border-amber-400 w-full h-11 rounded-xl p-3 text-sm outline-none transition-all placeholder:text-slate-500"
            placeholder="Phone Number"
            type="text"
            name="phonenumber"
            value={formData.phonenumber}
            onChange={handleChange}
          />
        </div>

        <div className="w-full flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-300">Gender</label>
          <select
            style={{ backgroundColor: "#121215", color: "#ffffff", border: "1px solid rgba(212, 175, 55, 0.25)" }}
            className="focus:border-amber-400 w-full h-11 rounded-xl px-3 text-sm outline-none transition-all"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        <div className="w-full flex flex-col gap-1">
          <label htmlFor="incident" className="text-xs font-medium text-slate-300">
            In-depth description of the incident including location:
          </label>
          <textarea
            rows={4}
            style={{ backgroundColor: "#121215", color: "#ffffff", border: "1px solid rgba(212, 175, 55, 0.25)" }}
            className="focus:border-amber-400 rounded-xl p-3 w-full text-sm outline-none transition-all placeholder:text-slate-500"
            placeholder="Provide details about what happened..."
            id="incident"
            name="incident"
            value={formData.incident}
            onChange={handleChange}
          ></textarea>
        </div>

        <button
          className="bg-gradient-gold text-black font-bold text-sm tracking-wider uppercase shadow-gold hover:opacity-95 active:scale-[0.99] transition-all w-full h-12 rounded-xl mt-2 cursor-pointer"
          onClick={handleSubmit}
        >
          SUBMIT INCIDENT REPORT
        </button>
      </div>
    </div>
  );
};

export default Reporting;
