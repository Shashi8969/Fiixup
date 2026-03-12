import { MapPin, Phone, Mail, Clock } from "lucide-react";
import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";

export function Contact() {

const form = useRef<HTMLFormElement>(null);

const [loading, setLoading] = useState(false);
const [showSuccess, setShowSuccess] = useState(false);
const [showError, setShowError] = useState(false);

const sendEmail = (e: React.FormEvent) => {
e.preventDefault();

if (!form.current) return;

setLoading(true);

emailjs.sendForm(
  import.meta.env.VITE_EMAILJS_SERVICE_ID,
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  form.current,
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY
)

.then(() => {

setLoading(false);
setShowSuccess(true);

form.current?.reset();

setTimeout(() => {
setShowSuccess(false);
}, 4000);

})

.catch((error) => {

console.error(error);

setLoading(false);
setShowError(true);

setTimeout(() => {
setShowError(false);
}, 4000);

});

};

return (

<section id="contact" className="py-20 bg-white">

<div className="container mx-auto px-4">

<div className="text-center mb-16">
<h2 className="text-3xl md:text-4xl font-bold mb-4">
Get In Touch
</h2>

<p className="text-lg text-gray-600 max-w-2xl mx-auto">
Book your doorstep service now or reach out with any questions.
We're available 24/7 across Bangalore!
</p>
</div>

<div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">

{/* Contact Info */}

<div className="space-y-6">

<div className="flex items-start gap-4">
<div className="bg-blue-100 p-3 rounded-lg">
<MapPin className="w-6 h-6 text-blue-600"/>
</div>
<div>
<h3 className="font-semibold mb-1">Service Area</h3>
<p className="text-gray-600">
All across Bangalore <br/>
Doorstep service available citywide
</p>
</div>
</div>

<div className="flex items-start gap-4">
<div className="bg-blue-100 p-3 rounded-lg">
<Phone className="w-6 h-6 text-blue-600"/>
</div>
<div>
<h3 className="font-semibold mb-1">Phone (24/7)</h3>
<p className="text-gray-600">+91 87227 77367</p>
</div>
</div>

<div className="flex items-start gap-4">
<div className="bg-blue-100 p-3 rounded-lg">
<Mail className="w-6 h-6 text-blue-600"/>
</div>
<div>
<h3 className="font-semibold mb-1">Email</h3>
<p className="text-gray-600">support@fiixup.com</p>
</div>
</div>

<div className="flex items-start gap-4">
<div className="bg-blue-100 p-3 rounded-lg">
<Clock className="w-6 h-6 text-blue-600"/>
</div>
<div>
<h3 className="font-semibold mb-1">Service Hours</h3>
<p className="text-gray-600">
24/7 Service Available <br/>
Emergency & Regular Bookings <br/>
All Days of the Week
</p>
</div>
</div>

</div>

{/* Contact Form */}

<div className="bg-gray-50 p-8 rounded-xl" id="contact-form">

<h3 className="text-xl font-semibold mb-6">
Book Doorstep Service
</h3>

<form ref={form} onSubmit={sendEmail} className="space-y-4">

<div>
<label className="block text-sm font-medium mb-2">
Name
</label>

<input
type="text"
name="name"
required
placeholder="Your name"
className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600"
/>

</div>

<div>
<label className="block text-sm font-medium mb-2">
Phone
</label>

<input
type="tel"
name="phone"
required
placeholder="+91 87227 77367"
className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600"
/>

</div>

<div>
<label className="block text-sm font-medium mb-2">
Vehicle Type
</label>

<select
name="vehicle"
required
className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600"
>

<option value="">Select vehicle type</option>
<option>Car</option>
<option>Bike</option>

</select>

</div>

<div>
<label className="block text-sm font-medium mb-2">
Service Needed
</label>

<select
name="service"
required
className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600"
>

<option value="">Select a service</option>
<option>General Repair</option>
<option>Brake Service</option>
<option>Oil Change</option>
<option>Engine Diagnostics</option>
<option>AC Service</option>
<option>Battery & Electrical</option>
<option>Regular Maintenance</option>
<option>Emergency Breakdown</option>

</select>

</div>

<div>
<label className="block text-sm font-medium mb-2">
Location in Bangalore
</label>

<input
type="text"
name="location"
required
placeholder="e.g., Koramangala, Whitefield"
className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600"
/>

</div>

<div>
<label className="block text-sm font-medium mb-2">
Message
</label>

<textarea
name="message"
rows={3}
placeholder="Describe your issue or requirements..."
className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600"
/>

</div>

<button
type="submit"
disabled={loading}
className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold disabled:opacity-60"
>

{loading ? "Sending Request..." : "Book Service Now"}

</button>

</form>

</div>

</div>

</div>

{/* Success Notification */}

{showSuccess && (

<div className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-4 rounded-xl shadow-lg flex items-center gap-3 z-50">

<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/>
</svg>

Service request sent successfully!

</div>

)}

{/* Error Notification */}

{showError && (

<div className="fixed bottom-6 right-6 bg-red-500 text-white px-6 py-4 rounded-xl shadow-lg flex items-center gap-3 z-50">

<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
</svg>

Failed to send request. Please try again.

</div>

)}

</section>

);

}