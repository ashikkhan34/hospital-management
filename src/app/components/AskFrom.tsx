"use client";
import React, { useState } from "react";

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

type ErrorState = {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
};

const AskForm = () => {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState<ErrorState>({});
  const [success, setSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: ErrorState = {};

    if (!form.name) newErrors.name = "The name is required.";
    if (!form.email) newErrors.email = "The email is required.";
    if (!form.phone) newErrors.phone = "The phone number is required.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSuccess(false);
      return;
    }

    setSuccess(true);
    setForm({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
    setErrors({});
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-md  overflow-hidden">
      {/* Header */}
      <div className="bg-[#7f6ac8] py-4">
        <h2 className="text-center text-white text-xl font-semibold">
          Ask us anything!
        </h2>
      </div>

      {/* Success Alert */}
      {success && (
        <div className="bg-green-100 text-green-700 text-sm px-6 py-3">
          Your message has been submitted successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Name */}
        <div>
          <label className="block text-xs font-semibold mb-1">
            * FULL NAME
          </label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Adam Smith"
            className="w-full bg-gray-100 px-4 py-3 rounded-md text-sm"
          />
          {errors.name && (
            <p className="text-xs text-red-500 text-right mt-1">
              {errors.name}
            </p>
          )}
        </div>

        {/* Email & Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">* EMAIL</label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="e.g. adamsmith@company.com"
              className="w-full bg-gray-100 px-4 py-3 rounded-md text-sm"
            />
            {errors.email && (
              <p className="text-xs text-red-500 text-right mt-1">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">
              * PHONE NUMBER
            </label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="e.g. 123-456-7890"
              className="w-full bg-gray-100 px-4 py-3 rounded-md text-sm"
            />
            {errors.phone && (
              <p className="text-xs text-red-500 text-right mt-1">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        {/* Message */}
        <div>
          <label className="block text-xs font-semibold mb-1">MESSAGE</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={4}
            placeholder="Your message"
            className="w-full bg-gray-100 px-4 py-3 rounded-md text-sm resize-none"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="bg-blue-200 hover:bg-blue-300 px-8 py-3 rounded-md font-medium"
        >
          Submit
        </button>
        <span className="text-xs ml-3">
          By clicking the button you agree to the{" "}
          <span className="text-blue-500 underline">Privacy Policy</span> and{" "}
          <span className="text-blue-500 underline">Terms of Service</span> .
        </span>
      </form>
    </div>
  );
};

export default AskForm;
