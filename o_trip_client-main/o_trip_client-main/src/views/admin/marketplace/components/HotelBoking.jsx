import React from 'react'
import { useState } from 'react';
import Card from 'components/card';
export default function HotelBoking() {
    const [formData, setFormData] = useState({
        CheckIn: "",
        HotelName: "",
        NoofAdult: "",
        NoofChildren: "",
        NoOfRooms:"",
        CheckOut:"",
        BookingSource:"",
        netincomecost: "",
        markup: "",
        gst:"",
        idealcollection: "",
        actualcollection: "",
        deficit: "",
        Cancellationcharges:"",
        RefundAmount:"",
      });
    
      const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevFormData) => ({
          ...prevFormData,
          [name]: value,
        }));
      };
    
  return (
    <Card extra={"w-full pb-10 p-4 h-full"}>
    <div class="border-b border-gray-900/10 pb-12">
    <h2 class="text-center text-base font-semibold leading-7 text-gray-900">
           Hotel Booking
    </h2>
    <div class="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
      <div class="sm:col-span-3">
        <label
          for="destination-name"
          class="block text-sm font-medium leading-6 text-gray-900"
        >
          Hotel Name <sup className="mb-2 text-red-500">*</sup>
        </label>
        <div class="mt-2">
          <input
            type="text"
            name="HotelName"
            id="HotelName"
            autocomplete="given-name"
            class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
            onChange={handleInputChange}
            value={formData.HotelName}
           />
        </div>
      </div>

      <div class="sm:col-span-3">
        <label
          for="travel-date"
          class="block text-sm font-medium leading-6 text-gray-900"
        >
          Check In<sup className="mb-2 text-red-500">*</sup>
        </label>
        <div class="mt-2">
          <input
            type="date"
            name="CheckIn"
            id="CheckIn"
            autocomplete="travel-date"
            class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 text-center placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
            onChange={handleInputChange}
          value={formData.CheckIn}
          />
        </div>
      </div>
      <div class="sm:col-span-1">
        <label
          for="num-of-adult"
          class="block text-sm font-medium leading-6 text-gray-900"
        >
          No of Adult <sup className="mb-2 text-red-500">*</sup>
        </label>
        <div class="mt-2">
          <input
            id="NoofAdult"
            name="NoofAdult"
            type="number"
            autocomplete="no-of-adult"
            class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
             onChange={handleInputChange}
             value={formData.NoofAdult}
          />
        </div>
      </div>

      <div class="sm:col-span-1">
        <label
          for="num-of-child"
          class="block text-sm font-medium leading-6 text-gray-900"
        >
          No of Children<sup className="mb-2 text-red-500">*</sup>
        </label>
        <div class="mt-2">
          <input
            id="NoofChildren"
            name="NoofChildren"
            type="number"
            autocomplete="no-of-child"
            class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
            onChange={handleInputChange}
             value={formData.NoofChildren}
         />
        </div>
      </div>


      <div class="sm:col-span-1">
        <label
          for="duration"
          class="block text-sm font-medium leading-6 text-gray-900"
        >
          No Of Rooms<sup className="mb-2 text-red-500">*</sup>
        </label>
        <div class="mt-2">
          <input
            id="NoOfRooms"
            name="NoOfRooms"
            type="number"
            autocomplete="duration"
            class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
            onChange={handleInputChange}
            value={formData.NoOfRooms}

          />
        </div>
      </div>
      <div class="sm:col-span-3">
        <label
          for="travel-date"
          class="block text-sm font-medium leading-6 text-gray-900"
        >
          Check Out <sup className="mb-2 text-red-500">*</sup>
        </label>
        <div class="mt-2">
          <input
            type="date"
            name="CheckOut"
            id="CheckOut"
            autocomplete="travel-date"
            class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 text-center placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
            onChange={handleInputChange}
            value={formData.CheckOut}
          />
        </div>
      </div>

      <div class="sm:col-span-3">
        <label
          for="travel-date"
          class="block text-sm font-medium leading-6 text-gray-900"
        >
        Booking Source
        </label>
        <div class="mt-2">
          <input
            type="text"
            name="BookingSource"
            id="BookingSource"
            autocomplete="travel-date"
            class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
            onChange={handleInputChange}
            value={formData.BookingSource}
          />
        </div>
      </div>

      <div class="sm:col-span-3">
        <label
          for="destination-name"
          class="block text-sm font-medium leading-6 text-gray-900"
        >
          Net Income Cost
        </label>
        <div class="mt-2">
          <input
            type="text"
            name="netincomecost"
            id="netincomecost"
            autocomplete="given-name"
            class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
            onChange={handleInputChange}
            value={formData.netincomecost}
          />
        </div>
      </div>
      <div class="sm:col-span-3">
        <label
          for="last-name"
          class="block text-sm font-medium leading-6 text-gray-900"
        >
          Markup<sup className="mb-2 text-red-500">*</sup>
        </label>
        <div class="mt-2">
          <input
            type="number"
            name="markup"
            id="markup"
            class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
            onChange={handleInputChange}
            value={formData.markup}
          />
        </div>
      </div>

      <div class="sm:col-span-3">
        <label
          for="last-name"
          class="block text-sm font-medium leading-6 text-gray-900"
        >
          GST (18% of Markup)<sup className="mb-2 text-red-500">*</sup>
        </label>
        <div class="mt-2">
          <input
            type="number"
            name="gst"
            id="gst"
            class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
            onChange={handleInputChange}
            value={formData.gst}
          />
        </div>
      </div>

      <div class="sm:col-span-3">
        <label
          for="destination-name"
          class="block text-sm font-medium leading-6 text-gray-900"
        >
          Ideal Collection
        </label>
        <div class="mt-2">
          <input
            type="text"
            name="idealcollection"
            id="idealcollection"
            autocomplete="given-name"
            class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
            onChange={handleInputChange}
            value={formData.idealcollection}
          />
        </div>
      </div>

      <div class="sm:col-span-3">
        <label
          for="travel-date"
          class="block text-sm font-medium leading-6 text-gray-900"
        >
          Actual Collection
        </label>
        <div class="mt-2">
          <input
            type="text"
            name="actualcollection"
            id="actualcollection"
            autocomplete="travel-date"
            class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
            onChange={handleInputChange}
            value={formData.actualcollection}
          />
        </div>
      </div>

      <div class="sm:col-span-3">
        <label
          for="travel-date"
          class="block text-sm font-medium leading-6 text-gray-900"
        >
          Deficit
        </label>
        <div class="mt-2">
          <input
            type="text"
            name="deficit"
            id="deficit"
            autocomplete="travel-date"
            class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
            onChange={handleInputChange}
            value={formData.deficit}
          />
        </div>
      </div>
      <div className="sm:col-span-3">
          <label
            for="travel-date"
            className="block text-sm font-medium leading-6 text-gray-900"
          >
            Cancellation charges
          </label>
          <div className="mt-2">
            <input
              type="text"
              name="Cancellationcharges"
              id="Cancellationcharges"
              autocomplete="travel-date"
              className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
              onChange={handleInputChange}
              value={formData.Cancellationcharges}
            />
          </div>
        </div>

        <div className="sm:col-span-3">
          <label
            for="travel-date"
            className="block text-sm font-medium leading-6 text-gray-900"
          >
            Refund Amount
          </label>
          <div className="mt-2">
            <input
              type="text"
              name="RefundAmount"
              id="RefundAmount"
              autocomplete="travel-date"
              className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
              onChange={handleInputChange}
              value={formData.RefundAmount}
            />
          </div>
        </div>
    </div>
    <div class="mt-4 flex place-content-center">
      <button class="mr-2 rounded bg-green-500 px-5 py-1 text-white hover:bg-green-700">
      Create
      </button>
      <button class="br-3 rounded bg-red-500 px-5 py-1 text-white hover:bg-red-700 ">
      Discard
      </button>
    </div>
  </div>
  </Card>
  )
}
