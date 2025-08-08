// CareerPlan.js
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

export default function CareerPlan({ show, onHide }) {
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
                  <Dialog.Title as="h3" className="text-2xl font-semibold text-gray-900">
                    LifePage Career Plan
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
                  <img src="plan_summary.webp" alt="Summary" className="w-full rounded-lg" />
                  <img src="plan_process.webp" alt="Process" className="w-full rounded-lg mt-2" />
                  <p className="text-gray-700">
                    Next: guide you on how to get into your chosen career …
                  </p>
                  <p className="text-gray-700">
                    LifePage Plan goes beyond “study Architecture”—it outlines certifications, trainings…
                  </p>
                  <p className="text-gray-700">
                    Your LifePage Career Advisor facilitates your guided introspection so that you systematically
                    explore various Career options to arrive at a well thought out Career choice.
                  </p>
                  <p className="text-gray-700">
                    Next: your Advisor helps you figure out how you will get into your chosen Career and how will you
                    develop the skills needed for success in your Chosen Career.
                  </p>
                  <p className="text-gray-700">
                    LifePage Plan will not stop at saying "to become an Architect study Architecture". It will guide
                    you on which Certifications, Trainings and Other items you need to do along with your Architecture
                    education to become the world's best Architect.
                  </p>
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
  );
}
