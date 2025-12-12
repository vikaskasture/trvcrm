import React from "react";
import { useState } from "react";
import Card from "components/card";
export default function DomesticPackage() {
  const [formData, setFormData] = useState({
    destination: "",
    traveldate: "",
    duration: "",
    numberofadults: "",
    numberofchild: "",
    Categories: "",
    netincomecost: "",
    markup: "",
    grosscost: "",
    gst:"",
    discount:"",
    idealcollection: "",
    actualcollection: "",
    deficit: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };


  const handleUpload = () => {
    console.log('Upload button clicked!');
  };

  const handleDownload = () => {
    console.log('Download button clicked!');
  };

  return (
    <div>
    <Card extra={"w-full pb-10 p-4 h-full"}>
    <div className="border-b border-gray-900/10 pb-12">
      <h2 className="text-center text-base font-semibold leading-7 text-gray-900">
        Domestic Package
      </h2>

      <div className="sm:col-span-3">
        <label
          for="country"
          className="block text-sm font-medium leading-6 text-gray-900"
        >
          Three Categories<sup className="mb-2 text-red-500">*</sup>
        </label>
        <div className="mt-2">
          <select
            id="Categories"
            name="Categories"
            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
            onChange={handleInputChange}
            value={formData.Categories}
          >
            <option>Select Package</option>
            <option>Without GST</option>
            <option>With 18% GST</option>
            <option>With 5% GST</option>
          </select>
        </div>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
        <div className="sm:col-span-3">
          <label
            for="destination-name"
            className="block text-sm font-medium leading-6 text-gray-900"
          >
            Destination <sup className="mb-2 text-red-500">*</sup>
          </label>
          <div className="mt-2">
            <input
              type="text"
              name="destination"
              id="destination"
              autocomplete="given-name"
              className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
              
              onChange={handleInputChange}
              value={formData.destination}
             />
          </div>
        </div>

        <div className="sm:col-span-3">
          <label
            for="travel-date"
            className="block text-sm font-medium leading-6 text-gray-900"
          >
            Travel Date <sup className="mb-2 text-red-500">*</sup>
          </label>
          <div className="mt-2">
            <input
              type="date"
              name="traveldate"
              id="traveldate"
              autocomplete="travel-date"
              className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 text-center placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
              onChange={handleInputChange}
            value={formData.traveldate}
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label
            for="duration"
            className="block text-sm font-medium leading-6 text-gray-900"
          >
            Duration <sup className="mb-2 text-red-500">*</sup>
          </label>
          <div className="mt-2">
            <input
              id="duration"
              name="duration"
              type="number"
              autocomplete="duration"
              className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
              onChange={handleInputChange}
            value={formData.duration}

            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label
            for="num-of-adult"
            className="block text-sm font-medium leading-6 text-gray-900"
          >
            Number of Adult <sup className="mb-2 text-red-500">*</sup>
          </label>
          <div className="mt-2">
            <input
              id="numberofadults"
              name="numberofadults"
              type="number"
              autocomplete="no-of-adult"
              className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
               onChange={handleInputChange}
               value={formData.numberofadults}
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label
            for="num-of-child"
            className="block text-sm font-medium leading-6 text-gray-900"
          >
            Number of Children(Below 12 Year)<sup className="mb-2 text-red-500">*</sup>
          </label>
          <div className="mt-2">
            <input
              id="numberofchild"
              name="numberofchild"
              type="number"
              autocomplete="no-of-child"
              className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
              onChange={handleInputChange}
               value={formData.numberofchild}
           />
          </div>
        </div>

        <div className="sm:col-span-3">
          <label
            for="destination-name"
            className="block text-sm font-medium leading-6 text-gray-900"
          >
            Net Income Cost
          </label>
          <div className="mt-2">
            <input
              type="text"
              name="netincomecost"
              id="netincomecost"
              autocomplete="given-name"
              className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
              onChange={handleInputChange}
              value={formData.netincomecost}
            />
          </div>
        </div>

        <div className="sm:col-span-3">
          <label
            for="markup"
            className="block text-sm font-medium leading-6 text-gray-900"
          >
            Mark Up <sup className="mb-2 text-red-500">*</sup>
          </label>
          <div className="mt-2">
            <input
              type="text"
              name="markup"
              id="markup"
              autocomplete="given-name"
              className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
              onChange={handleInputChange}
              value={formData.markup}
            />
          </div>
        </div>

        <div className="sm:col-span-3">
          <label
            for="travel-date"
            className="block text-sm font-medium leading-6 text-gray-900"
          >
            Gross Cost
          </label>
          <div className="mt-2">
            <input
              type="text"
              name="grosscost"
              id="grosscost"
              autocomplete="travel-date"
              className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
              onChange={handleInputChange}
              value={formData.grosscost}
            />
          </div>
        </div>

        <div className="sm:col-span-3">
          <label
            for="last-name"
            className="block text-sm font-medium leading-6 text-gray-900"
          >
            Discount<sup className="mb-2 text-red-500">*</sup>
          </label>
          <div className="mt-2">
            <input
              type="number"
              name="discount"
              id="discount"
              className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
              onChange={handleInputChange}
              value={formData.gstNumber}
            />
          </div>
        </div>

        <div className="sm:col-span-3">
          <label
            for="last-name"
            className="block text-sm font-medium leading-6 text-gray-900"
          >
            GST<sup className="mb-2 text-red-500">*</sup>
          </label>
          <div className="mt-2">
            <input
              type="number"
              name="gst"
              id="gst"
              className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
              onChange={handleInputChange}
              value={formData.gst}
            />
          </div>
        </div>

        <div className="sm:col-span-3">
          <label
            for="destination-name"
            className="block text-sm font-medium leading-6 text-gray-900"
          >
            Ideal Collection (Gross cost+ Mark up+ TLS)
          </label>
          <div className="mt-2">
            <input
              type="text"
              name="idealcollection"
              id="idealcollection"
              autocomplete="given-name"
              className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
              onChange={handleInputChange}
              value={formData.idealcollection}
            />
          </div>
        </div>

        <div className="sm:col-span-3">
          <label
            for="travel-date"
            className="block text-sm font-medium leading-6 text-gray-900"
          >
            Actual Collection
          </label>
          <div className="mt-2">
            <input
              type="text"
              name="actualcollection"
              id="actualcollection"
              autocomplete="travel-date"
              className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
              onChange={handleInputChange}
              value={formData.actualcollection}
            />
          </div>
        </div>

        <div className="sm:col-span-3">
          <label
            for="travel-date"
            className="block text-sm font-medium leading-6 text-gray-900"
          >
            Deficit
          </label>
          <div className="mt-2">
            <input
              type="text"
              name="deficit"
              id="deficit"
              autocomplete="travel-date"
              className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
              onChange={handleInputChange}
              value={formData.deficit}
            />
          </div>
        </div>
      </div>
      
      <div className="mt-4 flex place-content-center">
        <button 
        className="mr-2 rounded bg-green-500 px-5 py-1 text-white hover:bg-green-700"
        onClick={handleUpload}
        >
          Upload
        </button>
        <button 
        className="br-3 rounded bg-red-500 px-5 py-1 text-white hover:bg-red-700 "
        onClick={handleDownload}>
          Download
        </button>
      </div>
    </div>
    </Card>
    </div>
  );
}
