import React from 'react';

const Invoice = ({ data }) => {
  return (
    <div>
      <h2>O'TRIPS Holidays, VISA & Air Tickets</h2>
      <p>
        {data.customerName} {data.customerLocation}
      </p>
      <p>Bill To: {data.billTo}</p>
      <p>Mobile No: {data.mobileNo}</p>
      <h3>Narration: {data.narration}</h3>
      <table>
        <thead>
          <tr>
            <th>Sr No</th>
            <th>Particular</th>
            <th>Custom Package Name, Package Location</th>
            <th>Date</th>
            <th>Item Type</th>
            <th>Sub Total</th>
          </tr>
        </thead>
        <tbody>
          {data.invoiceItems.map((item, index) => (
            <tr key={index}>
              <td>{item.srNo}</td>
              <td>{item.particular}</td>
              <td>{item.customPackageName}, {item.packageLocation}</td>
              <td>{item.date}</td>
              <td>{item.itemType}</td>
              <td>{item.subTotal}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        <p>
          Invoice No: {data.invoiceDetails.invoiceNo}
          <br />
          Invoice Date: {data.invoiceDetails.invoiceDate}
          <br />
          Invoice Due Date: {data.invoiceDetails.invoiceDueDate}
        </p><p>
          Account Holder Name: {data.bankDetails.accountHolderName}
          <br />
          Bank Name: {data.bankDetails.bankName}
          <br />
          Account Number: {data.bankDetails.accountNumber}
          <br />
          IFSC Code: {data.bankDetails.ifscCode}
          <br />
          SWIFT Code: {data.bankDetails.swiftCode}
          <br />
          Branch Name/Address: {data.bankDetails.branchNameAddress}
        </p>
      </div>
    </div>
  );
};

export default Invoice;