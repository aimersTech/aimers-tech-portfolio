"use client";
import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Linkedin,
  Send,
} from "lucide-react";

import toast from 'react-hot-toast';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [isSending, setIsSending] = useState(false);

  const services = [
    "Web Development",
    "App Development",
    "UI/UX Design",
    "Generative AI Development",
    "MVP",
    "Rapid Prototyping",
    "UX Research",
    "Visual Design",
    "Cloud",
  ];

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.type === "email" ? "email" : e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    const data = {
      service_id: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
      template_id: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
      user_id: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
      template_params: {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        services: selectedServices.join(", "),
      },
    };

    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        toast.success('Message sent successfully!');
        setFormData({ name: "", email: "", message: "" });
        setSelectedServices([]);
      } else {
        toast.error('Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error(error);
      toast.error('Something went wrong.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        {/* Header */}
        <div className="mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-700 mb-2">
            Contact Us
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-4 text-slate-900">
            You need a <span className="text-blue-600">partner</span>.
            <br />
            <span className="text-blue-600">We&apos;re </span>here to help.
          </h1>
          <p className="text-slate-600 text-base sm:text-lg max-w-xl">
            Ready to start your next project? We&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Side - Form */}
          <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
            <h2 className="text-xl sm:text-2xl font-bold mb-6 text-slate-900 relative inline-block">
              Send us a message
              <span className="block h-0.5 w-12 bg-blue-600 mt-1.5 rounded-full"></span>
            </h2>

            <div className="space-y-5 mb-8">
              <div>
                <label className="block text-slate-700 font-medium text-sm mb-2">Name</label>
                <input
                  name="name"
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3.5 bg-white text-slate-900 placeholder:text-slate-400 rounded-lg border border-slate-300
                           focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium text-sm mb-2">Email</label>
                <input
                  name="email"
                  type="email"
                  placeholder="Enter Email..."
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3.5 bg-white text-slate-900 placeholder:text-slate-400 rounded-lg border border-slate-300
                           focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium text-sm mb-2">Project</label>
                <textarea
                  name="message"
                  placeholder="Tell us about your project"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3.5 bg-white text-slate-900 placeholder:text-slate-400 rounded-lg border border-slate-300
                           focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 resize-none transition"
                />
              </div>
            </div>

            <h3 className="text-lg sm:text-xl font-bold mb-4 text-slate-900 relative inline-block">
              What can we help you with?
              <span className="block h-0.5 w-12 bg-blue-600 mt-1.5 rounded-full"></span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 mb-8">
              {services.map((service) => (
                <button
                  type="button"
                  key={service}
                  onClick={() => toggleService(service)}
                  className={`px-3 py-2.5 h-12 w-full rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 flex items-center justify-center text-center cursor-pointer
                    ${
                      selectedServices.includes(service)
                        ? "bg-blue-600 text-white border border-blue-600 shadow-xs"
                        : "bg-slate-50 text-slate-700 border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40"
                    }`}
                >
                  {service}
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 px-6 rounded-lg shadow-xs
                         transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              <span>{isSending ? "Sending..." : "Send Message"}</span>
              <Send size={18} />
            </button>
          </form>

           <div>
            {/* Underline heading */}
            <h2 className="text-xl sm:text-2xl font-bold mb-6 text-slate-900 relative inline-block">
              Contact Information
              <span className="block h-0.5 w-12 bg-blue-600 mt-1.5 rounded-full"></span>
            </h2>

            <div className="space-y-4 mb-10">
              {/* Email */}
              <div className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-slate-200 shadow-xs">
                <div className="p-2.5 bg-blue-50 border border-blue-100 rounded-xl">
                  <Mail className="text-blue-600 h-5 w-5" />
                </div>
                <div>
                  <p className="text-slate-900 font-semibold text-sm">Email</p>
                  <p className="text-slate-600 text-sm">aimers.tech.global@gmail.com</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-slate-200 shadow-xs">
                <div className="p-2.5 bg-blue-50 border border-blue-100 rounded-xl">
                  <Phone className="text-blue-600 h-5 w-5" />
                </div>
                <div>
                  <p className="text-slate-900 font-semibold text-sm">Phone</p>
                  <p className="text-slate-600 text-sm">+8801780159656</p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-slate-200 shadow-xs">
                <div className="p-2.5 bg-blue-50 border border-blue-100 rounded-xl">
                  <MapPin className="text-blue-600 h-5 w-5" />
                </div>
                <div>
                  <p className="text-slate-900 font-semibold text-sm">Address</p>
                  <p className="text-slate-600 text-sm">
                    Khagan Bazar, Ashulia, Savar, Dhaka
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mb-10">
              <h3 className="text-lg sm:text-xl font-bold mb-4 text-slate-900">
                Follow Us On
              </h3>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://www.facebook.com/profile.php?id=61578696980378"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-xl border border-slate-200 hover:border-sky-400
                           transition-all duration-200 hover:bg-blue-50 shadow-xs"
                >
                  <Facebook className="text-blue-600 h-5 w-5" />
                </a>

                <a
                  href="https://www.instagram.com/aimers.tech.global/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-xl border border-slate-200 hover:border-sky-400
                           transition-all duration-200 hover:bg-blue-50 shadow-xs"
                >
                  <Instagram className="text-blue-600 h-5 w-5" />
                </a>

                <a
                  href="https://www.linkedin.com/company/aimers-tech-global"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-xl border border-slate-200 hover:border-sky-400
                           transition-all duration-200 hover:bg-blue-50 shadow-xs"
                >
                  <Linkedin className="text-blue-600 h-5 w-5" />
                </a>

                <a
                  href="https://www.youtube.com/@aimers.tech.global"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-xl border border-slate-200 hover:border-sky-400
                           transition-all duration-200 hover:bg-blue-50 shadow-xs"
                >
                  <Youtube className="text-blue-600 h-5 w-5" />
                </a>

                <a
                  href="https://x.com/aimerstech_dd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-xl border border-slate-200 hover:border-sky-400
                           transition-all duration-200 hover:bg-blue-50 shadow-xs"
                >
                  <Twitter className="text-blue-600 h-5 w-5" />
                </a>
              </div>
            </div>

            {/* CTA Box */}
            <div className="p-8 bg-white rounded-2xl border border-slate-200 shadow-xs">
              <h4 className="text-slate-900 font-bold text-lg mb-2">
                Ready to get started?
              </h4>
              <p className="text-slate-600 mb-6 leading-relaxed text-sm">
                Schedule a free consultation to discuss your project requirements
                and get a personalized quote.
              </p>
              <button className="w-full bg-transparent border-2 border-blue-600 text-blue-700
                               hover:bg-blue-600 hover:text-white font-semibold py-3 px-6 rounded-lg
                               transition-all duration-200 cursor-pointer">
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
