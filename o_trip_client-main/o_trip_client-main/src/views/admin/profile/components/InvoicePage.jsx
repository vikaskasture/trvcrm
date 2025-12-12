import React from 'react';
import Invoice from './Invoice';

const InvoicePage = () => {
  const data = {
    customerName: 'Shashank Helaskar',
    customerLocation: 'Pune',
    billTo: 'Mobile No : + 91-8983934354',
    mobileNo: '',
    narration: 'Demo',
    invoiceItems: [
      {
        srNo: 1,
        particular: 'Custom Package Name, Package Location',
        customPackageName: '',
        packageLocation: '',
        date: '13-03-2024',
        itemType: 'Package',
        subTotal: 'Indian RupeeTwo Thousand Forty Eight only',
      },
    ],
    invoiceDetails: {
      invoiceNo: 'M-INV0000000001',
      invoiceDate: '13-03-2024',
      invoiceDueDate: '13-03-2024',
    },
    bankDetails: {
      accountHolderName: '',
      bankName: '',
      accountNumber: '409001593007',
      ifscCode: '',
      swiftCode: '',
      branchNameAddress: 'ComputerGenerated Report. Requires No Signature',
    },
  };

  return (
    <div>
      <h1>Invoice</h1>
      <Invoice data={data} />
    </div>
  );
};

export default InvoicePage;