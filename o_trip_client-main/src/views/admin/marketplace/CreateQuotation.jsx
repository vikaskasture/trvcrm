import React, { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
import International from "../../auth/quotation/International";
import Domestic from "../../auth/quotation/Domestic";
import HotelBook from "../../auth/quotation/HotelBook";
import Visa from "../../auth/quotation/Visa";
import Flight from "../../auth/quotation/Flight";
import Card from "components/card";

const CreateQuotation = ({ onClose, onUpdate, data }) => {
  const [showInternational, setShowInternational] = useState(false);
  const [showDomestic, setShowDomestic] = useState(false);
  const [showHotelBook, setShowHotelBook] = useState(false);
  const [showVisa, setShowVisa] = useState(false);
  const [showFlight, setShowFlight] = useState(false);
  const [formData, setFormData] = useState({
    customerName: "",
    startdate: "",
    praposaltitle: "",
    enddate: "",
    budget: "",
    followupdate: "",
    numofadult: "",
    priority: "",
    gstNumber: "",
    numofchild: "",
    country: "",
    status: "",
    additems: "",
  });

  useEffect(() => {
    if (data) {
      setFormData({
        Name: data.Name,
        Requirement: data.Requirement,
        serviceType: data.serviceType,
        DateOfLead: data.DateOfLead,
        Status: data.Status,
      });
    }
  }, [data]);

  const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
      };
    
      const handleClose = () => {
        // console.log(" I am close button");
        onClose();
      };
    const handleSubmit = (e) => {
    e.preventDefault();
      // console.log(formData);
      
    setFormData({
      customerName: "",
      startdate: "",
      praposaltitle: "",
      enddate: "",
      budget: "",
      followupdate: "",
      numofadult: "",
      priority: "",
      gstNumber: "",
      numofchild: "",
      country: "",
      status: "",
      additems: "",
    });
    onClose();
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setShowInternational(false);
    if (name === "country") {
      if (value === "International") {
        setShowInternational(true);
      }
    }
    setShowDomestic(false);
    if (name === "country") {
      if (value === "Domestic") {
        setShowDomestic(true);
      }
    }
    setShowHotelBook(false);
    if (name === "country") {
      if (value === "HotelBook") {
        setShowHotelBook(true);
      }
    }
    setShowVisa(false);
    if (name === "country") {
      if (value === "Visa") {
        setShowVisa(true);
      }
    }
    setShowFlight(false);
    if (name === "country") {
      if (value === "Flight") {
        setShowFlight(true);
      }
    }
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  
  // console.log(formData);
  return (
    <>
      <div className="relative overflow-scroll">
        <div class="fixed inset-0 z-50 m-1 flex items-center justify-center bg-gray-900 bg-opacity-50 backdrop-blur">
          <div>
            <div className="mb-1">
              <span
                className="fa-times-icon mr-[-27px] mb-2 flex justify-end text-red-600"
                onClick={handleClose}
                style={{
                  marginRight: "8px",
                  cursor: "pointer",
                  zIndex: "1100px",
                }}
              >
                <FaTimes size={24} />
              </span>
              <Card extra={"w-full pb-10 p-4 h-full "}>
                <form
                  className="overflow-scroll"
                  style={{ padding: "40px 40px" }}
                >
                  <div class="border-b border-gray-900/10 pb-12">
                    <h2 class="text-center text-base font-semibold leading-7 text-gray-700">
                      Enter Customer Details
                    </h2>

                    <div class="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                      <div class="sm:col-span-3">
                        <label
                          for="customerName"
                          class="block text-sm font-medium leading-6 text-gray-900"
                        >
                          Customer <sup className="mb-2 text-red-500">*</sup>
                        </label>
                        <div class="mt-2">
                          <input
                            type="text"
                            name="customerName"
                            id="customerName"
                            class="block w-full rounded-md border-0 px-2 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300
                   placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                            onChange={handleInputChange}
                            value={formData.name}
                          />
                        </div>
                      </div>

                      <div class="sm:col-span-3">
                        <label
                          for="startdate"
                          class="block text-sm font-medium leading-6 text-gray-900"
                        >
                          Start Date <sup className="mb-2 text-red-500">*</sup>
                        </label>
                        <div class="mt-2">
                          <input
                            type="date"
                            name="startdate"
                            id="startdate"
                            autocomplete="startdate"
                            class="block w-full appearance-none rounded-md border border-gray-300 px-2 py-2 placeholder-gray-400
            shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                            onChange={handleInputChange}
                            value={formData.startdate}
                          />
                        </div>
                      </div>

                      <div class="sm:col-span-3">
                        <label
                          for="praporsal title"
                          class="block text-sm font-medium leading-6 text-gray-900"
                        >
                          Proposal Title{" "}
                          <sup className="mb-2 text-red-500">*</sup>
                        </label>
                        <div class="mt-2">
                          <input
                            type="text"
                            name="praposaltitle"
                            id="praposaltitle"
                            autocomplete="praposaltitle"
                            class="block w-full rounded-md border-0 py-2 px-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300
            placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                            onChange={handleInputChange}
                            value={formData.praposaltitle}
                          />
                        </div>
                      </div>

                      <div class="sm:col-span-3">
                        <label
                          for="enddate"
                          class="block text-sm font-medium leading-6 text-gray-900"
                        >
                          End Date <sup className="mb-2 text-red-500">*</sup>
                        </label>
                        <div class="mt-2">
                          <input
                            type="date"
                            name="enddate"
                            id="enddate"
                            autocomplete="enddate"
                            class="block w-full appearance-none rounded-md border border-gray-300 px-2 py-2 placeholder-gray-400
            shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                            onChange={handleInputChange}
                            value={formData.enddate}
                          />
                        </div>
                      </div>

                      <div class="sm:col-span-3">
                        <label
                          for="budget"
                          class="block text-sm font-medium leading-6 text-gray-900"
                        >
                          Budget(INR) <sup className="mb-2 text-red-500">*</sup>
                        </label>
                        <div class="mt-2">
                          <input
                            id="budget"
                            name="budget"
                            type="text"
                            autocomplete="budget"
                            class="block w-full rounded-md border-0 py-2 px-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300
            placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                            onChange={handleInputChange}
                            value={formData.budget}
                          />
                        </div>
                      </div>

                      <div class="sm:col-span-3">
                        <label
                          for="follow-up-date"
                          class="block text-sm font-medium leading-6 text-gray-900"
                        >
                          Follow up Date{" "}
                          <sup className="mb-2 text-red-500">*</sup>
                        </label>
                        <div class="mt-2">
                          <input
                            type="date"
                            name="followupdate"
                            id="followupdate"
                            autocomplete="followupdate"
                            class="block w-full appearance-none rounded-md border border-gray-300 px-2 py-2 placeholder-gray-400
            shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                            onChange={handleInputChange}
                            value={formData.followupdate}
                          />
                        </div>
                      </div>

                      <div class="sm:col-span-2">
                        <label
                          for="trip type"
                          class="block text-sm font-medium leading-6 text-gray-900"
                        >
                          Trip Type <sup className="mb-2 text-red-500">*</sup>
                        </label>
                        <div class="mt-2">
                          <select
                            id="trip type"
                            name="trip type"
                            autocomplete="trip-type"
                            class="block w-full rounded-md border-0 py-2 px-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                          >
                            <option>International trip</option>
                            <option>Solo trip</option>
                            <option>Domestic Trip</option>
                            <option>Adventure Trip</option>
                            <option>Driving Trip</option>
                          </select>
                        </div>
                      </div>

                      <div class="sm:col-span-2">
                        <label
                          for="num-of-adult"
                          class="block text-sm font-medium leading-6 text-gray-900"
                        >
                          Number of Adult{" "}
                          <sup className="mb-2 text-red-500">*</sup>
                        </label>
                        <div class="mt-2">
                          <input
                            id="numofadult"
                            name="numofadult"
                            type="number"
                            autocomplete="noofadult"
                            class="block w-full rounded-md border-0 py-2 px-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300
            placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                            onChange={handleInputChange}
                            value={formData.numofadult}
                          />
                        </div>
                      </div>

                      <div class="sm:col-span-2">
                        <label
                          for="numofchild"
                          class="block text-sm font-medium leading-6 text-gray-900"
                        >
                          Number of Child{" "}
                          <sup className="mb-2 text-red-500">*</sup>
                        </label>
                        <div class="mt-2">
                          <input
                            id="numofchild"
                            name="numofchild"
                            type="number"
                            autocomplete="numofchild"
                            class="block w-full rounded-md border-0 py-2 px-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                            onChange={handleInputChange}
                            value={formData.numofchild}
                          />
                        </div>
                      </div>

                      <div class="sm:col-span-2">
                        <label
                          for="assign-to"
                          class="block text-sm font-medium leading-6 text-gray-900"
                        >
                          Assinged To <sup className="mb-2 text-red-500">*</sup>
                        </label>
                        <div class="mt-2">
                          <select
                            id="assinged-to"
                            name="assinged-to"
                            autocomplete="assinged-to"
                            class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                          >
                            <option>All</option>
                            <option>diversion</option>
                            <option>capacity restraint</option>
                          </select>
                        </div>
                      </div>

                      <div class="sm:col-span-2">
                        <label
                          for="priority"
                          class="block text-sm font-medium leading-6 text-gray-900"
                        >
                          Priority <sup className="mb-2 text-red-500">*</sup>
                        </label>
                        <div class="mt-2">
                          <input
                            type="text"
                            name="priority"
                            id="priority"
                            autocomplete="priority"
                            class="block w-full rounded-md border-0 py-2 px-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300
              placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                            onChange={handleInputChange}
                            value={formData.priority}
                          />
                        </div>
                      </div>

                      <div class="sm:col-span-2">
                        <label
                          for="status"
                          class="block text-sm font-medium leading-6 text-gray-900"
                        >
                          Status <sup className="mb-2 text-red-500">*</sup>
                        </label>
                        <div class="mt-2">
                          <input
                            type="text"
                            name="status"
                            id="status"
                            autocomplete="status"
                            class="block w-full rounded-md border-0 py-2 px-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300
            placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                            onChange={handleInputChange}
                            value={formData.status}
                          />
                        </div>
                      </div>

                      <div class="sm:col-span-3">
                        <label
                          for="additems"
                          class="block text-sm font-medium leading-6 text-gray-900"
                        >
                          Add More Items{" "}
                          <sup className="mb-2 text-red-500">*</sup>
                        </label>
                        <div class="mt-2">
                          <input
                            type="text"
                            name="additems"
                            id="additems"
                            autocomplete="additems"
                            class="block w-full rounded-md border-0 py-2 px-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300
            placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                            onChange={handleInputChange}
                            value={formData.additems}
                          />
                        </div>

                        <div class="mt-2">
                          <select
                            id="country"
                            name="country"
                            class="block w-full rounded-md border-0 py-2 px-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                            onChange={handleInputChange}
                            value={formData.country}
                          >
                            <option>Select Package </option>
                            <option value="International">
                              International Package
                            </option>
                            <option value="Domestic">Domestic Package</option>
                            <option value="HotelBook">Hotel Booking</option>
                            <option value="Visa">Visa</option>
                            <option value="Flight">Flight</option>
                            <option>Quotation</option>
                          </select>
                        </div>
                      </div>
                    </div>
                    {showInternational ? <International /> : null}
                    {showDomestic ? <Domestic /> : null}
                    {showHotelBook ? <HotelBook /> : null}
                    {showVisa ? <Visa /> : null}
                    {showFlight ? <Flight /> : null}
                  </div>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateQuotation;
