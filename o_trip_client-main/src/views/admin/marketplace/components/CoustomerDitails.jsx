import React from "react";
import { useState } from "react";
import InternationalPackage from "./InternationalPackage";
import DomesticPackage from "./DomesticPackage";
import HotelBoking from "./HotelBoking";
import Visa from "./Visa";
import Card from "components/card";
import { Validation } from "./Validation";

export default function CoustomerDitails() {
  // State to manage form data
  const [showInternationalPackage, setShowInternationalPackage] =
    useState(false);
  const [showDomesticPackage, setShowDomesticPakage] = useState(false);
  const [showHotelBoking, setShowHotelBoking] = useState(false);
  const [showVisa, setShowVisa] = useState(false);

  const [formData, setFormData] = useState({
    customerName: "",
    invoiceDate: "",
    address: "",
    invoicedueDate: "",
    gstNumber: "",
    narration: "",
    country: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    //DropDown Pages Actions
    if (name === "country") {
      setShowInternationalPackage(false);
      setShowDomesticPakage(false);
      setShowHotelBoking(false);
      setShowVisa(false);
      if (value === "InternationalPackage") {
        setShowInternationalPackage(true);
      } else if (value === "DomesticPackage") {
        setShowDomesticPakage(true);
      } else if (value === "HotelBoking") {
        setShowHotelBoking(true);
      } else if (value === "Visa") {
        setShowVisa(true);
      }
    }

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   console.log('Form Data:', formData);
  //   // You can perform further actions, such as sending the data to an API or processing it as needed.
  // };

  //Validation Code
  const {
    FullnameValidation,

    AddressValidation,

    GSTnumberValidation,
  } = Validation();

  return (
    <Card extra={"w-full pb-10 p-4 h-full"}>
      <form style={{ padding: "40px 40px" }}>
        <div class="border-b border-gray-900/10 pb-12">
          <h2 class="text-center text-base font-semibold leading-7 text-gray-900">
            Enter Customer Details
          </h2>

          <div class="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
            <div class="sm:col-span-3">
              <label
                for="first-name"
                class="block text-sm font-medium leading-6 text-gray-900"
              >
                Customer Name<sup className="mb-2 text-red-500">*</sup>
              </label>
              <div class="mt-2">
                <input
                  type="text"
                  name="customerName"
                  id="customerName"
                  class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
                  onKeyUp={FullnameValidation}
                  onChange={handleInputChange}
                  value={formData.name}
                />
              </div>
              <span id="fullnamevalidation"></span>
            </div>
            <div class="sm:col-span-3">
              <label
                for="travel-date"
                class="block text-sm font-medium leading-6 text-gray-900"
              >
                Invoice Date<sup className="mb-2 text-red-500">*</sup>
              </label>
              <div class="mt-2">
                <input
                  type="date"
                  name="invoiceDate"
                  id="invoiceDate"
                  autocomplete="travel-date"
                  class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 text-center placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                  onChange={handleInputChange}
                  value={formData.invoiceDate}
                  max={new Date().toISOString().split("T")[0]}
                />
              </div>
            </div>

            <div class="sm:col-span-3">
              <label
                for="email"
                class="block text-sm font-medium leading-6 text-gray-900"
              >
                Address<sup className="mb-2 text-red-500">*</sup>
              </label>
              <div class="mt-2">
                <input
                  id="address"
                  name="address"
                  type="text"
                  class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
                  onKeyUp={AddressValidation}
                  onChange={handleInputChange}
                  value={formData.address}
                />
              </div>
              <span id="address"></span>
            </div>

            <div class="sm:col-span-3">
              <label
                for="travel-date"
                class="block text-sm font-medium leading-6 text-gray-900"
              >
                Invoice Deu Date<sup className="mb-2 text-red-500">*</sup>
              </label>
              <div class="mt-2">
                <input
                  type="date"
                  name="invoicedueDate"
                  id="invoicedueDate"
                  autocomplete="travel-date"
                  class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 text-center placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                  onChange={handleInputChange}
                  value={formData.invoicedueDate}
                  min={formData.invoiceDate}
                />
              </div>
            </div>

            <div class="sm:col-span-3">
              <label
                for="last-name"
                class="block text-sm font-medium leading-6 text-gray-900"
              >
                GST Number<sup className="mb-2 text-red-500">*</sup>
              </label>
              <div class="mt-2">
                <input
                  type="text"
                  name="gstNumber"
                  id="gstNumber"
                  class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
                  onChange={handleInputChange}
                  onKeyUp={GSTnumberValidation}
                  value={formData.gstNumber}
                />
              </div>
              <span id="gstnumber"></span>
            </div>

            <div class="sm:col-span-3">
              <label
                for="last-name"
                class="block text-sm font-medium leading-6 text-gray-900"
              >
                Narration<sup className="mb-2 text-red-500">*</sup>
              </label>
              <div class="mt-2">
                <input
                  type="text"
                  name="narration"
                  id="narration"
                  class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
                  value={formData.narration}
                />
              </div>
            </div>

            <div class="sm:col-span-3">
              <label
                for="country"
                class="block text-sm font-medium leading-6 text-gray-900"
              >
                Add More Items<sup className="mb-2 text-red-500">*</sup>
              </label>
              <div class="mt-2">
                <select
                  id="country"
                  name="country"
                  class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                  onChange={handleInputChange}
                  value={formData.country}
                >
                  <option>Select Package</option>
                  <option value="InternationalPackage">
                    International Package
                  </option>
                  <option value="DomesticPackage">Domestic Package</option>
                  <option value="HotelBoking">Hotel Booking</option>
                  <option value="Visa">Visa</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <div>
          {showInternationalPackage ? (
            <div>
              <InternationalPackage />
            </div>
          ) : null}
        </div>

        <div>
          {showDomesticPackage ? (
            <div>
              <DomesticPackage />
            </div>
          ) : null}
        </div>
        <div>
          {showHotelBoking ? (
            <div>
              <HotelBoking />
            </div>
          ) : null}
        </div>
        {showVisa ? (
          <div>
            <Visa />
          </div>
        ) : null}
      </form>
    </Card>
  );
}
