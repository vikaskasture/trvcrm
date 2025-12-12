import express from "express";
import {
  customer,
  // getCustData,
  postAccountDetails,
  postSettingsDetails,
  saveAdminData,
  resetPassword,
  getData,
  saveClientForm,
  getQuotationData,
  postInternationalQuotation,
  postDomesticQuotation,
  postHotelQuotation,
  postVisaQuotation,
  postInsuranceData,
  quotationCombinedData,
  saveInvoiceData,
  invoiceCombinedData,
  updateLeadData,
  postFlightData,
  getSettingsData,
  getAccountData,
  updateInternationalInvoice,
  updateDomesticInvoice,
  updateHotelbookInvoice,
  updateVisaInvoice,
  updateInsuranceInvoice,
  updateAccountData,
  updateProfileData,
  updatFlightInvoice,
  updateInternationalQuotation,
  updateDomesticQuotaion,
  updateHotelbookQuotation,
  updateInsuranceQuotation,
  updateVisaQuotation,
  updatFlightQuotation,
  postRemarkDetails,
  getRemarkData,
  deleteFile,
  deleteItineraryFile,
  addNewQuotationFile,
  addNewInvoiceFile,
  getDownload,
  getDownloadinvoice
} from "../services/index.js";

const routes = express.Router();

// POST ROUTES
routes.post("/settings", postSettingsDetails);
routes.post("/account", postAccountDetails);
routes.post("/user", saveAdminData);
routes.post("/international-quot", postInternationalQuotation);
routes.post("/cust", customer);
// routes.post("/save-cust", saveCustData);
routes.post("/domestic-quot", postDomesticQuotation);
routes.post("/hotel-quot", postHotelQuotation);
routes.post("/visa-quot", postVisaQuotation);
routes.post("/insurance-quot", postInsuranceData);
routes.post("/save-lead", saveClientForm);
routes.post("/save-invoice-data", saveInvoiceData);
routes.post("/flight-quot", postFlightData);
routes.post("/remark-details", postRemarkDetails);
routes.post("/add-file", addNewQuotationFile);
routes.post("/add-invoice-file", addNewInvoiceFile);

// GET ROUTES
routes.get("/get-leads", getData);
routes.get("/get-quotation-data", getQuotationData);
routes.get("/get-combine-quotation-data", quotationCombinedData);
routes.get("/get-combine-invoice-data", invoiceCombinedData);
routes.get("/settingdata", getSettingsData);
routes.get("/accountdata", getAccountData);
routes.get("/remarkdata", getRemarkData);

//Update Data
routes.patch("/update-lead", updateLeadData);
routes.patch("/update-invoice/:id", updateInternationalInvoice);
routes.patch("/update-domestic-invoice/:id", updateDomesticInvoice);
routes.patch("/update-hotelbook-invoice/:id", updateHotelbookInvoice);
routes.patch("/update-visa-invoice/:id", updateVisaInvoice);
routes.patch("/update-insurance-invoice/:id", updateInsuranceInvoice);
routes.patch("/update-flight-invoice/:id", updatFlightInvoice);
routes.patch("/update-account", updateAccountData);
routes.patch("/update-profile", updateProfileData);
routes.patch(
  "/update-international-quotation/:id",
  updateInternationalQuotation
);
routes.patch("/update-domestic-quotation/:id", updateDomesticQuotaion);
routes.patch("/update-hotelbook-quotation/:id", updateHotelbookQuotation);
routes.patch("/update-insurance-quotation/:id", updateInsuranceQuotation);
routes.patch("/update-visa-quotation/:id", updateVisaQuotation);
routes.patch("/update-flight-quotation/:id", updatFlightQuotation);
routes.patch("/download-file", getDownload);
routes.patch("/download-invoice-file", getDownloadinvoice);
routes.patch("/reset-password", resetPassword);

//API to delete file
routes.delete("/delete-file/:leadId/:documentId", deleteFile);
routes.delete("/delete-itinerary-file/:id/:documentId", deleteItineraryFile);

export default routes;
