import React, { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import logo from "./Final_Logo.png";
import Card from "components/card";
import { FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";

export const FlightInvoicePrint = () => {
  const [isPrinting, setIsPrinting] = useState(false);
  const componentRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: "Flight Invoice",
    onAfterPrint: () => {
     
      setIsPrinting(false); // Reset print mode after printing
    },
  });
  useEffect(() => {
    if (isPrinting) {
      handlePrint();
    }
  }, [isPrinting, handlePrint]);

  const [showAll, setShowAll] = useState(false);
  const toggleShowAll = () => {
    setShowAll(!showAll);
  };

  return (
    <>
      <Card extra={"w-full pb-10 p-4 h-full"}>
      <Link
          to="/admin/profile"
          className="fa-times-icon mb-2 mr-[-27px] flex justify-end text-red-600"
          onClick={toggleShowAll}
          style={{
            marginRight: "330px",
            cursor: "pointer",
            zIndex: "1100px",
          }}
        >
          {" "}
          <FaTimes size={24} />{" "}
        </Link>
        <div
          ref={componentRef}
          className={`overflow border-gray h-full w-full border ${
            isPrinting ? "print-page" : ""
          }`}
          style={{ padding: "20px 20px" }}
        >
          <div className="flex items-center justify-between rounded-lg bg-orange-400 p-4 shadow-md shadow-yellow-400">
            <img
              src={logo}
              alt="Company Logo"
              className="mr-2 h-24 w-24 rounded-full"
            />
            <div className="flex flex-col">
              <h3 className="text-Black font-bold">O TRIPS</h3>
              <span className="text-black">Address | India</span>
              <span className="text-black">Email: otripsind@gmail.com</span>
              <span className="text-black">Tel. +91-9028884420</span>
            </div>
          </div>

          <div className="mt-5 text-center font-semibold">Tax Invoice</div>

          <div className="flex flex-wrap rounded-lg bg-gray-100">
            <div className="w-full border border-gray-900 p-4 sm:w-1/2">
              <h3 className="mb-2 text-lg font-semibold">Bill To</h3>
              <p>
                Name: <span>Ashis Singh</span>
              </p>
              <p>
                Address: <span>Kolkata</span>
              </p>
              <p>
                Mobile No: <span>+91-8888888888</span>
              </p>
            </div>

            <div className="w-full border border-gray-900 p-4 sm:w-1/2">
              <h3 className="mb-2 text-lg font-semibold">Invoice Details</h3>
              <p>
                Invoice No: <span>M-INV0000000001</span>
              </p>
              <p>
                Invoice Date: <span>13-03-2024</span>
              </p>
              <p>
                Invoice Due Date: <span>13-03-2024</span>
              </p>
            </div>
          </div>

          <div className="mt-5 overflow-x-auto border-t border-gray-500">
            <table className="mt-4 w-full rounded-lg border border-gray-900 bg-gray-100 p-4">
              <thead>
                <tr>
                  <th className="border border-gray-900 text-left">Sr No</th>
                  <th className="border border-gray-900 text-left">
                    Particular
                  </th>
                  <th className="border border-gray-900 text-right">
                    Total Price
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-900 text-center">1</td>
                  <td className="border border-gray-900 p-2 px-2">
                    <p>
                      PNR: <span>ABC12345</span>
                    </p>
                    <p>
                      Destination: <span>Mumbai</span>
                    </p>
                    <p>
                      Travel Date: <span>15-03-2024</span>
                    </p>
                    <p>
                      No Of Person: <span>15-03-2024</span>
                    </p>
                    <p>
                      Package Type: <span>Flight</span>
                    </p>
                  </td>
                  <td className="border border-gray-900 text-right">
                    ₹ 2048.00
                  </td>
                </tr>
                <tr>
                  <td
                    colSpan="2"
                    className="border border-gray-900 text-left font-bold"
                  >
                    Total Amount in Words:
                  </td>
                  <td className="border border-gray-900 text-right font-bold">
                    Two Thousand Forty Eight Rupees Only
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-5 border-t border-gray-500">
            <h2 class="mb-2 mt-5 text-center text-lg font-bold underline">
              Bank Details
            </h2>
            <div class="overflow-x-auto">
              <table class="min-w-full border-collapse divide-y divide-gray-900 border bg-gray-100 shadow-sm">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="text-black border border-gray-900 px-6 py-3 text-left text-sm font-bold uppercase">
                      Account Holder Name
                    </th>
                    <th class="text-black border border-gray-900 px-6 py-3 text-left text-sm font-bold uppercase">
                      Bank Name
                    </th>
                    <th class="text-black border border-gray-900 px-6 py-3 text-left text-sm font-bold uppercase">
                      Account Number
                    </th>
                    <th class="text-black border border-gray-900 px-6 py-3 text-left text-sm font-bold uppercase">
                      IFSC Code
                    </th>
                    <th class="text-black border border-gray-900 px-6 py-3 text-left text-sm font-bold uppercase">
                      Swift Code
                    </th>
                    <th class="text-black border border-gray-900 px-6 py-3 text-left text-sm font-bold uppercase">
                      Branch Name/Address
                    </th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-200 bg-gray-100 shadow-sm">
                  <tr>
                    <td class="w-64 border border-gray-900 px-4 py-2">
                      Otrips Company
                    </td>
                    <td class="w-64 border border-gray-900 px-4 py-2">
                      Bank Of Baroda
                    </td>
                    <td class="w-64 border border-gray-900 px-4 py-2">
                      409001593007
                    </td>
                    <td class="w-64 border border-gray-900 px-4 py-2">
                      BARB0MANIKB
                    </td>
                    <td class="w-64 border border-gray-900 px-4 py-2">
                      AAAA-BB-CC-123
                    </td>
                    <td class="w-64 border border-gray-900 px-4 py-2">
                      Manikbaug
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-5 border-t border-gray-500 p-2">
            This is computer generated does not require signature.
          </div>
        </div>
      </Card>
      <div className="flex place-content-center">
        <button
          type="button"
          className="mt-4 place-content-center rounded border-gray-600 bg-red-500 px-5 py-1 text-white hover:bg-red-700"
          onClick={() => setIsPrinting(true)}
        >
          Download PDF
        </button>
      </div>
    </>
  );
};
export default FlightInvoicePrint;
