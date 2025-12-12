import mongoose from "mongoose";

const Schema = mongoose.Schema;

// SCHEMA FOR ACCOUNT
const accountSchema = new Schema({
  officialName: { type: String },
  GstNo: { type: String },
  CinNo: { type: String },
  panNo: { type: String },
  account_id: { type: String },
  accountholderName: { type: String },
  accountNumber: { type: String },
  ifsccode: { type: String },
  banckname: { type: String },
  branchname: { type: String },
  swiftcode: { type: String },
  hsncode: { type: String },
  date_time: { type: Date },
});
export const accountModel = mongoose.model("account", accountSchema, "account");

// SCHEMA FOR SETTINGS
const settingsSchema = new Schema({
  company_id: { type: String },
  agencyName: { type: String },
  address: { type: String },
  company_email: { type: String },
  company_contact_no: { type: String },
  company_website: { type: String },
  company_person_name: { type: String },
  company_person_last_name: { type: String },
  company_person_mobile: { type: String },
  company_person_email: { type: String },
  company_logo: { type: String },
  company_gst_no: { type: String },
  pincode: { type: String },
  country: { type: String },
  state: { type: String },
  city: { type: String },
  phonenum: { type: String },
  alternatenum: { type: String },
  date_time: { type: Date },
});
export const settingsModel = mongoose.model(
  "settings",
  settingsSchema,
  "settings"
);

// SCHEMA FOR CLIENT
const clientSchema = new Schema({
  name: { type: String },
  mobile_no: { type: String },
  email: { type: String },
  country: { type: String },
  city: { type: String },
  firm_name: { type: String },
  cust_gst: { type: String },
  state: { type: String },
  package_type: { type: String },
  note: { type: String },
  lead_documents: [{ path: { type: String } }],
  dateOfLead: { type: Date, default: Date.now },
  client_type: { type: String },
});
export const clientModel = mongoose.model("client", clientSchema, "client");

// SCHEMA FOR USER
const userSchema = new Schema({
  username: { type: String },
  password: { type: String },
});
export const userModel = mongoose.model("user", userSchema, "user");

// SCHEMA FOR CUSTOMER
const customerSchema = new Schema({
  cust_id: { type: String },
  cust_name: { type: String },
  mobile_no: { type: String },
  cust_email: { type: String },
  country: { type: String },
  city: { type: String },
  cust_gst_no: { type: String },
  state: { type: String },
  pan_no: { type: String },
  date_time: { type: Date },
});
export const customerModel = mongoose.model(
  "customer",
  customerSchema,
  "customer"
);

// SCHEMA FOR INTERNATIONAL-INVOICE
const internationalinvoiceSchema = new Schema({
  client_id: { type: mongoose.Schema.Types.ObjectId, ref: "client" },
  quotation_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "internationalquot",
  },
  quotation_type: { type: String },
  cust_name: { type: String },
  invoice_number: { type: String },
  start_date: { type: Date },
  end_date: { type: String },
  proposal_title: { type: String },
  budget: { type: String },
  follow_up_date: { type: String },
  no_of_adult: { type: String },
  no_of_children: { type: String },
  package_type: { type: String },
  destination: { type: String },
  traveldate: { type: Date },
  duration: { type: String },
  currency: { type: String },
  roe: { type: String },
  amountininr: { type: String },
  amount: { type: String },
  gst: { type: String },
  gstamount: { type: String },
  totalprice: { type: String },
  netvisacost: { type: String },
  vendorname: { type: String },
  netinsurancecost: { type: String },
  totalpackagecost: { type: String },
  markup: { type: String },
  grosscost: { type: String },
  gstcost: { type: String },
  tlscost: { type: String },
  ideal_collection: { type: String },
  actual_collection: { type: String },
  deficit: { type: String },
  itinerary: { type: String },
  add_file: [{ path: { type: String }, name: { type: String } }],
  date_time: { type: Date },
});
export const internationalinvoiceModel = mongoose.model(
  "internationalinvoice",
  internationalinvoiceSchema,
  "internationalinvoice"
);

// SCHEMA FOR DOMESTIC-INVOICE
const domesticinvoiceSchema = new Schema({
  client_id: { type: mongoose.Schema.Types.ObjectId, ref: "client" },
  quotation_id: { type: mongoose.Schema.Types.ObjectId, ref: "domesticquot" },
  quotation_type: { type: String },
  invoice_number: { type: String },
  cust_name: { type: String },
  start_date: { type: Date },
  end_date: { type: String },
  proposal_title: { type: String },
  budget: { type: String },
  follow_up_date: { type: String },
  no_of_adult: { type: String },
  no_of_children: { type: String },
  package_type: { type: String },
  destination: { type: String },
  travel_date: { type: Date },
  duration: { type: String },
  net_cost: { type: String },
  gross_cost: { type: String },
  discount: { type: String },
  gstamount: { type: String },
  gst: { type: String },
  markup: { type: String },
  ideal_collection: { type: String },
  actual_collection: { type: String },
  deficit: { type: String },
  cancellation_charges: { type: String },
  refund_amount: { type: String },
  add_file: [{ path: { type: String }, name: { type: String } }],
  date_time: { type: Date },
});
export const domesticinvoiceModel = mongoose.model(
  "domesticinvoice",
  domesticinvoiceSchema,
  "domesticinvoice"
);

// SCHEMA FOR HOTELBOOKING-INVOICE
const hotelbookinginvoiceSchema = new Schema({
  client_id: { type: mongoose.Schema.Types.ObjectId, ref: "client" },
  quotation_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "hotelbookingquot",
  },
  quotation_type: { type: String },
  cust_name: { type: String },
  start_date: { type: Date },
  invoice_number: { type: String },
  end_date: { type: String },
  proposal_title: { type: String },
  budget: { type: String },
  follow_up_date: { type: String },
  no_of_adult: { type: String },
  no_of_children: { type: String },
  package_type: { type: String },
  hotel_name: { type: String },
  check_in_date: { type: Date },
  check_out_date: { type: Date },
  no_of_rooms: { type: String },
  booking_source: { type: String },
  net_cost: { type: String },
  mark_up: { type: String },
  gst_on_markup: { type: String },
  ideal_collection: { type: String },
  actual_collection: { type: String },
  deficit: { type: String },
  cancellation_charges: { type: String },
  refund_amount: { type: String },
  add_file: [{ path: { type: String }, name: { type: String } }],
  date_time: { type: Date },
});
export const hotelbookinginvoiceModel = mongoose.model(
  "hotelbookinginvoice",
  hotelbookinginvoiceSchema,
  "hotelbookinginvoice"
);

// SCHEMA FOR VISA-INVOICE
const visainvoiceSchema = new Schema({
  client_id: { type: mongoose.Schema.Types.ObjectId, ref: "client" },
  quotation_id: { type: mongoose.Schema.Types.ObjectId, ref: "visaquotation" },
  quotation_type: { type: String },
  cust_name: { type: String },
  invoice_number: { type: String },
  start_date: { type: Date },
  end_date: { type: String },
  proposal_title: { type: String },
  budget: { type: String },
  follow_up_date: { type: String },
  no_of_adult: { type: String },
  no_of_children: { type: String },
  package_type: { type: String },
  visa_type: { type: String },
  no_of_person: { type: String },
  net_cost: { type: String },
  mark_up: { type: String },
  gst: { type: String },
  ideal_collection: { type: String },
  actual_collection: { type: String },
  deficit: { type: String },
  add_file: [{ path: { type: String }, name: { type: String } }],
  date_time: { type: Date },
});
export const visainvoiceModel = mongoose.model(
  "visainvoice",
  visainvoiceSchema,
  "visainvoice"
);

// Invoice For Flight
const flightInvoiceSchema = new Schema({
  client_id: { type: mongoose.Schema.Types.ObjectId, ref: "client" },
  quotation_id: { type: mongoose.Schema.Types.ObjectId, ref: "flightquot" },
  quotation_type: { type: String },
  cust_name: { type: String },
  start_date: { type: Date },
  invoice_number: { type: String },
  end_date: { type: String },
  proposal_title: { type: String },
  budget: { type: String },
  follow_up_date: { type: String },
  no_of_adult: { type: String },
  no_of_children: { type: String },
  package_type: { type: String },
  trip_type: { type: String },
  from: { type: String },
  to: { type: String },
  departure_date: { type: Date },
  travel_date: { type: Date },
  travel_date_return: { type: Date },
  airline: { type: String },
  pnr: { type: String },
  pnr_return: { type: String },
  booking_source: { type: String },
  net_cost: { type: String },
  mark_up: { type: String },
  gst_on_markup: { type: String },
  ideal_collection: { type: String },
  actual_collection: { type: String },
  deficit: { type: String },
  cancellation_charges: { type: String },
  refund_amount: { type: String },
  add_file: [{ path: { type: String }, name: { type: String } }],
  multi_city_route: [
    {
      diparture_city: { type: String },
      destination_city: { type: String },
      travel_date: { type: String },
      pnr: { type: String },
    },
  ],
  date_time: { type: String },
});
export const flightInvoiceModel = mongoose.model(
  "flightInvoice",
  flightInvoiceSchema,
  "flightInvoice"
);

// Invoice For Insurance
const insuranceInvoiceSchema = new Schema({
  client_id: { type: mongoose.Schema.Types.ObjectId, ref: "client" },
  quotation_id: { type: mongoose.Schema.Types.ObjectId, ref: "insurancequot" },
  quotation_type: { type: String },
  invoice_number: { type: String },
  cust_name: { type: String },
  start_date: { type: Date },
  end_date: { type: Date },
  proposal_title: { type: String },
  budget: { type: String },
  follow_up_date: { type: Date },
  no_of_adult: { type: String },
  no_of_children: { type: String },
  package_type: { type: String },
  insurance_type: { type: String },
  no_of_person: { type: String },
  net_cost: { type: String },
  mark_up: { type: String },
  gst_on_markup: { type: String },
  ideal_collection: { type: String },
  actual_collection: { type: String },
  deficit: { type: String },
  add_file: [{ path: { type: String }, name: { type: String } }],
  date_time: { type: Date },
});
export const insuranceInvoiceModel = mongoose.model(
  "insuranceInvoice",
  insuranceInvoiceSchema,
  "insuranceInvoice"
);

// =========================>========================>========================>====================>
// SCHEMA FOR INTERNATIONAL-QUOATATION
const internationalquotSchema = new Schema({
  client_id: { type: mongoose.Schema.Types.ObjectId, ref: "client" },
  cust_name: { type: String },
  quotation_number: { type: String },
  start_date: { type: Date },
  end_date: { type: String },
  proposal_title: { type: String },
  budget: { type: String },
  follow_up_date: { type: String },
  no_of_adult: { type: String },
  no_of_children: { type: String },
  package_type: { type: String },
  destination: { type: String },
  traveldate: { type: Date },
  duration: { type: String },
  currency: { type: String },
  roe: { type: String },
  amountininr: { type: String },
  amount: { type: String },
  gst: { type: String },
  netvisacost: { type: String },
  vendorname: { type: String },
  netinsurancecost: { type: String },
  totalpackagecost: { type: String },
  markup: { type: String },
  grosscost: { type: String },
  gstcost: { type: String },
  tlscost: { type: String },
  idealcollection: { type: String },
  actual_collection: { type: String },
  deficit: { type: String },
  gstamount: { type: String },
  totalprice: { type: String },
  add_file: [{ path: { type: String }, name: { type: String } }],
  editorContents: {
    overview: { type: String },
    itinerary: { type: String },
    flight: { type: String },
    hotel: { type: String },
    inclusions: { type: String },
    exclusions: { type: String },
    photogallery: [{ path: { type: String } }],
    priceguideline: { type: String },
    termsconditions: { type: String },
  },
  date_time: { type: Date },
});
export const internationalquotModel = mongoose.model(
  "internationalquot",
  internationalquotSchema,
  "internationalquot"
);

// SCHEMA FOR DOMESTIC-QUOATATION
const domesticquotSchema = new Schema({
  client_id: { type: mongoose.Schema.Types.ObjectId, ref: "client" },
  cust_name: { type: String },
  quotation_number: { type: String },
  start_date: { type: Date },
  end_date: { type: String },
  proposal_title: { type: String },
  budget: { type: String },
  follow_up_date: { type: String },
  no_of_adult: { type: String },
  no_of_children: { type: String },
  package_type: { type: String },
  destination: { type: String },
  travel_date: { type: Date },
  duration: { type: String },
  net_cost: { type: String },
  gross_cost: { type: String },
  discount: { type: String },
  gst: { type: String },
  ideal_collection: { type: String },
  actual_collection: { type: String },
  deficit: { type: String },
  gstamount: { type: String },
  cancellation_charges: { type: String },
  refund_amount: { type: String },
  markup: { type: String },
  add_file: [{ path: { type: String }, name: { type: String } }],
  editorContents: {
    overview: { type: String },
    itinerary: { type: String },
    flight: { type: String },
    hotel: { type: String },
    inclusions: { type: String },
    exclusions: { type: String },
    photogallery: [{ path: { type: String } }],
    priceguideline: { type: String },
    termsconditions: { type: String },
  },
  date_time: { type: Date },
});
export const domesticquotModel = mongoose.model(
  "domesticquot",
  domesticquotSchema,
  "domesticquot"
);

// SCHEMA FOR HOTELBOOKING-QUOATATION
const hotelbookingquotSchema = new Schema({
  client_id: { type: mongoose.Schema.Types.ObjectId, ref: "client" },
  cust_name: { type: String },
  quotation_number: { type: String },
  start_date: { type: Date },
  end_date: { type: Date },
  proposal_title: { type: String },
  budget: { type: String },
  follow_up_date: { type: String },
  no_of_adult: { type: String },
  no_of_children: { type: String },
  package_type: { type: String },
  hotel_name: { type: String },
  check_in_date: { type: Date },
  check_out_date: { type: Date },
  no_of_rooms: { type: String },
  booking_source: { type: String },
  net_cost: { type: String },
  mark_up: { type: String },
  gst_on_markup: { type: String },
  ideal_collection: { type: String },
  actual_collection: { type: String },
  deficit: { type: String },
  cancellation_charges: { type: String },
  refund_amount: { type: String },
  add_file: [{ path: { type: String }, name: { type: String } }],
  editorContents: {
    overview: { type: String },
    itinerary: { type: String },
    flight: { type: String },
    hotel: { type: String },
    inclusions: { type: String },
    exclusions: { type: String },
    photogallery: [{ path: { type: String } }],
    priceguideline: { type: String },
    termsconditions: { type: String },
  },
  date_time: { type: Date },
});
export const hotelbookingquotModel = mongoose.model(
  "hotelbookingquot",
  hotelbookingquotSchema,
  "hotelbookingquot"
);

// SCHEMA FOR VISA-QUOATATION
const visaquotationSchema = new Schema({
  client_id: { type: mongoose.Schema.Types.ObjectId, ref: "client" },
  cust_name: { type: String },
  quotation_number: { type: String },
  start_date: { type: Date },
  end_date: { type: String },
  proposal_title: { type: String },
  budget: { type: String },
  follow_up_date: { type: String },
  vendorname: { type: String },
  no_of_adult: { type: String },
  no_of_children: { type: String },
  package_type: { type: String },
  visa_type: { type: String },
  add_file: [{ path: { type: String }, name: { type: String } }],
  no_of_person: { type: String },
  net_cost: { type: String },
  mark_up: { type: String },
  gst: { type: String },
  ideal_collection: { type: String },
  actual_collection: { type: String },
  deficit: { type: String },
  date_time: { type: Date },
});
export const visaquotationModel = mongoose.model(
  "visaquotation",
  visaquotationSchema,
  "visaquotation"
);

// SCHEMA FOR FLIGHT-QUOATATION
const flightquotSchema = new Schema({
  client_id: { type: mongoose.Schema.Types.ObjectId, ref: "client" },
  cust_name: { type: String },
  quotation_number: { type: String },
  start_date: { type: Date },
  end_date: { type: String },
  proposal_title: { type: String },
  budget: { type: String },
  follow_up_date: { type: String },
  no_of_adult: { type: String },
  no_of_children: { type: String },
  package_type: { type: String },
  trip_type: { type: String },
  from: { type: String },
  to: { type: String },
  travel_date: { type: Date },
  departure_date: { type: Date },
  return_date: { type: Date },
  travel_date_return: { type: Date },
  airline: { type: String },
  pnr: { type: String },
  pnr_return: { type: String },
  booking_source: { type: String },
  net_cost: { type: String },
  mark_up: { type: String },
  gst_on_markup: { type: String },
  ideal_collection: { type: String },
  actual_collection: { type: String },
  deficit: { type: String },
  cancellation_charges: { type: String },
  refund_amount: { type: String },
  add_file: [{ path: { type: String }, name: { type: String } }],
  multi_city_route: [
    {
      diparture_city: { type: String },
      destination_city: { type: String },
      travel_date: { type: Date },
      pnr: { type: String },
    },
  ],
  date_time: { type: Date },
});
export const flightquotModel = mongoose.model(
  "flightquot",
  flightquotSchema,
  "flightquot"
);

// SCHEMA FOR INSURANCE-QUOATATION
const insurancequotSchema = new Schema({
  client_id: { type: mongoose.Schema.Types.ObjectId, ref: "client" },
  cust_name: { type: String },
  start_date: { type: Date },
  quotation_number: { type: String },
  end_date: { type: String },
  proposal_title: { type: String },
  budget: { type: String },
  follow_up_date: { type: String },
  no_of_adult: { type: String },
  vendorname: { type: String },
  no_of_children: { type: String },
  package_type: { type: String },
  insurance_type: { type: String },
  no_of_person: { type: String },
  net_cost: { type: String },
  mark_up: { type: String },
  gst_on_markup: { type: String },
  ideal_collection: { type: String },
  actual_collection: { type: String },
  deficit: { type: String },
  add_file: [{ path: { type: String }, name: { type: String } }],
  date_time: { type: String },
});
export const insurancequotModel = mongoose.model(
  "insurancequot",
  insurancequotSchema,
  "insurancequot"
);

//  SCHEMA FOR REMARK
const remarkSchema = new Schema({
  remark: { type: String },
  invoiceid: { type: String },
  dateOfRemark: { type: Date, default: Date.now },
});
export const remarkModel = mongoose.model("remark", remarkSchema, "remark");
