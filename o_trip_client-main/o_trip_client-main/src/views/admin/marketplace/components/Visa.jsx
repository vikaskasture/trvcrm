import React from 'react'
import { useState } from 'react';
import Card from 'components/card';
export default function Visa() {

    const [formData, setFormData] = useState({
        visacountry:"",
        typevisa:"",
        NumberofPerson:"",
        netincomecost: "",
        markup: "",
        gst:"",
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
        // Your upload logic here
        console.log('Upload button clicked!');
      };
    
      const handleDownload = () => {
        console.log('Download button clicked!');
      };
  return (
    <Card extra={"w-full pb-10 p-4 h-full"}>
    <div className="border-b border-gray-900/10 pb-12">
      <h2 className="text-center text-base font-semibold leading-7 text-gray-900">
      Visa
      </h2>

      <div className="sm:col-span-3">
        <label
          for="visacountry"
          className="block text-sm font-medium leading-6 text-gray-900"
        >
         Visa Country<sup className="mb-2 text-red-500">*</sup>
        </label>
        <div className="mt-2">
          <select
            id="visacountry"
            name="visacountry"
            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
            onChange={handleInputChange}
            value={formData.Categories}
          >
            <option>Select Package</option>
            <option>USA</option>
            <option>China</option>
            <option>Vietnam</option>
          </select>
        </div>
      </div>
      


      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
      <div className="sm:col-span-3">
        <label
          for="typevisa"
          className="block text-sm font-medium leading-6 text-gray-900"
        >
         Type Visa<sup className="mb-2 text-red-500">*</sup>
        </label>
        <div className="mt-2">
          <select
            id="typevisa"
            name="typevisa"
            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
            onChange={handleInputChange}
            value={formData.Categories}
          >
            <option>Select Package</option>
            <option>Tourist</option>
            <option>Student</option>
            <option>Work</option>
            <option>Business</option>
          </select>
        </div>
      </div>

        <div className="sm:col-span-3">
          <label
            for="travel-date"
            className="block text-sm font-medium leading-6 text-gray-900"
          >
           Number of Person <sup className="mb-2 text-red-500">*</sup>
          </label>
          <div className="mt-2">
            <input
              type="text"
              name="NumberofPerson"
              id="NumberofPerson"
              autocomplete="travel-date"
              className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
              onChange={handleInputChange}
            value={formData.traveldate}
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
              className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
              onChange={handleInputChange}
              value={formData.netincomecost}
            />
          </div>
        </div>

        <div className="sm:col-span-3">
          <label
            for="destination-name"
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
              className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
              onChange={handleInputChange}
              value={formData.markup}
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
            Ideal Collection 
          </label>
          <div className="mt-2">
            <input
              type="text"
              name="idealcollection"
              id="idealcollection"
              autocomplete="given-name"
              className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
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
      {/* <div className="grid place-items-center sm:col-span-3">
      <button className="bg-red-500 hover:bg-red-700 text-white font-bold px-5 mt-4 rounded ">
              Create
        </button>
        </div>
        <div className="grid place-items-center sm:col-span-3">
        <button className="bg-red-500 hover:bg-red-700 text-white font-bold px-5 mt-4 rounded ">
              Discard
        </button>
        </div> */}
      <div className="mt-4 flex place-content-center">
        <button 
        className="mr-2 rounded bg-green-500 px-5 py-1 text-white hover:bg-green-700"
        onClick={handleUpload}
        >
          Create
        </button>
        <button 
        className="br-3 rounded bg-red-500 px-5 py-1 text-white hover:bg-red-700 "
        onClick={handleDownload}>
          Discard
        </button>
      </div>
    </div>
    </Card>
  );
};
