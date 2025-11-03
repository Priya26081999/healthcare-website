import React from 'react'
import  { useState } from "react";
import { Facebook,Star, Linkedin, Twitter, Stethoscope, HeartPulse, Building2, Pill,  MapPin, Mail, X ,User,Phone,Calendar,CheckCircle, Globe} from "lucide-react";
import d1 from '../assets/d1.jpg'
import d4 from '../assets/d4.jpg'
import  d2 from '../assets/d2.jpg'

const Healthcare = () => {

     const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  const handleBookAppointment = (e) => {
    e.preventDefault();
  setMessage(
  <div className="flex items-center justify-center gap-2 text-emerald-400 font-medium mt-4 animate-fadeIn">
    <CheckCircle className="text-emerald-400" size={20} />
    Appointment booked successfully!
  </div>
);
   
  };

  return (
    <div>
        
        <div className="bg-slate-950 text-white font-sans scroll-smooth">
    
    

<nav className="fixed top-0 left-0 w-full bg-slate-900/90 backdrop-blur-md border-b border-slate-800 z-50 shadow-lg">
  <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
    
  
    <div className="flex items-center gap-2">
      <div className="bg-emerald-500/10 p-2 rounded-full border border-emerald-400/30">
        <HeartPulse size={22} className="text-emerald-400" />
      </div>
      <h1 className="text-2xl font-bold text-emerald-400 tracking-wide">Healix</h1>
    </div>

  
    <ul className="flex gap-6 text-sm text-slate-300">
      <li>
        <a href="#home" className="hover:text-emerald-400 transition">Home</a>
      </li>
      <li>
        <a href="#about" className="hover:text-emerald-400 transition">About</a>
      </li>
      <li>
        <a href="#services" className="hover:text-emerald-400 transition">Services</a>
      </li>
      <li>
        <a href="#contact" className="hover:text-emerald-400 transition">Contact</a>
      </li>
    </ul>
  </div>
</nav>
 

    
      

     
       
    <section
  id="home"
  className="relative min-h-screen flex items-center justify-center text-center text-white overflow-hidden"
>

  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1600959907703-125ba1374c3a?auto=format&fit=crop&w=1600&q=80')",
    }}
  ></div>

  
  <div className="absolute inset-0 bg-gradient-to-br from-slate-950/80 via-slate-900/70 to-emerald-900/70"></div>

 
  <div className="relative z-10 px-6 md:px-12 max-w-3xl mx-auto flex flex-col items-center space-y-6">
  
    <div className="bg-emerald-500/15 p-4 rounded-full border border-emerald-400/50 shadow-lg backdrop-blur-sm">
      <Stethoscope size={46} className="text-emerald-400" />
    </div>

   
    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
      Your <span className="text-emerald-400">Health</span>, <br />
      Our <span className="text-cyan-300">Commitment</span>
    </h1>

    
    <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-xl">
      Compassionate care. Modern medicine. Trusted doctors dedicated to your
      health, every step of the way.
    </p>

  
    <div className="flex flex-col sm:flex-row gap-4 justify-center mt-4">
     
      <button
        onClick={() => setShowForm(true)}
        className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-md shadow-md transition-all text-sm font-medium flex items-center gap-2 hover:shadow-emerald-500/30"
      >
        <Calendar className="w-4 h-4" />
        Book Appointment
      </button>

     
      <a
        href="https://www.who.int/"
        target="_blank"
        rel="noopener noreferrer"
        className="border border-emerald-400 hover:bg-emerald-500/20 text-emerald-400 px-5 py-2.5 rounded-md transition-all text-sm font-medium flex items-center gap-2"
      >
        <Globe className="w-4 h-4" />
        Visit WHO
      </a>
    </div>
  </div>

  
  <div className="absolute bottom-6 right-6 text-emerald-400/40 animate-pulse hidden md:block">
    <HeartPulse size={48} />
  </div>
</section>









 
<section id="about" className="py-16 bg-slate-750 text-center px-6">
 
  <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white-400">
    About <span className="text-emerald-500">Us</span>
  </h2>
  <p className="text-white-600 max-w-2xl mx-auto mb-12">
    At <span className="font-semibold text-emerald-500">Healix Healthcare</span>, 
    we combine advanced medical technology with compassionate care to make every 
    patient’s journey smooth and comfortable. Your well-being is our top priority.
  </p>

  
  <h3 className="text-2xl font-semibold mb-8 text-orange-400">Our Professional Doctors</h3>


  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
  
    <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
      <img
        src={d2}
        alt="Dr. Sarah"
        className="w-32 h-32 object-cover rounded-full mx-auto mb-4 border-4 border-emerald-500"
      />
      <h4 className="text-lg font-bold text-slate-800">Dr. Sarah Johnson</h4>
      <p className="text-emerald-500 text-sm mb-2">Cardiologist</p>
      <p className="text-slate-500 text-sm">
        Expert in preventive cardiology and patient wellness management.
      </p>
    </div>

 
    <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
      <img
        src={d1}
        alt="Dr. Raj"
        className="w-32 h-32 object-cover rounded-full mx-auto mb-4 border-4 border-emerald-500"
      />
      <h4 className="text-lg font-bold text-slate-800">Dr. Raj Mehta</h4>
      <p className="text-emerald-500 text-sm mb-2">Neurologist</p>
      <p className="text-slate-500 text-sm">
        Passionate about improving brain health and patient recovery.
      </p>
    </div>

   
    <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
      <img
        src={d4}
        alt="Dr. Smith"
        className="w-32 h-32 object-cover rounded-full mx-auto mb-4 border-4 border-emerald-500"
      />
      <h4 className="text-lg font-bold text-slate-800">Dr. Smith Carter</h4>
      <p className="text-emerald-500 text-sm mb-2">Pediatrician</p>
      <p className="text-slate-500 text-sm">
        Dedicated to providing the best care for children and families.
      </p>
    </div>
  </div>
</section>


      

     
      
     
<section id="services" className="bg-slate-900 py-16 px-6">
  <div className="max-w-6xl mx-auto text-center">
    <h2 className="text-3xl font-bold text-emerald-400 mb-4">Our Services</h2>
    <p className="text-slate-400 max-w-2xl mx-auto mb-10 text-sm md:text-base">
      At Healix, we combine innovation and compassion to deliver personalized care and support 
      at every stage of your wellness journey.
    </p>

    <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
      {[
        {
          icon: <Stethoscope size={36} />,
          title: "Online Consultation",
          text: "Talk to expert doctors anytime through secure video calls.",
        },
        {
          icon: <HeartPulse size={36} />,
          title: "Emergency Care",
          text: "24/7 emergency response with trusted professionals on call.",
        },
        {
          icon: <Building2 size={36} />,
          title: "Health Checkups",
          text: "Comprehensive medical tests with instant digital reports.",
        },
        {
          icon: <Pill size={36} />,
          title: "Pharmacy Support",
          text: "Order prescribed medicines online and get doorstep delivery.",
        },
      ].map((srv, i) => (
        <div
          key={i}
          className="bg-slate-800 p-6 rounded-2xl shadow-lg hover:shadow-emerald-500/20 
                     hover:-translate-y-2 transform transition duration-300 ease-in-out"
        >
          <div className="text-emerald-400 mb-4 flex justify-center">{srv.icon}</div>
          <h3 className="text-lg font-semibold mb-2">{srv.title}</h3>
          <p className="text-slate-400 text-sm">{srv.text}</p>
        </div>
      ))}
    </div>
  </div>
</section>





<section id="reviews" className="bg-gradient-to-b from-slate-900 to-slate-950 py-16 px-6">
  <div className="max-w-6xl mx-auto text-center">
    <h2 className="text-3xl font-bold text-emerald-400 mb-4">What Our Patients Say</h2>
    <p className="text-slate-400 max-w-2xl mx-auto mb-10 text-sm md:text-base">
      Real stories from patients who’ve experienced the care, compassion, and quality that Healix stands for.
    </p>

    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
      {[
        {
          text: `"Healix doctors truly care! I had a seamless online consultation and received proper guidance instantly. Highly recommended!"`,
          name: "Priya Sharma",
          role: "Online Consultation",
          img: "https://randomuser.me/api/portraits/women/45.jpg",
        },
        {
          text: `"The emergency team was quick to respond and ensured immediate attention — truly life-saving service. I’m forever grateful!"`,
          name: "Rahul Verma",
          role: "Emergency Care",
          img: "https://randomuser.me/api/portraits/men/32.jpg",
        },
        {
          text: `"Very professional staff. My health checkup was smooth, and the digital reports arrived faster than expected."`,
          name: "Sneha Kapoor",
          role: "Health Checkup",
          img: "https://randomuser.me/api/portraits/women/68.jpg",
        },
      ].map((review, i) => (
        <div
          key={i}
          className="bg-slate-900 p-6 rounded-2xl shadow-lg hover:shadow-emerald-500/20 
                     transform hover:-translate-y-2 transition duration-300 ease-in-out"
        >
          <p className="text-slate-300 text-sm mb-4 italic leading-relaxed">{review.text}</p>
          
          <div className="flex flex-col items-center">
            <img
              src={review.img}
              alt="Patient"
              className="w-14 h-14 rounded-full mb-2 border-2 border-emerald-500 shadow-md"
            />
            <h4 className="font-semibold text-white">{review.name}</h4>
            <p className="text-emerald-400 text-xs mb-2">{review.role}</p>

           
            <div className="flex justify-center gap-1 text-amber-400">
              {[...Array(5)].map((_, index) => (
                <Star key={index} size={16} fill="currentColor" />
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>







    
      <section
      id="contact"
      className="relative bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 py-20 px-6"
    >
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-emerald-400 mb-4">
          Get in Touch
        </h2>
        <p className="text-slate-400 mb-8 text-sm md:text-base max-w-2xl mx-auto">
          Have questions or need to book an appointment? Our healthcare team is
          always here to support your wellness journey.
        </p>

        <button
          onClick={() => setShowForm(true)}
          className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-full shadow-md 
                     transition-all duration-300 hover:shadow-emerald-500/30 hover:scale-105"
        >
          Book an Appointment
        </button>
      </div>

    
      {showForm && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50 animate-fadeIn">
          <div className="bg-slate-900 p-6 sm:p-8 rounded-2xl shadow-2xl w-80 sm:w-96 relative border border-emerald-500/20">
            
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-3 right-3 text-slate-400 hover:text-emerald-400 transition"
            >
              <X size={22} />
            </button>

            <h3 className="text-xl font-semibold mb-5 text-white">
              Book Appointment
            </h3>

            <form
              onSubmit={handleBookAppointment}
              className="flex flex-col gap-4"
            >
          
              <div className="relative">
                <User
                  size={18}
                  className="absolute left-3 top-3 text-emerald-400"
                />
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  className="w-full p-2 pl-10 rounded-md bg-slate-800 text-white placeholder-slate-400 focus:ring-2 focus:ring-emerald-500 outline-none transition"
                />
              </div>

             
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3 top-3 text-emerald-400"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  className="w-full p-2 pl-10 rounded-md bg-slate-800 text-white placeholder-slate-400 focus:ring-2 focus:ring-emerald-500 outline-none transition"
                />
              </div>

          
              <div className="relative">
                <Phone
                  size={18}
                  className="absolute left-3 top-3 text-emerald-400"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  required
                  className="w-full p-2 pl-10 rounded-md bg-slate-800 text-white placeholder-slate-400 focus:ring-2 focus:ring-emerald-500 outline-none transition"
                />
              </div>

            
              <div className="relative">
                <Calendar
                  size={18}
                  className="absolute left-3 top-3 text-emerald-400"
                />
                <input
                  type="date"
                  required
                  className="w-full p-2 pl-10 rounded-md bg-slate-800 text-white placeholder-slate-400 focus:ring-2 focus:ring-emerald-500 outline-none transition"
                />
              </div>

              <button
                type="submit"
                className="bg-emerald-500 hover:bg-emerald-600 text-white py-2 rounded-md shadow-lg 
                           transition hover:shadow-emerald-500/30 hover:scale-105"
              >
                Confirm Appointment
              </button>
            </form>

            {message && (
              <p className="text-emerald-400 mt-4 text-sm text-center animate-fadeIn">
                {message}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
     

       <footer className="bg-slate-900 border-t border-slate-700 text-slate-300 py-6">
  <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
    
 
    <div className="text-center md:text-left">
      <h3 className="text-xl font-bold text-emerald-500">Healix</h3>
      <p className="text-sm text-slate-400 mt-1">
       Caring for your health with compassion and innovation.
      </p>
    </div>

   
    <div className="text-center md:text-right space-y-1">
      <p className="flex justify-center md:justify-end items-center gap-2 text-sm">
        <MapPin size={16} className="text-emerald-400" />
        123 Wellness Ave, Health City
      </p>
      <p className="flex justify-center md:justify-end items-center gap-2 text-sm">
        <Mail size={16} className="text-emerald-400" />
        support@healix.com
      </p>
    </div>

  </div>

  
  <div className="flex justify-center mt-4 gap-3">
    <a
      href="#"
      className="p-2 rounded-full bg-slate-800 hover:bg-emerald-500/10 hover:text-emerald-400 border border-slate-700 hover:border-emerald-400 transition transform hover:scale-110 shadow-sm"
    >
      <Twitter size={20} />
    </a>
    <a
      href="#"
      className="p-2 rounded-full bg-slate-800 hover:bg-emerald-500/10 hover:text-emerald-400 border border-slate-700 hover:border-emerald-400 transition transform hover:scale-110 shadow-sm"
    >
      <Facebook size={20} />
    </a>
    <a
      href="#"
      className="p-2 rounded-full bg-slate-800 hover:bg-emerald-500/10 hover:text-emerald-400 border border-slate-700 hover:border-emerald-400 transition transform hover:scale-110 shadow-sm"
    >
      <Linkedin size={20} />
    </a>
  </div>

 
  <div className="text-center text-sm text-slate-500 mt-4 border-t border-slate-800 pt-3">
    © {new Date().getFullYear()} Healix Healthcare. All rights reserved.
  </div>
</footer>

      
    </div>
  

    </div>
  )
}

export default Healthcare;
