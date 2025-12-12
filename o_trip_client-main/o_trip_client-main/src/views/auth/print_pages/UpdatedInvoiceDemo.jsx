import React, { useRef, useEffect, useState } from 'react'
import { useReactToPrint } from "react-to-print";
import Card from 'components/card';
//import { Document, Page, Image, StyleSheet } from '@react-pdf/renderer';
// import Image from "./pic.png"
// import html2canvas from 'html2canvas';
//import { Document, Page, Text, View, Font, StyleSheet, Image } from "@react-pdf/renderer";

// import jsPDF from 'jspdf';
// import { PrintContextConsumer } from 'react-to-print';

function UpdatedInvoiceDemo (){

  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: "emp-data",
    onAfterPrint: () => alert("print success"),
    
  });
  {/*const styles = StyleSheet.create({
    image: {
      width: 200, // Adjust the width as needed
      height: 200, // Adjust the height as needed
    },
  }); */}

  return (
    <>
      <Card extra={"w-full pb-10 p-4 h-full"}>
        <div ref={componentRef} className="w-full h-full overflow border border-gray" style={{ padding: "20px 20px" }}>
          <div class="flex justify-between items-start">
            
            {/* <div class="md:block hidden w-1/6">
            <img
                src={Image}
                alt="Image Not Allowed"
                //style={styles.image}
                onLoad={handlePrint}
              />
            </div> */}
            <div class="ml-4" >

              <b><h4 class="text-base font-semibold leading-7 text-black-500 mt-5 mb-4">O TRIPS </h4></b>
              <h6>Address</h6>
              <h6>phone :    +91 9028884420</h6>
              <h6 >Email :   otripsind@gmail.com </h6>

            </div>

            <div>

            </div>


          </div>
          <div  >
            <h2 class="mb-5 text-base font-semibold leading-7 text-black text-center">
              Tax Invoice
            </h2>
            {/* Bill */}
            <div class="flex">
              <div class="md:block hidden w-1/2 border border-black">
                <h6 class="text-base font-semibold leading-7 text-black ml-4">Bill To</h6>
                <h6 class="text-base font-semibold leading-7 text-black ml-4">Name:</h6>
                <h6 class="text-base font-semibold leading-7 text-black ml-4">Address:</h6>
                <h6 class="text-base font-semibold leading-7 text-black ml-4">Mobile Number:</h6>
              </div>
              {/* Invoice Details */}
              <div class="md:block hidden w-1/2 border border-black">
                <h6 class="text-base font-semibold leading-7 text-black ml-4">Invoice Details</h6>
                <h6 class="text-base font-semibold leading-7 text-black ml-4">Invoice No:</h6>
                <h6 class="text-base font-semibold leading-7 text-black ml-4">Invoice Date:</h6>
                <h6 class="text-base font-semibold leading-7 text-black ml-4">Invoice Duo Date:</h6>
              </div>
            </div>
          </div>

          <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700"></hr>
          {/* Narration */}
          <div>
            <h2 class="mb-5 text-base font-semibold leading-7 text-black text-start">
              Narration:Demo
            </h2>
          </div>
          <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700"></hr>
          {/* Table */}
          <div class="flex justify-start ">
            <div class="overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200" >
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sr No</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Particular</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Price</th>
                  </tr>
                </thead>
                <tbody >
                  <tr>
                    <td class="border px-4 py-2 w-64">1</td>
                    <td class="border px-4 py-2 w-64">Package Location:</td>
                    <td class="border px-4 py-2 w-64">INR 2048.00</td>
                  </tr>
                  <tr>

                    <td class="border px-4 py-2 w-64">sub Total</td>
                    <td class="px-6 py-4 whitespace-nowrap"></td>
                    <td class="border px-4 py-2 w-64">INR 2048.00</td>
                  </tr>
                  <tr>

                    <td class="border px-4 py-2 w-64">Indian Rupees Two Thousand</td>
                    <td class="border px-4  w-64"></td>
                    <td class="border px-4 py-2 w-64">INR 2048.00</td>
                  </tr>
                </tbody>

              </table>

            </div>

          </div>
          -Total price inclusive all taxes
          {/*Bank Details */}
          <div>
            <h2 class="mb-5 text-base font-semibold leading-7 text-black text-center">
              Bank Details
            </h2>
            <div class="overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Account Holder Name</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bank Name</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Account Number</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">IFSC Code</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Swift Code</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Branch Name/Address</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <tr>
                    <td class="border px-4 py-2 w-64">---</td>
                    <td class="border px-4 py-2 w-64">---</td>
                    <td class="border px-4 py-2 w-64">409001593007</td>
                    <td class="border px-4 py-2 w-64">---</td>
                    <td class="border px-4 py-2 w-64">---</td>
                    <td class="border px-4 py-2 w-64">---</td>
                  </tr>

                </tbody>
              </table>
            </div>

          </div>
        </div>
        <div className="flex place-content-center">
          <button type="button" className="mt-4 place-content-center rounded border-gray-600 bg-red-500 px-5 py-1 text-white hover:bg-red-700"
            onClick={handlePrint}>Download PDF</button>
        </div>
      </Card>
    </>
  )
}

export default UpdatedInvoiceDemo;