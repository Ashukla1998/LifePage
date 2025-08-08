import React from 'react'
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
export default function Learn({ show, onHide }) {
    return (
        <Transition.Root show={show} as={Fragment}>
            <Dialog as="div" className="relative z-50" onClose={onHide}>
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300" leave="ease-in duration-200"
                    enterFrom="opacity-0" enterTo="opacity-100"
                    leaveFrom="opacity-100" leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-gray-800 bg-opacity-50 transition-opacity" />
                </Transition.Child>

                <div className="fixed inset-0 z-50 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300" leave="ease-in duration-200"
                            enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                            enterTo="opacity-100 translate-y-0 sm:scale-100"
                            leaveFrom="opacity-100 translate-y-0 sm:scale-100"
                            leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                        >
                            <Dialog.Panel className="relative bg-white rounded-2xl text-left shadow-xl transform transition-all sm:my-8 sm:w-full sm:max-w-3xl p-6">
                                <div className="flex justify-between items-center border-b pb-4">
                                    <Dialog.Title as="h3" className="text-2xl font-semibold text-gray-900  text-center">
                                        Join hand With us!
                                    </Dialog.Title>
                                    <button
                                        onClick={onHide}
                                        className="text-gray-400 hover:text-gray-600 transition"
                                    >
                                        <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                                    </button>
                                </div>

                                <div className="mt-4 space-y-4">
                                    <h4 className="text-xl font-semibold text-indigo-600">14‑hour personalized guidance program</h4>
                                    <p className="text-sm text-gray-700 font-medium">
                                        Career Counselling | Career Counselor
                                    </p>
                                    <p className="text-gray-600">
                                        Your LifePage Career Advisor facilitates guided introspection …
                                    </p>
                                    <img src="fotter.webp" alt="Summary" className="w-full rounded-lg" />
                                    <img src="lifepage.jpg" alt="Process" className="w-full rounded-lg mt-2" />
                                </div>

                                <div className="mt-8 space-y-8">
                                    <h4 className="text-2xl font-bold text-indigo-600 text-center">Learn About Us</h4>

                                    {/* Explore Careers Button */}
                                    <div className="text-center">
                                        <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg shadow hover:bg-indigo-700 transition">
                                            Explore all Career Options →
                                        </button>
                                    </div>

                                    {/* Profiles Section */}
                                    <div>
                                        <h5 className="text-lg font-semibold text-gray-800 mb-2">Profiles Of</h5>
                                        <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                                            <li><strong>Siddharth Deoli</strong> – Captain | Teekay Shipping Ltd</li>
                                            <li><strong>Raman Nautiyal</strong> – Scientist E | ICFRE</li>
                                            <li><strong>Arjun Sharan</strong> – Outdoor Instructor | Fairthorne Manor</li>
                                            <li><strong>Dheeraj Sajwan</strong> – News Reporter | Hnn 24*7</li>
                                            <li><strong>Shanel Petit</strong> – Journalist | Europe 1</li>
                                        </ul>
                                        <div className="text-right mt-2">
                                            <button className="text-indigo-600 font-medium hover:underline">
                                                Explore all 1,147 LifePage Members →
                                            </button>
                                        </div>
                                    </div>

                                    {/* Blog Articles */}
                                    <div>
                                        <h5 className="text-lg font-semibold text-gray-800 mb-2">Read About</h5>
                                        <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                                            <li>The App that will help you find which Career is best for you</li>
                                            <li>How and Why of choosing a Career</li>
                                            <li>3 Fundamental problems with Career Guidance</li>
                                            <li>Top 5 Career & Education trends post-Corona</li>
                                        </ul>
                                        <div className="text-right mt-2">
                                            <button className="text-indigo-600 font-medium hover:underline">
                                                Explore the LifePage Blog →
                                            </button>
                                        </div>
                                    </div>

                                    {/* External Career Articles */}
                                    <div>
                                        <h5 className="text-lg font-semibold text-gray-800 mb-2">Interesting Career Articles</h5>
                                        <ul className="list-disc list-inside text-blue-600 space-y-1 ml-4">
                                            <li><a href="https://www.vingle.net/posts/2949088" target="_blank" rel="noopener noreferrer" className="hover:underline">Career in Dentistry</a></li>
                                            <li><a href="https://paste.gg/p/anonymous/ed5db0efc74647fc84c0bdbdf878cf6c" target="_blank" rel="noopener noreferrer" className="hover:underline">Career in Computer Coding</a></li>
                                            <li><a href="https://write.as/qxa91k4umf3df1fv.md" target="_blank" rel="noopener noreferrer" className="hover:underline">Career in Relaxation Therapy</a></li>
                                            <li><a href="https://telegra.ph/Is-Hair-Styling-a-good-Career-option-12-28" target="_blank" rel="noopener noreferrer" className="hover:underline">Career in Hair Styling</a></li>
                                            <li><a href="https://articledirectoryproject.com/?p=303705&preview=true&_preview_nonce=342e3919c4" target="_blank" rel="noopener noreferrer" className="hover:underline">Career in Makeup Artistry</a></li>
                                        </ul>
                                    </div>

                                    {/* Cities Section */}
                                    <div>
                                        <h5 className="text-lg font-semibold text-gray-800 mb-2">Career Counselling in:</h5>
                                        <div className="flex flex-wrap gap-2 text-gray-700">
                                            {['Jaipur', 'Ghaziabad', 'Santa Barbara', 'Hanzhong', 'Itabuna'].map(city => (
                                                <span
                                                    key={city}
                                                    className="bg-gray-100 px-3 py-1 rounded-full text-sm shadow-sm"
                                                >
                                                    {city}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>


                                <div className="mt-6 flex justify-end pt-4 border-t">
                                    <button
                                        onClick={onHide}
                                        className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-100 focus:outline-none"
                                    >
                                        Close
                                    </button>
                                </div>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition.Root>
    )
}
