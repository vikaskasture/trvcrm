import React from "react";
import { useState } from "react";
import Card from "components/card";
import { Validation } from "./Validation";
export default function InternationalPackage() {
  const [formData, setFormData] = useState({
    destination: "",
    traveldate: "",
    duration: "",
    numberofadults: "",
    numberofchild: "",
    Currency: "",
    roe: "",
    amountininr: "",
    netvisacost: "",
    vendorname: "",
    netincomecost: "",
    totalpackagecost: "",
    markup: "",
    grosscost: "",
    getongrosscost: "",
    tlsongrosscostandmarkup: "",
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

  //Validation Code
  const {
    FullnameValidation,
    // CompanynameValidation,
    // StatenameValidation,
    // CitynameValidation,
    // ContrynameValidation,
    AddressValidation,
    NumberValidation,
    TimeValidation,
    ChildNumberValidation,
    //PostalcodeValidation,
    // PanCardValidation,
     GSTnumberValidation,
    // LastnameValidation,
    // FirstnameValidation,
    EmailValidation,
    // AccountNumberValidation,
    // AccountHolderNameValidation,
    // IFSCCodeValidation,
    // BankNameValidation
  
  } = Validation();

  return (
    <div className="overflow-scroll">
    
    <Card extra={"w-full pb-10 p-4 h-full"}>
    <div class="border-b border-gray-900/10 pb-12">
      <h2 class="text-center text-base font-semibold leading-7 text-gray-900">
        International Package
      </h2>
      <div class="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
        <div class="sm:col-span-3">
          <label
            for="destination-name"
            class="block text-sm font-medium leading-6 text-gray-900"
          >
            Destination <sup className="mb-2 text-red-500">*</sup>
          </label>
          <div class="mt-2">
            <input
              type="text"
              name="destination"
              id="destination"
              autocomplete="given-name"
              class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
                
            />
          </div>
          
        </div>

        <div class="sm:col-span-3">
          <label
            for="travel-date"
            class="block text-sm font-medium leading-6 text-gray-900"
          >
            Travel Date <sup className="mb-2 text-red-500">*</sup>
          </label>
          <div class="mt-2">
            <input
              type="date"
              name="traveldate"
              id="traveldate"
              autocomplete="travel-date"
              class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
            />
          </div>
        </div>

        <div class="sm:col-span-2">
          <label
            for="duration"
            class="block text-sm font-medium leading-6 text-gray-900"
          >
            Duration <sup className="mb-2 text-red-500">*</sup>
          </label>
          <div class="mt-2">
            <input
              id="duration"
              name="duration"
              type="text"
              autocomplete="duration"
              class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
            onKeyUp={TimeValidation}  
            />
          </div>
          <span id='time'></span>
        </div>

        <div class="sm:col-span-2">
          <label
            for="num-of-adult"
            class="block text-sm font-medium leading-6 text-gray-900"
          >
            Number of Adult <sup className="mb-2 text-red-500">*</sup>
          </label>
          <div class="mt-2">
            <input
              id="numberofadults"
              name="numberofadults"
              type="text"
              autocomplete="no-of-adult"
              class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
              onKeyUp={ChildNumberValidation}
            />
          </div>
          <span id='childnumber'></span>
        </div>

        <div class="sm:col-span-2">
          <label
            for="num-of-child"
            class="block text-sm font-medium leading-6 text-gray-900"
          >
            Number of Children (Below 12 Year) <sup className="mb-2 text-red-500">*</sup>
          </label>
          <div class="mt-2">
            <input
              id="numberofchild"
              name="numberofchild"
              type="text"
              autocomplete="no-of-child"
              class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
              onKeyUp={ChildNumberValidation}

            />
          </div>
          <span id='childnumber'></span>
        </div>
        <div class="sm:col-span-2">
          <label
            for="Currency"
            class="block text-sm font-medium leading-6 text-gray-900"
          >
            Currency <sup className="mb-2 text-red-500">*</sup>
          </label>
          <div class="mt-2">
            <select
              id="Currency"
              name="Currency"
              class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
              onChange={handleInputChange}
              value={formData.Currency}
            >
              <option>Select Package</option>
              <option>SSD</option>
              <option>USD</option>
              <option>EURO</option>
              <option>AED</option>
              <option>THAI BAHT</option>
            </select>
          </div>
        </div>

        <div class="sm:col-span-2">
          <label
            for="num-of-adult"
            class="block text-sm font-medium leading-6 text-gray-900"
          >
            ROE <sup className="mb-2 text-red-500">*</sup>
          </label>
          <div class="mt-2">
            <input
              id="roe"
              name="roe"
              type="text"
              autocomplete="no-of-adult"
              class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
              onChange={handleInputChange}
              value={formData.roe}
            />
          </div>
        </div>

        <div class="sm:col-span-2">
          <label
            for="num-of-child"
            class="block text-sm font-medium leading-6 text-gray-900"
          >
            Amount in INR <sup className="mb-2 text-red-500">*</sup>
          </label>
          <div class="mt-2">
            <input
              id="amountininr"
              name="amountininr"
              type="text"
              autocomplete="no-of-child"
              class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
              onChange={handleInputChange}
              value={formData.amountininr}
            />
          </div>
        </div>

        <div class="sm:col-span-3">
          <label
            for="destination-name"
            class="block text-sm font-medium leading-6 text-gray-900"
          >
            Net Visa Cost <sup className="mb-2 text-red-500">*</sup>
          </label>
          <div class="mt-2">
            <input
              type="text"
              name="netvisacost"
              id="netvisacost"
              autocomplete="given-name"
              class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
              onChange={handleInputChange}
              value={formData.netvisacost}
            />
          </div>
        </div>

        <div class="sm:col-span-3">
          <label
            for="travel-date"
            class="block text-sm font-medium leading-6 text-gray-900"
          >
            Vendor Name <sup className="mb-2 text-red-500">*</sup>
          </label>
          <div class="mt-2">
            <input
              type="text"
              name="vendorname"
              id="vendorname"
              autocomplete="travel-date"
              class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
              onChange={handleInputChange}
              value={formData.vendorname}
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
              class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
              onChange={handleInputChange}
              value={formData.netincomecost}
            />
          </div>
        </div>

        <div class="sm:col-span-3">
          <label
            for="travel-date"
            class="block text-sm font-medium leading-6 text-gray-900 "
          >
            Total Package Cost
          </label>
          <div class="mt-2">
            <input
              type="text"
              name="totalpackagecost"
              id="totalpackagecost"
              autocomplete="travel-date"
              class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
              onChange={handleInputChange}
              value={formData.totalpackagecost}
            />
          </div>
        </div>

        <div class="sm:col-span-3">
          <label
            for="destination-name"
            class="block text-sm font-medium leading-6 text-gray-900"
          >
            Mark Up <sup className="mb-2 text-red-500">*</sup>
          </label>
          <div class="mt-2">
            <input
              type="text"
              name="markup"
              id="markup"
              autocomplete="given-name"
              class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
              onChange={handleInputChange}
              value={formData.markup}
            />
          </div>
        </div>

        <div class="sm:col-span-3">
          <label
            for="travel-date"
            class="block text-sm font-medium leading-6 text-gray-900"
          >
            Gross Cost
          </label>
          <div class="mt-2">
            <input
              type="text"
              name="grosscost"
              id="grosscost"
              autocomplete="travel-date"
              class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
              onChange={handleInputChange}
              value={formData.grosscost}
            />
          </div>
        </div>

        <div class="sm:col-span-3">
          <label
            for="destination-name"
            class="block text-sm font-medium leading-6 text-gray-900"
          >
            GST 5% On Gross Cost<sup className="mb-2 text-red-500">*</sup>
          </label>
          <div class="mt-2">
            <input
              type="text"
              name="getongrosscost"
              id="getongrosscost"
              autocomplete="given-name"
              class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
              onChange={handleInputChange}
              value={formData.getongrosscost}
            />
          </div>
        </div>

        <div class="sm:col-span-3">
          <label
            for="travel-date"
            class="block text-sm font-medium leading-6 text-gray-900"
          >
            TLS 5% on Gross cost & Mark up <sup className="mb-2 text-red-500">*</sup>
          </label>
          <div class="mt-2">
            <input
              type="text"
              name="tlsongrosscostandmarkup"
              id="tlsongrosscostandmarkup"
              autocomplete="travel-date"
              class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
              onChange={handleInputChange}
              value={formData.tlsongrosscostandmarkup}
            />
          </div>
        </div>

        <div class="sm:col-span-3">
          <label
            for="destination-name"
            class="block text-sm font-medium leading-6 text-gray-900"
          >
            Ideal Collection (Gross cost+ Mark up+ TLS)
          </label>
          <div class="mt-2">
            <input
              type="text"
              name="idealcollection"
              id="idealcollection"
              autocomplete="given-name"
              class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm "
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
      </div>
      <div class="mt-4 flex place-content-center">
        <button class="mr-2 rounded bg-green-500 px-5 py-1 text-white hover:bg-red-700">
          Create
        </button>
        <button class="br-3 rounded bg-red-500 px-5 py-1 text-white hover:bg-green-700 ">
          Discard
        </button>
      </div>
    </div>
    </Card>
    </div>
  );
}
