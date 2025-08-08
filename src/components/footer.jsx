import React from 'react';

export default function Footer() {
    return (
        <footer class="bg-gray-900 text-gray-300 px-6 py-10">
            <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

                <div>
                    <h2 class="text-xl font-bold text-white mb-4">LifePage</h2>
                    <p class="text-sm leading-relaxed">
                        LifePage Career Plan is a 14-hour personalized program that helps you explore and prepare for the right career path, guided by our Career Advisors.
                    </p>
                </div>

                {/* <!-- Quick Links --> */}
                <div>
                    <h3 class="text-white text-lg font-semibold mb-4">Quick Links</h3>
                    <ul class="space-y-2 text-sm">
                        <li><a href="#" class="hover:text-white transition">Home</a></li>
                        <li><a href="#" class="hover:text-white transition">About Us</a></li>
                        <li><a href="#" class="hover:text-white transition">Careers</a></li>
                        <li><a href="#" class="hover:text-white transition">Contact</a></li>
                    </ul>
                </div>

                {/* <!-- Services --> */}
                <div>
                    <h3 class="text-white text-lg font-semibold mb-4">Services</h3>
                    <ul class="space-y-2 text-sm">
                        <li><a href="#" class="hover:text-white transition">Career Plan</a></li>
                        <li><a href="#" class="hover:text-white transition">Skill Development</a></li>
                        <li><a href="#" class="hover:text-white transition">Workshops</a></li>
                        <li><a href="#" class="hover:text-white transition">Certifications</a></li>
                    </ul>
                </div>

                {/* <!-- Contact --> */}
                <div>
                    <h3 class="text-white text-lg font-semibold mb-4">Contact Us</h3>
                    <ul class="space-y-2 text-sm">
                        <li>Email: info@lifepage.in</li>
                        <li>Phone: +91 123 456 7890</li>
                        <li>Address: Dehradun, India</li>
                    </ul>
                </div>
            </div>

            <div class="border-t border-gray-700 mt-10 pt-6 text-center text-sm">
                <p>&copy; 2025 LifePage. All rights reserved.</p>
                <p class="mt-2">Follow us on:
                    <a href="#" class="text-yellow-400 hover:text-yellow-300 ml-2">Facebook</a>
                    <a href="#" class="text-yellow-400 hover:text-yellow-300 ml-2">Twitter</a>
                    <a href="#" class="text-yellow-400 hover:text-yellow-300 ml-2">Instagram</a>    
                </p>
            </div>
        </footer>

    );
}
