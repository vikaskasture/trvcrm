import {
  uploadCompanyLogo,
  lead_document,
  deleteFileFromFolder,
  uploadNewQuotationFile,
} from "../middleware/index.js";
import { upload_gallery_image } from "../middleware/index.js";
import fs from "fs";
import {
  accountModel,
  customerModel,
  internationalquotModel,
  domesticquotModel,
  settingsModel,
  userModel,
  clientModel,
  hotelbookingquotModel,
  insurancequotModel,
  visaquotationModel,
  internationalinvoiceModel,
  hotelbookinginvoiceModel,
  domesticinvoiceModel,
  insuranceInvoiceModel,
  visainvoiceModel,
  flightquotModel,
  flightInvoiceModel,
  remarkModel,
} from "../schemas/index.js";
import { generateAccessToken } from "../middleware/jwt/index.js";
import bcrypt from "bcrypt";

// POST SETTINGS DETAILS
export const postSettingsDetails = async (req, res) => {
  uploadCompanyLogo(req, res, async (err) => {
    if (err) return console.log(err);
    const formData = await JSON.parse(req.body.formData);
    const {
      agencyName,
      address,
      pincode,
      country,
      state,
      city,
      phonenum,
      alternatenum,
      company_person_name,
      company_person_last_name,
      company_person_email,
      company_person_mobile,
      company_website,
    } = formData;

    const filePath = req.file.path;
    try {
      const settings = await settingsModel({
        agencyName,
        address,
        pincode,
        country,
        state,
        city,
        phonenum,
        alternatenum,
        company_person_name,
        company_person_last_name,
        company_person_email,
        company_person_mobile,
        company_website,
        company_logo: filePath,
      });
      await settings.save();
      // const settingId = settings._id;

      return res
        .status(200)
        .json({ message: "Settings data inserted successfully" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Internal server error" });
    }
  });
};

// FETCH SETTINGS DATA
export const getSettingsData = async (req, res) => {
  try {
    const data = await settingsModel.find();
    if (!data) {
      res.status(401).json({ message: "Data not found" });
    }

    res.status(200).json({ data });
  } catch (err) {
    console.log(err);
  }
};

//UPDATE PROFILE SETTINGS
export const updateProfileData = async (req, res) => {
  const {
    id,
    agencyName,
    address,
    pincode,
    country,
    state,
    city,
    phonenum,
    alternatenum,
    company_person_name,
    company_person_last_name,
    company_person_email,
    company_person_mobile,
    company_website,
  } = req.body;
  // console.log(req.body);
  try {
    await settingsModel.findByIdAndUpdate(
      { _id: id },
      {
        $set: {
          agencyName,
          address,
          pincode,
          country,
          state,
          city,
          phonenum,
          alternatenum,
          company_person_name,
          company_person_last_name,
          company_person_email,
          company_person_mobile,
          company_website,
        },
      }
    );
    res
      .status(200)
      .json({ message: "Profile setting has been updated successfully!" });
  } catch (err) {
    console.log(err);
  }
};

//FETCH ACCOUNT DETAILS
export const getAccountData = async (req, res) => {
  try {
    const data = await accountModel.find();
    if (!data) {
      res.status(401).json({ message: "Data not found" });
    }
    res.status(200).json({ data });
  } catch (err) {
    console.log(err);
  }
};

// UPDATE ACCOUNT DETAILS
export const updateAccountData = async (req, res) => {
  const {
    id,
    officialName,
    GstNo,
    CinNo,
    panNo,
    accountholderName,
    accountNumber,
    ifsccode,
    banckname,
    swiftcode,
    branchname,
    hsncode,
  } = req.body;
  try {
    await accountModel.findByIdAndUpdate(
      { _id: id },
      {
        $set: {
          officialName,
          GstNo,
          CinNo,
          panNo,
          accountholderName,
          accountNumber,
          ifsccode,
          banckname,
          branchname,
          swiftcode,
          hsncode,
        },
      }
    );
    res
      .status(200)
      .json({ message: "Account data has been updated successfully!" });
  } catch (err) {
    console.log(err);
  }
};

// POST ACCOUNT DETAILS
export const postAccountDetails = async (req, res) => {
  const {
    officialName,
    GstNo,
    CinNo,
    panNo,
    accountholderName,
    accountNumber,
    ifsccode,
    banckname,
    branchname,
    swiftcode,
    hsncode,
  } = req.body;
  try {
    const account = await accountModel({
      officialName,
      GstNo,
      CinNo,
      panNo,
      accountholderName,
      accountNumber,
      CinNo,
      ifsccode,
      banckname,
      branchname,
      swiftcode,
      hsncode,
    });
    await account.save();
    // const accountId = account._id;

    return res
      .status(200)
      .json({ message: "Account details inserted successfully" });
  } catch (error) {
    console.log(res);
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// POST SAVE ADMIN DATA
export const saveAdminData = async (req, res) => {
  const { username, password } = req.body;

  try {
    const foundUser = await userModel.findOne({ username });

    if (!foundUser) {
      return res.status(401).json({
        message: "Credentials don't match any existing users",
      });
    }

    const isMatch = await bcrypt.compare(password, foundUser.password);

    if (isMatch) {
      return res.status(200).json({
        message: "Login Successful!",
        accessToken: generateAccessToken(foundUser),
      });
    } else {
      return res.status(401).json({ message: "Invalid Credentials" });
    }
  } catch (err) {
    console.error("Login Error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const resetPassword = async (req, res) => {
  const { email, newPassword } = req.body;

  try {
    const foundUser = await userModel.findOne({ username: email });

    if (!foundUser) {
      return res.status(404).json({ message: "Credentials don't match any existing users" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    foundUser.password = hashedPassword;
    await foundUser.save();

    return res.status(200).json({ message: "Password has been reset successfully" });

  } catch (error) {
    console.error("Error resetting password", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// POST INTERNATIONAL QUOTATION CALCULATION DATA
export const postInternationalQuotation = async (req, res) => {
  upload_gallery_image(req, res, async (err) => {
    if (err) return console.log(err);
    const formData = await JSON.parse(req.body.formData);
    const editorContents = await JSON.parse(req.body.editorContents);
    const parentData = await JSON.parse(req.body.parentData);
    const clientId = await JSON.parse(req.body.clientId);
    const name = await JSON.parse(req.body.name);

    const internationalQuatationData = await internationalquotModel.find();
    const domesticQuotationData = await domesticquotModel.find();
    const hotelBookingQuotationData = await hotelbookingquotModel.find();
    const insuranceQuotationData = await insurancequotModel.find();
    const visaQuotationData = await visaquotationModel.find();
    const flightQuotationData = await flightquotModel.find();

    const combinedData = [
      ...internationalQuatationData,
      ...domesticQuotationData,
      ...hotelBookingQuotationData,
      ...insuranceQuotationData,
      ...visaQuotationData,
      ...flightQuotationData,
    ];

    const count = combinedData.length + 1;

    let quotationNumber;
    if (combinedData.length < 10) {
      quotationNumber = `OTRIPSQUT10${count}`;
    } else if (combinedData.length < 99) {
      quotationNumber = `OTRIPSQUT1${count}`;
    } else if (combinedData.length < 999) {
      quotationNumber = `OTRIPSQUT${count}`;
    } else {
      quotationNumber = `OTRIPSQUT${count}`;
    }

    const {
      destination,
      traveldate,
      duration,
      currency,
      roe,
      amountininr,
      amount,
      gst,
      netvisacost,
      vendorname,
      netinsurancecost,
      totalpackagecost,
      markup,
      grosscost,
      gstcost,
      gstamount,
      totalprice,
      tlscost,
      idealcollection,
      actualcollection,
      deficit,
    } = formData;

    const {
      itinerary,
      overview,
      flight,
      hotel,
      inclusions,
      exclusions,
      priceguideline,
      termsconditions,
    } = editorContents;

    const {
      start_date,
      end_date,
      proposal_title,
      budget,
      follow_up_date,
      no_of_adult,
      no_of_children,
      package_type,
    } = parentData;

    const photogallery = req.files.map((file) => ({
      path: file.path,
    }));

    try {
      const data = new internationalquotModel({
        client_id: clientId,
        cust_name: name,
        quotation_number: quotationNumber,
        start_date,
        end_date,
        proposal_title,
        budget,
        follow_up_date,
        no_of_adult,
        no_of_children,
        package_type,
        destination,
        traveldate,
        duration,
        currency,
        roe,
        amountininr,
        amount,
        gst,
        gstamount,
        totalprice,
        netvisacost,
        vendorname,
        netinsurancecost,
        totalpackagecost,
        markup,
        grosscost,
        gstcost,
        tlscost,
        idealcollection,
        actual_collection: actualcollection,
        deficit,
        editorContents: {
          itinerary,
          overview,
          flight,
          hotel,
          inclusions,
          exclusions,
          photogallery,
          priceguideline,
          termsconditions,
        },
        date_time: new Date(),
      });

      if (!data) {
        res.status(401).json({ message: "Data not found" });
      } else {
        const saveData = data.save();
        if (!saveData) {
          return res.status(500).json({ message: "Error saving data" });
        }
        return res.status(200).json({
          message: "International package quotation created successfully!",
        });
      }
    } catch (err) {
      console.log(err);
    }
  });
};

// POST DOMESTIC DATA
export const postDomesticQuotation = async (req, res) => {
  upload_gallery_image(req, res, async (err) => {
    if (err) return console.log(err);
    const formData = await JSON.parse(req.body.formData);
    const editorContents = await JSON.parse(req.body.editorContents);
    const parentData = await JSON.parse(req.body.parentData);
    const clientId = await JSON.parse(req.body.clientId);
    const name = await JSON.parse(req.body.name);

    const internationalQuatationData = await internationalquotModel.find();
    const domesticQuotationData = await domesticquotModel.find();
    const hotelBookingQuotationData = await hotelbookingquotModel.find();
    const insuranceQuotationData = await insurancequotModel.find();
    const visaQuotationData = await visaquotationModel.find();
    const flightQuotationData = await flightquotModel.find();

    const combinedData = [
      ...internationalQuatationData,
      ...domesticQuotationData,
      ...hotelBookingQuotationData,
      ...insuranceQuotationData,
      ...visaQuotationData,
      ...flightQuotationData,
    ];

    const count = combinedData.length + 1;

    let quotationNumber;
    if (combinedData.length < 10) {
      quotationNumber = `OTRIPSQUT10${count}`;
    } else if (combinedData.length < 99) {
      quotationNumber = `OTRIPSQUT1${count}`;
    } else if (combinedData.length < 999) {
      quotationNumber = `OTRIPSQUT${count}`;
    } else {
      quotationNumber = `OTRIPSQUT${count}`;
    }

    const {
      destination,
      travel_date,
      duration,
      net_cost,
      markup,
      gross_cost,
      discount,
      gst,
      actual_collection,
      deficit,
      cancellation_charges,
      refund_amount,
      ideal_collection,
      gstamount,
    } = formData;

    const {
      itinerary,
      overview,
      flight,
      hotel,
      inclusions,
      exclusions,
      priceguideline,
      termsconditions,
    } = editorContents;

    const {
      start_date,
      end_date,
      proposal_title,
      budget,
      follow_up_date,
      no_of_adult,
      no_of_children,
      package_type,
    } = parentData;

    const photogallery = req.files.map((file) => ({
      path: file.path,
    }));

    try {
      const data = new domesticquotModel({
        client_id: clientId,
        cust_name: name,
        quotation_number: quotationNumber,
        start_date,
        end_date,
        proposal_title,
        budget,
        follow_up_date,
        no_of_adult,
        no_of_children,
        package_type,
        destination,
        markup,
        travel_date,
        duration,
        net_cost,
        gross_cost,
        discount,
        gst,
        ideal_collection,
        actual_collection,
        deficit,
        cancellation_charges,
        refund_amount,
        gstamount,
        editorContents: {
          itinerary,
          overview,
          flight,
          hotel,
          inclusions,
          exclusions,
          photogallery,
          priceguideline,
          termsconditions,
        },
        date_time: new Date(),
      });
      console.log(formData);

      if (!data) {
        res.status(401).json({ message: "Data not found" });
      } else {
        const saveData = data.save();
        if (!saveData) {
          return res.status(500).json({ message: "Error saving data" });
        }
        return res.status(200).json({
          message: "Domestic package quotation created successfully!",
        });
      }
    } catch (err) {
      console.log(err);
    }
  });
};

// POST HOTEL DATA
export const postHotelQuotation = async (req, res) => {
  upload_gallery_image(req, res, async (err) => {
    if (err) return console.log(err);
    const formData = await JSON.parse(req.body.formData);
    const editorContents = await JSON.parse(req.body.editorContents);
    const parentData = await JSON.parse(req.body.parentData);
    const clientId = await JSON.parse(req.body.clientId);
    const name = await JSON.parse(req.body.name);

    const internationalQuatationData = await internationalquotModel.find();
    const domesticQuotationData = await domesticquotModel.find();
    const hotelBookingQuotationData = await hotelbookingquotModel.find();
    const insuranceQuotationData = await insurancequotModel.find();
    const visaQuotationData = await visaquotationModel.find();
    const flightQuotationData = await flightquotModel.find();

    const combinedData = [
      ...internationalQuatationData,
      ...domesticQuotationData,
      ...hotelBookingQuotationData,
      ...insuranceQuotationData,
      ...visaQuotationData,
      ...flightQuotationData,
    ];

    const count = combinedData.length + 1;

    let quotationNumber;
    if (combinedData.length < 10) {
      quotationNumber = `OTRIPSQUT10${count}`;
    } else if (combinedData.length < 99) {
      quotationNumber = `OTRIPSQUT1${count}`;
    } else if (combinedData.length < 999) {
      quotationNumber = `OTRIPSQUT${count}`;
    } else {
      quotationNumber = `OTRIPSQUT${count}`;
    }

    const {
      hotel_name,
      check_in_date,
      check_out_date,
      no_of_rooms,
      booking_source,
      net_cost,
      mark_up,
      gst_on_markup,
      ideal_collection,
      actual_collection,
      deficit,
      refund_amount,
      cancelcharges,
    } = formData;

    const {
      itinerary,
      overview,
      flight,
      hotel,
      inclusions,
      exclusions,
      priceguideline,
      termsconditions,
    } = editorContents;

    const {
      start_date,
      end_date,
      proposal_title,
      budget,
      follow_up_date,
      no_of_adult,
      no_of_children,
      package_type,
    } = parentData;

    const photogallery = req.files.map((file) => ({
      path: file.path,
    }));

    try {
      const data = new hotelbookingquotModel({
        client_id: clientId,
        cust_name: name,
        quotation_number: quotationNumber,
        start_date,
        end_date,
        proposal_title,
        budget,
        follow_up_date,
        no_of_adult,
        no_of_children,
        package_type,
        hotel_name,
        check_in_date,
        check_out_date,
        no_of_rooms,
        booking_source,
        net_cost,
        mark_up,
        gst_on_markup,
        ideal_collection,
        actual_collection,
        deficit,
        cancellation_charges: cancelcharges,
        refund_amount,
        editorContents: {
          itinerary,
          overview,
          flight,
          hotel,
          inclusions,
          exclusions,
          photogallery,
          priceguideline,
          termsconditions,
        },
        date_time: new Date(),
      });

      if (!data) {
        res.status(401).json({ message: "Data not found" });
      } else {
        const saveData = data.save();
        if (!saveData) {
          return res.status(500).json({ message: "Error saving data" });
        }
        return res.status(200).json({
          message: "Hotel booking package quotation created successfully!",
        });
      }
    } catch (err) {
      console.log(err);
    }
  });
};

// POST VISA DATA
export const postVisaQuotation = async (req, res) => {
  const internationalQuatationData = await internationalquotModel.find();
  const domesticQuotationData = await domesticquotModel.find();
  const hotelBookingQuotationData = await hotelbookingquotModel.find();
  const insuranceQuotationData = await insurancequotModel.find();
  const visaQuotationData = await visaquotationModel.find();
  const flightQuotationData = await flightquotModel.find();

  const combinedData = [
    ...internationalQuatationData,
    ...domesticQuotationData,
    ...hotelBookingQuotationData,
    ...insuranceQuotationData,
    ...visaQuotationData,
    ...flightQuotationData,
  ];

  const count = combinedData.length + 1;

  let quotationNumber;
  if (combinedData.length < 10) {
    quotationNumber = `OTRIPSQUT10${count}`;
  } else if (combinedData.length < 99) {
    quotationNumber = `OTRIPSQUT1${count}`;
  } else if (combinedData.length < 999) {
    quotationNumber = `OTRIPSQUT${count}`;
  } else {
    quotationNumber = `OTRIPSQUT${count}`;
  }

  const {
    visa_type,
    no_of_person,
    net_cost,
    mark_up,
    gst,
    vendorname,
    ideal_collection,
    actual_collection,
    deficit,
  } = req.body.formData;

  const {
    start_date,
    end_date,
    proposal_title,
    budget,
    follow_up_date,
    no_of_adult,
    no_of_children,
    package_type,
  } = req.body.parentData;

  const { clientId } = req.body;
  const { name } = req.body;

  try {
    const data = new visaquotationModel({
      client_id: clientId,
      cust_name: name,
      quotation_number: quotationNumber,
      start_date,
      end_date,
      proposal_title,
      budget,
      follow_up_date,
      no_of_adult,
      no_of_children,
      package_type,
      visa_type,
      no_of_person,
      vendorname,
      net_cost,
      mark_up,
      gst,
      ideal_collection,
      actual_collection,
      deficit,
      date_time: new Date(),
    });

    if (!data) {
      res.status(401).json({ message: "Data not found" });
    } else {
      const saveData = data.save();
      if (!saveData) {
        return res.status(500).json({ message: "Error saving data" });
      }
      return res
        .status(200)
        .json({ message: "Visa package quotation created successfully!" });
    }
  } catch (err) {
    console.log(err);
  }
};

// POST INSURANCE DATA
export const postInsuranceData = async (req, res) => {
  const internationalQuatationData = await internationalquotModel.find();
  const domesticQuotationData = await domesticquotModel.find();
  const hotelBookingQuotationData = await hotelbookingquotModel.find();
  const insuranceQuotationData = await insurancequotModel.find();
  const visaQuotationData = await visaquotationModel.find();
  const flightQuotationData = await flightquotModel.find();

  const combinedData = [
    ...internationalQuatationData,
    ...domesticQuotationData,
    ...hotelBookingQuotationData,
    ...insuranceQuotationData,
    ...visaQuotationData,
    ...flightQuotationData,
  ];

  const count = combinedData.length + 1;

  let quotationNumber;
  if (combinedData.length < 10) {
    quotationNumber = `OTRIPSQUT10${count}`;
  } else if (combinedData.length < 99) {
    quotationNumber = `OTRIPSQUT1${count}`;
  } else if (combinedData.length < 999) {
    quotationNumber = `OTRIPSQUT${count}`;
  } else {
    quotationNumber = `OTRIPSQUT${count}`;
  }

  const {
    type_of_insurance,
    numofperson,
    netcost,
    markup,
    gstcost,
    vendorname,
    idealcollection,
    actualcollection,
    deficit,
    gstmarkup,
  } = req.body.formData;

  const {
    start_date,
    end_date,
    proposal_title,
    budget,
    follow_up_date,
    no_of_adult,
    no_of_children,
    package_type,
  } = req.body.parentData;

  const { clientId } = req.body;
  const { name } = req.body;

  try {
    const data = new insurancequotModel({
      client_id: clientId,
      cust_name: name,
      quotation_number: quotationNumber,
      start_date,
      end_date,
      proposal_title,
      budget,
      follow_up_date,
      no_of_adult,
      no_of_children,
      vendorname,
      package_type,
      insurance_type: type_of_insurance,
      no_of_person: numofperson,
      net_cost: netcost,
      mark_up: markup,
      gst_on_markup: gstmarkup,
      ideal_collection: idealcollection,
      actual_collection: actualcollection,
      deficit,
      date_time: new Date(),
    });

    if (!data) {
      res.status(401).json({ message: "Data not found" });
    } else {
      const saveData = data.save();
      if (!saveData) {
        return res.status(500).json({ message: "Error saving data" });
      }
      return res
        .status(200)
        .json({ message: "Insurance package quotation created successfully!" });
    }
  } catch (err) {
    console.log(err);
  }
};

// POST FLIGHT DATA
export const postFlightData = async (req, res) => {
  try {
    const internationalQuatationData = await internationalquotModel.find();
    const domesticQuotationData = await domesticquotModel.find();
    const hotelBookingQuotationData = await hotelbookingquotModel.find();
    const insuranceQuotationData = await insurancequotModel.find();
    const visaQuotationData = await visaquotationModel.find();
    const flightQuotationData = await flightquotModel.find();

    const combinedData = [
      ...internationalQuatationData,
      ...domesticQuotationData,
      ...hotelBookingQuotationData,
      ...insuranceQuotationData,
      ...visaQuotationData,
      ...flightQuotationData,
    ];

    const count = combinedData.length + 1;

    let quotationNumber;
    if (combinedData.length < 10) {
      quotationNumber = `OTRIPSQUT10${count}`;
    } else if (combinedData.length < 99) {
      quotationNumber = `OTRIPSQUT1${count}`;
    } else if (combinedData.length < 999) {
      quotationNumber = `OTRIPSQUT${count}`;
    } else {
      quotationNumber = `OTRIPSQUT${count}`;
    }

    const { parentData, formData, clientId, name } = req.body;
    let { data } = req.body;
    const {
      triptype,
      from,
      to,
      travel_date,
      airlines,
      pnr,
      bookingsource,
      netcost,
      markup,
      gstcost,
      departuredate,
      returndate,
      idealcollection,
      actualcollection,
      cancellationCharges,
      refundAmount,
      gstmarkup,
      deficit,
    } = formData;

    const {
      start_date,
      end_date,
      proposal_title,
      budget,
      follow_up_date,
      no_of_adult,
      no_of_children,
      package_type,
    } = parentData;

    let Savedata;
    if (triptype === "One Way" || triptype === "Round Trip") {
      Savedata = new flightquotModel({
        client_id: clientId,
        cust_name: name,
        quotation_number: quotationNumber,
        start_date,
        end_date,
        proposal_title,
        budget,
        follow_up_date,
        no_of_adult,
        no_of_children,
        package_type,
        trip_type: triptype,
        from,
        to,
        travel_date,
        airline: airlines,
        pnr,
        booking_source: bookingsource,
        net_cost: netcost,
        mark_up: markup,
        gstcost,
        departure_date: departuredate,
        return_date: returndate,
        gst_on_markup: gstmarkup,
        ideal_collection: idealcollection,
        actual_collection: actualcollection,
        deficit,
        cancellation_charges: cancellationCharges,
        refund_amount: refundAmount,
        date_time: new Date(),
      });
    } else if (triptype === "MultiCity") {
      Savedata = new flightquotModel({
        client_id: clientId,
        cust_name: name,
        quotation_number: quotationNumber,
        trip_type: triptype,
        airline: airlines,
        booking_source: bookingsource,
        net_cost: netcost,
        mark_up: markup,
        gstcost,
        ideal_collection: idealcollection,
        actual_collection: actualcollection,
        cancellation_charges: cancellationCharges,
        refund_amount: refundAmount,
        gst_on_markup: gstmarkup,
        deficit,
        start_date,
        end_date,
        proposal_title,
        budget,
        follow_up_date,
        no_of_adult,
        no_of_children,
        package_type,
        multi_city_route: data.map((details) => ({
          diparture_city: details.from,
          destination_city: details.to,
          travel_date: details.traveldate,
          pnr: details.pnr,
        })),
        date_time: new Date(),
      });
    }

    if (Savedata) {
      await Savedata.save();
    }

    res.status(200).json({ message: "Flight Quotation created successfully!" });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Internal Server Error", error });
  }
};

// POST CUSTOMER
export const customer = async (req, res) => {
  const { name, mobileNumber, email, pan, country, city, gst } = req.body;

  try {
    const customer = await new customerModel({
      cust_name: name,
      mobile_no: mobileNumber,
      cust_email: email,
      pan_no: pan,
      country,
      city,
      cust_gst_no: gst,
    });

    await customer.save();
    const customerId = customer._id;

    console.log("Customer registered successfully");
    return res
      .status(200)
      .json({ message: "Customer registered successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// FETCH DET CUST DATA
export const getCustData = async (req, res) => {
  try {
    const data = await customerModel.find();
    if (!data) {
      res.status(401).json({ message: "Data not found" });
    }
    res.status(200).json({ data });
  } catch (err) {
    console.log(err);
  }
};

// POST SAVE DATA
export const saveCustData = async (req, res) => {
  const formData = req.body;
  const {
    cust_id,
    cust_name,
    mobile_no,
    cust_email,
    country,
    city,
    cust_gst_no,
    state,
    pan_no,
    date_time,
  } = formData;

  const data = new customerModel({
    cust_id,
    cust_name,
    mobile_no,
    cust_email,
    country,
    city,
    cust_gst_no,
    state,
    pan_no,
    date_time,
  });

  try {
    if (!data) {
      res.status(401).json({ message: "Data Not saved" });
    }
    const saveData = data.save();
    res.status(200).json({ saveData });
  } catch (err) {
    console.log(err);
  }
};

// post invoice data
export const saveInvoiceData = async (req, res) => {
  const internationalInvoiceData = await internationalinvoiceModel.find();
  const domesticInvoiceData = await domesticinvoiceModel.find();
  const hotelBookingInvoiceData = await hotelbookinginvoiceModel.find();
  const insuranceInvoiceData = await insuranceInvoiceModel.find();
  const visaInvoiceData = await visainvoiceModel.find();
  const flightInvoiceData = await flightInvoiceModel.find();

  const combinedInvData = [
    ...internationalInvoiceData,
    ...domesticInvoiceData,
    ...hotelBookingInvoiceData,
    ...insuranceInvoiceData,
    ...visaInvoiceData,
    ...flightInvoiceData,
  ];

  const count = combinedInvData.length + 1;

  let invoiceNumber;
  if (combinedInvData.length < 10) {
    invoiceNumber = `OTRIPSINV10${count}`;
  } else if (combinedInvData.length < 99) {
    invoiceNumber = `OTRIPSINV1${count}`;
  } else if (combinedInvData.length < 999) {
    invoiceNumber = `OTRIPSINV${count}`;
  } else {
    invoiceNumber = `OTRIPSINV${count}`;
  }

  const { id, quotationType } = req.body;
  let clientId, client_id;

  if (quotationType === "HotelBook") {
    const foundQuotationData = await hotelbookingquotModel.findById({
      _id: id,
    });

    if (!foundQuotationData)
      return res.status(203).json({ message: "Can't Found Quotation" });

    // Client id decleared
    clientId = foundQuotationData?.client_id;
    client_id = clientId.toString();

    const checkInvoiceIsGenerated = await hotelbookinginvoiceModel.find({
      quotation_id: id,
    });
    if (checkInvoiceIsGenerated.length > 0)
      return res.status(203).json({
        message: "An invoice has already been created for this quotation.",
      });

    // Fetched Quotation Data
    const {
      cust_name,
      start_date,
      end_date,
      proposal_title,
      budget,
      follow_up_date,
      no_of_adult,
      no_of_children,
      package_type,
      hotel_name,
      check_in_date,
      check_out_date,
      no_of_rooms,
      booking_source,
      net_cost,
      mark_up,
      gst_on_markup,
      ideal_collection,
      actual_collection,
      deficit,
      cancellation_charges,
      refund_amount,
    } = foundQuotationData;

    // Save invoice data
    const data = await new hotelbookinginvoiceModel({
      client_id,
      quotation_id: id,
      quotation_type: package_type,
      invoice_number: invoiceNumber,
      cust_name,
      start_date,
      end_date,
      proposal_title,
      budget,
      follow_up_date,
      no_of_adult,
      no_of_children,
      package_type,
      hotel_name,
      check_in_date,
      check_out_date,
      no_of_rooms,
      booking_source,
      net_cost,
      mark_up,
      gst_on_markup,
      ideal_collection,
      actual_collection,
      deficit,
      cancellation_charges,
      refund_amount,
      date_time: new Date(),
    });
    data.save();
  } else if (quotationType === "International") {
    const foundQuotationData = await internationalquotModel.findById({
      _id: id,
    });
    if (!foundQuotationData)
      return res.status(203).json({ message: "Can't Found Quotation" });

    // Client id decleared
    clientId = foundQuotationData?.client_id;
    client_id = clientId.toString();

    const checkInvoiceIsGenerated = await internationalinvoiceModel.find({
      quotation_id: id,
    });
    if (checkInvoiceIsGenerated.length > 0)
      return res.status(203).json({
        message: "An invoice has already been created for this quotation.",
      });

    // Fetched quotation data
    const {
      cust_name,
      start_date,
      end_date,
      proposal_title,
      budget,
      follow_up_date,
      no_of_adult,
      no_of_children,
      package_type,
      destination,
      traveldate,
      duration,
      currency,
      roe,
      amountininr,
      amount,
      gst,
      gstamount,
      totalprice,
      netvisacost,
      vendorname,
      netinsurancecost,
      totalpackagecost,
      markup,
      grosscost,
      gstcost,
      tlscost,
      idealcollection,
      actual_collection,
      deficit,
      itinerary,
    } = foundQuotationData;

    // Saved invoice data
    const data = await new internationalinvoiceModel({
      client_id,
      quotation_id: id,
      quotation_type: package_type,
      invoice_number: invoiceNumber,
      cust_name,
      start_date,
      end_date,
      proposal_title,
      budget,
      follow_up_date,
      no_of_adult,
      no_of_children,
      package_type,
      destination,
      traveldate,
      duration,
      currency,
      roe,
      amountininr,
      amount,
      gst,
      gstamount,
      totalprice,
      netvisacost,
      vendorname,
      netinsurancecost,
      totalpackagecost,
      markup,
      grosscost,
      gstcost,
      tlscost,
      ideal_collection: idealcollection,
      actual_collection,
      deficit,
      itinerary,
      date_time: new Date(),
    });
    data.save();
  } else if (quotationType === "Domestic") {
    const foundQuotationData = await domesticquotModel.findById({ _id: id });
    if (!foundQuotationData)
      return res.status(203).json({ message: "Can't Found Quotation" });

    // Client id decleared
    clientId = foundQuotationData?.client_id;
    client_id = clientId.toString();

    const checkInvoiceIsGenerated = await domesticinvoiceModel.find({
      quotation_id: id,
    });
    if (checkInvoiceIsGenerated.length > 0)
      return res.status(203).json({
        message: "An invoice has already been created for this quotation.",
      });

    // fetched Quotation Data
    const {
      cust_name,
      start_date,
      end_date,
      proposal_title,
      budget,
      follow_up_date,
      no_of_adult,
      no_of_children,
      package_type,
      destination,
      travel_date,
      duration,
      net_cost,
      gross_cost,
      discount,
      gst,
      gstamount,
      ideal_collection,
      actual_collection,
      deficit,
      cancellation_charges,
      refund_amount,
      markup,
    } = foundQuotationData;

    // Save invoice data
    const data = await new domesticinvoiceModel({
      client_id,
      quotation_id: id,
      quotation_type: package_type,
      invoice_number: invoiceNumber,
      cust_name,
      start_date,
      end_date,
      proposal_title,
      budget,
      follow_up_date,
      no_of_adult,
      no_of_children,
      package_type,
      destination,
      travel_date,
      duration,
      net_cost,
      gross_cost,
      discount,
      gst,
      gstamount,
      ideal_collection,
      actual_collection,
      deficit,
      cancellation_charges,
      refund_amount,
      markup,
      date_time: new Date(),
    });
    data.save();
  } else if (quotationType === "Insurance") {
    const foundQuotationData = await insurancequotModel.findById({ _id: id });
    if (!foundQuotationData)
      return res.status(203).json({ message: "Can't Found Quotation" });

    // Client id decleared
    clientId = foundQuotationData?.client_id;
    client_id = clientId.toString();

    const checkInvoiceIsGenerated = await insuranceInvoiceModel.find({
      quotation_id: id,
    });
    if (checkInvoiceIsGenerated.length > 0)
      return res.status(203).json({
        message: "An invoice has already been created for this quotation.",
      });

    // Fetched quotation data
    const {
      cust_name,
      start_date,
      end_date,
      proposal_title,
      budget,
      follow_up_date,
      no_of_adult,
      no_of_children,
      package_type,
      insurance_type,
      no_of_person,
      net_cost,
      mark_up,
      gst_on_markup,
      ideal_collection,
      actual_collection,
      deficit,
    } = foundQuotationData;

    // Save invoice data
    const data = await new insuranceInvoiceModel({
      client_id,
      quotation_id: id,
      quotation_type: package_type,
      invoice_number: invoiceNumber,
      cust_name,
      start_date,
      end_date,
      proposal_title,
      budget,
      follow_up_date,
      no_of_adult,
      no_of_children,
      package_type,
      insurance_type,
      no_of_person,
      net_cost,
      mark_up,
      gst_on_markup,
      ideal_collection,
      actual_collection,
      deficit,
      date_time: new Date(),
    });
    data.save();
  } else if (quotationType === "Visa") {
    const foundQuotationData = await visaquotationModel.findById({ _id: id });
    if (!foundQuotationData)
      return res.status(203).json({ message: "Can't Found Quotation" });

    // Client id decleared
    clientId = foundQuotationData?.client_id;
    client_id = clientId.toString();

    const checkInvoiceIsGenerated = await visainvoiceModel.find({
      quotation_id: id,
    });
    if (checkInvoiceIsGenerated.length > 0)
      return res.status(203).json({
        message: "An invoice has already been created for this quotation.",
      });

    // Fetched quotation data
    const {
      cust_name,
      start_date,
      end_date,
      proposal_title,
      budget,
      follow_up_date,
      no_of_adult,
      no_of_children,
      package_type,
      visa_type,
      no_of_person,
      net_cost,
      mark_up,
      gst,
      ideal_collection,
      actual_collection,
      deficit,
    } = foundQuotationData;

    const data = await new visainvoiceModel({
      client_id,
      quotation_id: id,
      quotation_type: package_type,
      invoice_number: invoiceNumber,
      cust_name,
      start_date,
      end_date,
      proposal_title,
      budget,
      follow_up_date,
      no_of_adult,
      no_of_children,
      package_type,
      visa_type,
      no_of_person,
      net_cost,
      mark_up,
      gst,
      ideal_collection,
      actual_collection,
      deficit,
      date_time: new Date(),
    });
    data.save();
  } else if (quotationType === "Flight") {
    const foundQuotationData = await flightquotModel.findById({ _id: id });
    if (!foundQuotationData)
      return res.status(203).json({ message: "Can't Found Quotation" });

    // Client id decleared
    clientId = foundQuotationData?.client_id;
    client_id = clientId.toString();

    const checkInvoiceIsGenerated = await flightInvoiceModel.find({
      quotation_id: id,
    });
    let { data } = req.body;

    if (checkInvoiceIsGenerated.length > 0)
      return res.status(203).json({
        message: "An invoice has already been created for this quotation.",
      });

    if (
      foundQuotationData.trip_type === "One Way" ||
      foundQuotationData.trip_type === "Round Trip"
    ) {
      const {
        cust_name,
        start_date,
        end_date,
        proposal_title,
        budget,
        follow_up_date,
        no_of_adult,
        no_of_children,
        package_type,
        trip_type,
        from,
        to,
        travel_date,
        departure_date,
        return_date,
        airline,
        pnr,
        booking_source,
        net_cost,
        mark_up,
        gst_on_markup,
        ideal_collection,
        actual_collection,
        deficit,
        cancellation_charges,
        refund_amount,
      } = foundQuotationData;

      const saveData = await new flightInvoiceModel({
        client_id,
        quotation_id: id,
        quotation_type: quotationType,
        invoice_number: invoiceNumber,
        cust_name,
        start_date,
        end_date,
        proposal_title,
        budget,
        follow_up_date,
        no_of_adult,
        no_of_children,
        package_type,
        trip_type,
        from,
        to,
        travel_date,
        departure_date,
        travel_date_return: return_date,
        airline,
        pnr,
        booking_source,
        net_cost,
        mark_up,
        gst_on_markup,
        ideal_collection,
        actual_collection,
        deficit,
        cancellation_charges,
        refund_amount,
        date_time: new Date(),
      });
      saveData.save();
    } else if (foundQuotationData.trip_type === "MultiCity") {
      const {
        cust_name,
        trip_type,
        airline,
        booking_source,
        net_cost,
        mark_up,
        ideal_collection,
        actual_collection,
        cancellation_charges,
        refund_amount,
        gst_on_markup,
        deficit,
        start_date,
        end_date,
        proposal_title,
        budget,
        follow_up_date,
        no_of_adult,
        no_of_children,
        package_type,
        multi_city_route,
      } = foundQuotationData;
      const saveData = await new flightInvoiceModel({
        client_id,
        quotation_id: id,
        quotation_type: quotationType,
        invoice_number: invoiceNumber,
        cust_name,
        start_date,
        end_date,
        proposal_title,
        budget,
        follow_up_date,
        no_of_adult,
        no_of_children,
        package_type,
        trip_type,
        airline,
        booking_source,
        net_cost,
        mark_up,
        gst_on_markup,
        ideal_collection,
        actual_collection,
        deficit,
        cancellation_charges,
        refund_amount,
        multi_city_route: multi_city_route.map((details) => ({
          diparture_city: details.diparture_city,
          destination_city: details.destination_city,
          travel_date: details.travel_date,
          pnr: details.pnr,
        })),
        date_time: new Date(),
      });
      saveData.save();
    }
  }

  // Update client type
  await clientModel.findByIdAndUpdate(
    { _id: client_id },
    {
      client_type: "Customer",
    }
  );
  res
    .status(200)
    .json({ message: "An invoice has been created successfully!" });
};

// POST SAVE LEAD
export const saveClientForm = async (req, res) => {
  lead_document(req, res, async (err) => {
    if (err) return console.log(err);
    const formData = await JSON.parse(req.body.formData);
    const {
      name,
      mobileNumber,
      email,
      country,
      city,
      firm_name,
      cust_gst,
      state,
      package_type,
      note,
      dateOfLead,
      client_type,
    } = formData;

    const filePath = req.files;
    const lead_documents = filePath.map((file) => ({ path: file.path }));

    try {
      const data = new clientModel({
        name,
        mobile_no: mobileNumber,
        email,
        country,
        city,
        firm_name,
        cust_gst,
        state,
        package_type,
        note,
        dateOfLead: new Date(),
        client_type: "Lead",
        lead_documents,
      });
      await data.save();

      return res.status(200).json({ message: "Lead created successfully!" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Internal server error" });
    }
  });
};

//Update Lead Form
export const updateLeadData = async (req, res) => {
  lead_document(req, res, async (err) => {
    if (err) return console.log(err);
    const formData = await JSON.parse(req.body.formData);
    const {
      id,
      name,
      country,
      city,
      firm_name,
      cust_gst,
      state,
      mobileNumber,
      email,
      note,
      dateOfLead,
    } = formData;

    const lead = await clientModel.findById({ _id: id });

    const filePath = req.files;
    const newLeadDocuments = lead.lead_documents.concat(
      filePath.map((file) => ({ path: file.path }))
    );

    try {
      await clientModel.findByIdAndUpdate(
        { _id: id },
        {
          $set: {
            name,
            country,
            city,
            firm_name,
            cust_gst,
            state,
            mobile_no: mobileNumber,
            email,
            note,
            dateOfLead,
            lead_documents: newLeadDocuments,
          },
        }
      );
      res.status(200).json({ message: "Lead updated successfully!" });
    } catch (err) {
      console.log(err);
    }
  });
};

// Update Invoice data
export const updateInternationalInvoice = async (req, res) => {
  const { id } = req.params;
  const {
    // updatedData
    quotation_type,
    cust_name,
    start_date,
    end_date,
    proposal_title,
    budget,
    follow_up_date,
    no_of_adult,
    no_of_children,
    package_type,
    destination,
    traveldate,
    duration,
    currency,
    roe,
    amountininr,
    amount,
    gst,
    gstamount,
    totalprice,
    netvisacost,
    vendorname,
    netinsurancecost,
    totalpackagecost,
    markup,
    grosscost,
    gstcost,
    tlscost,
    ideal_collection,
    actual_collection,
    deficit,
    itinerary,
  } = req.body;

  try {
    await internationalinvoiceModel.findByIdAndUpdate(
      { _id: id },
      {
        $set: {
          quotation_type,
          cust_name,
          start_date,
          end_date,
          proposal_title,
          budget,
          follow_up_date,
          no_of_adult,
          no_of_children,
          package_type,
          destination,
          traveldate,
          duration,
          currency,
          roe,
          amountininr,
          amount,
          gst,
          gstamount,
          totalprice,
          netvisacost,
          vendorname,
          netinsurancecost,
          totalpackagecost,
          markup,
          grosscost,
          gstcost,
          tlscost,
          ideal_collection,
          actual_collection,
          deficit,
          itinerary,
        },
      }
    );
    res.status(200).json({ message: "Invoice updated successfully!" });
  } catch (err) {
    console.log(err);
  }
};

// Update Domestic Invoice data
export const updateDomesticInvoice = async (req, res) => {
  const { id } = req.params;
  const {
    // updatedData
    quotation_type,
    cust_name,
    start_date,
    end_date,
    proposal_title,
    budget,
    follow_up_date,
    no_of_adult,
    no_of_children,
    package_type,
    destination,
    travel_date,
    duration,
    net_cost,
    markup,
    gross_cost,
    discount,
    gst,
    gstamount,
    ideal_collection,
    actual_collection,
    deficit,
    cancellation_charges,
    refund_amount,
    date_time,
  } = req.body;

  try {
    await domesticinvoiceModel.findByIdAndUpdate(
      { _id: id },
      {
        $set: {
          quotation_type,
          cust_name,
          start_date,
          end_date,
          proposal_title,
          budget,
          follow_up_date,
          no_of_adult,
          no_of_children,
          package_type,
          destination,
          travel_date,
          duration,
          net_cost,
          markup,
          gross_cost,
          discount,
          gst,
          gstamount,
          ideal_collection,
          actual_collection,
          deficit,
          cancellation_charges,
          refund_amount,
          date_time,
        },
      }
    );
    res.status(200).json({ message: "Invoice Updated Successfully!" });
  } catch (err) {
    console.log(err);
  }
};

// Update HotelBooking Invoice data
export const updateHotelbookInvoice = async (req, res) => {
  const { id } = req.params;
  const {
    // updatedData
    quotation_type,
    cust_name,
    start_date,
    end_date,
    proposal_title,
    budget,
    follow_up_date,
    no_of_adult,
    no_of_children,
    package_type,
    hotel_name,
    check_in_date,
    check_out_date,
    no_of_rooms,
    booking_source,
    net_cost,
    mark_up,
    gst_on_markup,
    ideal_collection,
    actual_collection,
    deficit,
    cancellation_charges,
    refund_amount,
    date_time,
  } = req.body;

  try {
    await hotelbookinginvoiceModel.findByIdAndUpdate(
      { _id: id },
      {
        $set: {
          quotation_type,
          cust_name,
          start_date,
          end_date,
          proposal_title,
          budget,
          follow_up_date,
          no_of_adult,
          no_of_children,
          package_type,
          hotel_name,
          check_in_date,
          check_out_date,
          no_of_rooms,
          booking_source,
          net_cost,
          mark_up,
          gst_on_markup,
          ideal_collection,
          actual_collection,
          deficit,
          cancellation_charges,
          refund_amount,
          date_time,
        },
      }
    );
    res.status(200).json({ message: "Invoice Updated Successfully!" });
  } catch (err) {
    console.log(err);
  }
};

// Update Visa Invoice data
export const updateVisaInvoice = async (req, res) => {
  const { id } = req.params;
  const {
    // updatedData
    quotation_type,
    cust_name,
    start_date,
    end_date,
    proposal_title,
    budget,
    follow_up_date,
    no_of_adult,
    no_of_children,
    package_type,
    visa_type,
    no_of_person,
    net_cost,
    mark_up,
    gst,
    ideal_collection,
    actual_collection,
    deficit,
    date_time,
  } = req.body;

  try {
    await visainvoiceModel.findByIdAndUpdate(
      { _id: id },
      {
        $set: {
          quotation_type,
          cust_name,
          start_date,
          end_date,
          proposal_title,
          budget,
          follow_up_date,
          no_of_adult,
          no_of_children,
          package_type,
          visa_type,
          no_of_person,
          net_cost,
          mark_up,
          gst,
          ideal_collection,
          actual_collection,
          deficit,
          date_time,
        },
      }
    );
    res.status(200).json({ message: "Invoice Updated Successfully!" });
  } catch (err) {
    console.log(err);
  }
};

// Update Visa Invoice data
export const updateInsuranceInvoice = async (req, res) => {
  const { id } = req.params;
  // console.log(id);
  const {
    quotation_type,
    cust_name,
    start_date,
    end_date,
    proposal_title,
    budget,
    follow_up_date,
    no_of_adult,
    no_of_children,
    package_type,
    insurance_type,
    no_of_person,
    net_cost,
    mark_up,
    gst_on_markup,
    ideal_collection,
    actual_collection,
    deficit,
    date_time,
  } = req.body;

  try {
    await insuranceInvoiceModel.findByIdAndUpdate(
      { _id: id },
      {
        $set: {
          quotation_type,
          cust_name,
          start_date,
          end_date,
          proposal_title,
          budget,
          follow_up_date,
          no_of_adult,
          no_of_children,
          package_type,
          insurance_type,
          no_of_person,
          net_cost,
          mark_up,
          gst_on_markup,
          ideal_collection,
          actual_collection,
          deficit,
          date_time,
        },
      }
    );
    res.status(200).json({ message: "Invoice Updated Successfully!" });
  } catch (err) {
    console.log(err);
  }
};

// Update Flight Invoice data
export const updatFlightInvoice = async (req, res) => {
  const { id } = req.params;
  const { data } = req.body;
  const {
    trip_type,
    cust_name,
    from,
    to,
    departure_date,
    travel_date_return,
    airline,
    pnr,
    booking_source,
    net_cost,
    mark_up,
    gstcost,
    ideal_collection,
    actual_collection,
    cancellation_charges,
    deficit,
    refund_amount,
    gstmarkup,
    idealcollection,
    multi_city_route,
  } = req.body;
  try {
    if (trip_type === "One Way" || trip_type === "Round Trip") {
      await flightInvoiceModel.findByIdAndUpdate(
        { _id: id },
        {
          $set: {
            trip_type,
            cust_name,
            from,
            to,
            departure_date,
            travel_date_return,
            airline,
            pnr,
            booking_source,
            net_cost,
            mark_up,
            gstcost,
            ideal_collection,
            actual_collection,
            cancellation_charges,
            deficit,
            refund_amount,
            gstmarkup,
            idealcollection,
          },
        }
      );
      res.status(200).json({ message: "Invoice Updated Successfully!" });
    } else {
      await flightInvoiceModel.findByIdAndUpdate(
        { _id: id },
        {
          $set: {
            cust_name,
            trip_type,
            airline,
            booking_source,
            net_cost,
            mark_up,
            gst_on_markup: gstmarkup,
            ideal_collection,
            actual_collection,
            deficit,
            cancellation_charges,
            refund_amount,
            multi_city_route: multi_city_route.map((details) => ({
              diparture_city: details.diparture_city,
              destination_city: details.destination_city,
              travel_date: details.travel_date,
              pnr: details.pnr,
            })),
          },
        }
      );
      res.status(200).json({ message: "Invoice Updated Successfully!" });
    }
  } catch (err) {
    console.log(err);
  }
};

// FETCH LEAD DETAILS
export const getData = async (req, res) => {
  try {
    const data = await clientModel.find();
    if (!data) {
      res.status(401).json({ message: "Data not found" });
    }

    res.status(200).json({ data });
  } catch (err) {
    console.log(err);
  }
};

// Fetch quoatation data
export const getQuotationData = async (req, res) => {
  const quoatationData = await internationalquotModel.find();
  if (!quoatationData)
    return res.status(203).json({ message: "Data not found" });

  return res.status(200).json({ quoatationData });
};

// Fetch all types of quotation's data (Combined Data)
export const quotationCombinedData = async (req, res) => {
  try {
    const internationalQuatationData = await internationalquotModel.find();
    const domesticQuotationData = await domesticquotModel.find();
    const hotelBookingQuotationData = await hotelbookingquotModel.find();
    const insuranceQuotationData = await insurancequotModel.find();
    const visaQuotationData = await visaquotationModel.find();
    const flightQuotationData = await flightquotModel.find();

    const combinedData = [
      ...internationalQuatationData,
      ...domesticQuotationData,
      ...hotelBookingQuotationData,
      ...insuranceQuotationData,
      ...visaQuotationData,
      ...flightQuotationData,
    ].sort((a, b) => {
      return new Date(a.date_time) - new Date(b.date_time);
    });

    res.status(200).json({ combinedData });
  } catch (error) {
    console.log(error);
  }
};

// Fetch all types of invoice's data (Combined Data)
export const invoiceCombinedData = async (req, res) => {
  try {
    const internationalInvoiceData = await internationalinvoiceModel.find();
    const domesticInvoiceData = await domesticinvoiceModel.find();
    const hotelBookingInvoiceData = await hotelbookinginvoiceModel.find();
    const insuranceInvoiceData = await insuranceInvoiceModel.find();
    const visaInvoiceData = await visainvoiceModel.find();
    const flightInvoiceData = await flightInvoiceModel.find();

    const combinedData = [
      ...internationalInvoiceData,
      ...domesticInvoiceData,
      ...hotelBookingInvoiceData,
      ...insuranceInvoiceData,
      ...visaInvoiceData,
      ...flightInvoiceData,
    ].sort((a, b) => {
      return new Date(a.date_time) - new Date(b.date_time);
    });

    res.status(200).json({ combinedData });
  } catch (error) {
    console.log(error);
  }
};

// Update International Quotation Data
export const updateInternationalQuotation = async (req, res) => {
  upload_gallery_image(req, res, async (err) => {
    if (err) return console.log(err);
    const formData = await JSON.parse(req.body.formData);
    const editorContents = await JSON.parse(req.body.editorContents);
    const { id } = req.params;

    const filedata = await internationalquotModel
      .findById({ _id: id }, "editorContents")
      .exec();

    const {
      destination,
      traveldate,
      duration,
      currency,
      roe,
      amountininr,
      amount,
      gst,
      gstamount,
      totalprice,
      netvisacost,
      vendorname,
      netinsurancecost,
      totalpackagecost,
      markup,
      grosscost,
      gstcost,
      tlscost,
      idealcollection,
      actualcollection,
      deficit,
    } = formData;

    const {
      itinerary,
      overview,
      flight,
      hotel,
      inclusions,
      exclusions,
      priceguideline,
      termsconditions,
    } = editorContents;

    const photogallery1 = filedata?.editorContents?.photogallery?.map(
      (file) => ({
        path: file.path,
      })
    );

    const photogallery = req.files.map((file) => ({
      path: file.path,
    }));

    const combinedFile = photogallery1.concat(photogallery);

    try {
      await internationalquotModel.findByIdAndUpdate(
        { _id: id },
        {
          $set: {
            destination,
            traveldate,
            duration,
            currency,
            roe,
            amountininr,
            amount,
            gst,
            netvisacost,
            vendorname,
            netinsurancecost,
            totalpackagecost,
            markup,
            grosscost,
            gstcost,
            gstamount,
            totalprice,
            tlscost,
            idealcollection,
            actualcollection,
            deficit,
            editorContents: {
              itinerary,
              overview,
              flight,
              hotel,
              inclusions,
              exclusions,
              photogallery: combinedFile,
              priceguideline,
              termsconditions,
            },
          },
        }
      );
      res
        .status(200)
        .json({ message: "International quotation updated successfully!" });
    } catch (err) {
      console.log(err);
    }
  });
};

// Update Domestic Quotation Data
export const updateDomesticQuotaion = async (req, res) => {
  upload_gallery_image(req, res, async (err) => {
    if (err) return console.log(err);
    const formData = await JSON.parse(req.body.formData);
    const editorContents = await JSON.parse(req.body.editorContents);

    const { id } = req.params;
    const filedata = await domesticquotModel
      .findById({ _id: id }, "editorContents")
      .exec();

    const {
      markup,
      destination,
      travel_date,
      duration,
      net_cost,
      gross_cost,
      discount,
      gst,
      gstamount,
      actual_collection,
      deficit,
      cancellation_charges,
      refund_amount,
      ideal_collection,
    } = formData;

    const {
      itinerary,
      overview,
      flight,
      hotel,
      inclusions,
      exclusions,
      priceguideline,
      termsconditions,
    } = editorContents;

    const photogallery1 = filedata?.editorContents?.photogallery?.map(
      (file) => ({
        path: file.path,
      })
    );

    const photogallery = req.files.map((file) => ({
      path: file.path,
    }));

    const combinedFile = photogallery1.concat(photogallery);

    try {
      await domesticquotModel.findByIdAndUpdate(
        { _id: id },
        {
          $set: {
            markup,
            destination,
            travel_date,
            duration,
            net_cost,
            gross_cost,
            discount,
            gst,
            gstamount,
            ideal_collection,
            actual_collection,
            deficit,
            cancellation_charges,
            refund_amount,
            editorContents: {
              itinerary,
              overview,
              flight,
              hotel,
              inclusions,
              exclusions,
              photogallery: combinedFile,
              priceguideline,
              termsconditions,
            },
          },
        }
      );
      res
        .status(200)
        .json({ message: "Domestic quotation updated successfully!" });
    } catch (err) {
      console.log(err);
    }
  });
};

// Update Hotel Book Quotation Data
export const updateHotelbookQuotation = async (req, res) => {
  upload_gallery_image(req, res, async (err) => {
    if (err) return console.log(err);
    const formData = await JSON.parse(req.body.formData);
    const editorContents = await JSON.parse(req.body.editorContents);
    const { id } = req.params;

    const filedata = await hotelbookingquotModel
      .findById({ _id: id }, "editorContents")
      .exec();

    const {
      hotel_name,
      check_in_date,
      check_out_date,
      no_of_rooms,
      booking_source,
      net_cost,
      mark_up,
      gst_on_markup,
      ideal_collection,
      actual_collection,
      deficit,
      refund_amount,
      cancelcharges,
    } = formData;

    const {
      itinerary,
      overview,
      flight,
      hotel,
      inclusions,
      exclusions,
      priceguideline,
      termsconditions,
    } = editorContents;

    const photogallery1 = filedata?.editorContents?.photogallery?.map(
      (file) => ({
        path: file.path,
      })
    );

    const photogallery = req.files.map((file) => ({
      path: file.path,
    }));

    const combinedFile = photogallery1.concat(photogallery);

    try {
      await hotelbookingquotModel.findByIdAndUpdate(
        { _id: id },
        {
          $set: {
            hotel_name,
            check_in_date,
            check_out_date,
            no_of_rooms,
            booking_source,
            net_cost,
            mark_up,
            gst_on_markup,
            ideal_collection,
            actual_collection,
            deficit,
            refund_amount,
            cancelcharges,
            editorContents: {
              itinerary,
              overview,
              flight,
              hotel,
              inclusions,
              exclusions,
              photogallery: combinedFile,
              priceguideline,
              termsconditions,
            },
          },
        }
      );
      res
        .status(200)
        .json({ message: "Hotel booking Quotation Updated Successfully!" });
    } catch (err) {
      console.log(err);
    }
  });
};

// Update Insurance Quotation Data
export const updateInsuranceQuotation = async (req, res) => {
  const { id } = req.params;
  // console.log(req.body);
  const {
    cust_name,
    insurance_type,
    no_of_person,
    net_cost,
    mark_up,
    gst_on_markup,
    ideal_collection,
    actual_collection,
    deficit,
    date_time,
    gstmarkup,
    idealcollection,
    gstcost,
  } = req.body;

  try {
    await insurancequotModel.findByIdAndUpdate(
      { _id: id },
      {
        $set: {
          cust_name,
          insurance_type,
          no_of_person,
          net_cost,
          mark_up,
          gst_on_markup,
          ideal_collection,
          actual_collection,
          deficit,
          date_time,
          gstmarkup,
          idealcollection,
          gstcost,
        },
      }
    );
    res
      .status(200)
      .json({ message: "Insurance quotation updated successfully!" });
  } catch (err) {
    console.log(err);
  }
};

// Update Visa Quotation Data
export const updateVisaQuotation = async (req, res) => {
  const { id } = req.params;
  const {
    //updateData

    visa_type,
    no_of_person,
    net_cost,
    mark_up,
    gst,
    ideal_collection,
    actual_collection,
    deficit,
  } = req.body;

  try {
    await visaquotationModel.findByIdAndUpdate(
      { _id: id },
      {
        $set: {
          visa_type,
          no_of_person,
          net_cost,
          mark_up,
          gst,
          ideal_collection,
          actual_collection,
          deficit,
        },
      }
    );
    res.status(200).json({ message: "Visa quotation updated successfully!" });
  } catch (err) {
    console.log(err);
  }
};

// Update Flight Quotation data
export const updatFlightQuotation = async (req, res) => {
  const { id } = req.params;
  // const { data } = req.body;
  const {
    trip_type,
    cust_name,
    from,
    to,
    departuredate,
    travel_date_return,
    airline,
    pnr,
    booking_source,
    net_cost,
    mark_up,
    gstcost,
    ideal_collection,
    actual_collection,
    cancellation_charges,
    deficit,
    refund_amount,
    gstmarkup,
    idealcollection,
    multi_city_route,
  } = req.body;

  try {
    if (trip_type === "One Way" || trip_type === "Round Trip") {
      await flightquotModel.findByIdAndUpdate(
        { _id: id },
        {
          $set: {
            trip_type,
            cust_name,
            from,
            to,
            departure_date: departuredate,
            return_date: travel_date_return,
            airline,
            pnr,
            booking_source,
            net_cost,
            mark_up,
            gstcost,
            ideal_collection,
            actual_collection,
            cancellation_charges,
            deficit,
            refund_amount,
            gstmarkup,
            idealcollection,
          },
        }
      );
      res.status(200).json({ message: "Quotation Updated Successfully" });
    } else {
      await flightquotModel.findByIdAndUpdate(
        { _id: id },
        {
          $set: {
            cust_name,
            trip_type,
            airline,
            booking_source,
            net_cost,
            mark_up,
            gst_on_markup: gstmarkup,
            ideal_collection,
            actual_collection,
            deficit,
            cancellation_charges,
            refund_amount,
            multi_city_route: multi_city_route.map((details) => ({
              diparture_city: details.diparture_city,
              destination_city: details.destination_city,
              travel_date: details.travel_date,
              pnr: details.pnr,
            })),
          },
        }
      );
      res.status(200).json({ message: "Quotation Updated Successfully" });
    }
  } catch (err) {
    console.log(err);
  }
};

// POST REAMRK DETAILS
export const postRemarkDetails = async (req, res) => {
  const { remark, dateOfRemark, id } = req.body;

  try {
    const newRemark = new remarkModel({
      remark,
      invoiceid: id,
      dateOfRemark: new Date(),
    });

    await newRemark.save();
    return res
      .status(200)
      .json({ message: "Remark has been added successfully!" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//POST NEW FILE FOR DOWNLOAD
export const addNewQuotationFile = async (req, res) => {
  uploadNewQuotationFile(req, res, async (err) => {
    if (err) {
      console.error(err);
      return res.status(500).send("File upload failed");
    }
    const { id, package_type } = req.body;
    const file = req.files;
    const documents = file.map((files, index) => ({
      name: files.originalname,
      path: files.path,
    }));
    if (package_type === "International") {
      await internationalquotModel.updateOne(
        { _id: id },
        {
          add_file: documents,
        }
      );
      res.status(200).send("File uploaded successfully");
    } else if (package_type === "Domestic") {
      await domesticquotModel.updateOne(
        { _id: id },
        {
          add_file: documents,
        }
      );
      res.status(200).send("File uploaded successfully");
    } else if (package_type === "HotelBook") {
      await hotelbookingquotModel.updateOne(
        { _id: id },
        {
          add_file: documents,
        }
      );
      res.status(200).send("File uploaded successfully");
    } else if (package_type === "Insurance") {
      await insurancequotModel.updateOne(
        { _id: id },
        {
          add_file: documents,
        }
      );
      res.status(200).send("File uploaded successfully");
    } else if (package_type === "Flight") {
      await flightquotModel.updateOne(
        { _id: id },
        {
          add_file: documents,
        }
      );
      res.status(200).send("File uploaded successfully");
    } else if (package_type === "Visa") {
      await visaquotationModel.updateOne(
        { _id: id },
        {
          add_file: documents,
        }
      );
      res.status(200).send("File uploaded successfully");
    } else {
      res.status(400).send("Invalid quotation type");
    }
  });
};

export const addNewInvoiceFile = async (req, res) => {
  uploadNewQuotationFile(req, res, async (err) => {
    if (err) {
      console.error(err);
      return res.status(500).send("File upload failed");
    }
    const { id, package_type } = req.body;
    const file = req.files;
    const documents = file.map((files, index) => ({
      name: files.originalname,
      path: files.path,
    }));
    if (package_type === "International") {
      await internationalinvoiceModel.updateOne(
        { _id: id },
        {
          add_file: documents,
        }
      );
      res.status(200).send("File uploaded successfully");
    } else if (package_type === "Domestic") {
      await domesticinvoiceModel.updateOne(
        { _id: id },
        {
          add_file: documents,
        }
      );
      res.status(200).send("File uploaded successfully");
    } else if (package_type === "HotelBook") {
      await hotelbookinginvoiceModel.updateOne(
        { _id: id },
        {
          add_file: documents,
        }
      );
      res.status(200).send("File uploaded successfully");
    } else if (package_type === "Insurance") {
      await insuranceInvoiceModel.updateOne(
        { _id: id },
        {
          add_file: documents,
        }
      );
      res.status(200).send("File uploaded successfully");
    } else if (package_type === "Flight") {
      await flightInvoiceModel.updateOne(
        { _id: id },
        {
          add_file: documents,
        }
      );
      res.status(200).send("File uploaded successfully");
    } else if (package_type === "Visa") {
      await visainvoiceModel.updateOne(
        { _id: id },
        {
          add_file: documents,
        }
      );
      res.status(200).send("File uploaded successfully");
    } else {
      res.status(400).send("Invalid quotation type");
    }
  });
};

//FETCH REMARK DETAILS
export const getRemarkData = async (req, res) => {
  try {
    const data = await remarkModel.find();
    if (!data) {
      res.status(401).json({ message: "Data not found" });
    }
    res.status(200).json({ data });
  } catch (err) {
    console.log(err);
  }
};

// export const deleteFile = async (req, res) => {
//   try {
//     const leadId = req.params.leadId;
//     const documentId = req.params.documentId;
//     const data = await clientModel.findById({ _id: leadId });
//     if (!data) {
//       return res.status(404).json({ message: "Lead not found" });
//     }
//     let documentFound = false;
//     data.lead_documents.forEach(async(item, index) => {
//       if (item._id == documentId) {
//         documentFound = true;
//         data.lead_documents.splice(index, 1);
//         try {
//           await data.save();
//           deleteFileFromFolder(item.path, (error, result) => {
//             if (error) {
//               return res.status(404).json({ message: error.message });
//             } else {
//               return res.status(200).json({ message: result.message });
//             }
//           });
//         } catch (error) {
//           console.error(error);
//           return res.status(500).json({ message: "Internal server error" });
//         }
//       }
//     });
//     if (!documentFound) {
//       return res.status(404).json({ message: "Document not found" });
//     }
//   } catch (error) {
//     console.error(error);
//     return res.status(500).json({ message: "Internal server error" });
//   }
// };

export const deleteFile = async (req, res) => {
  try {
    const leadId = req.params.leadId;
    const documentId = req.params.documentId;
    const data = await clientModel.findById({ _id: leadId });
    if (!data) {
      return res.status(404).json({ message: "Lead not found" });
    }
    let documentFound = false;
    data.lead_documents.forEach(async (item, index) => {
      if (item._id == documentId) {
        documentFound = true;
        const filePath = item.path;
        data.lead_documents.splice(index, 1);
        try {
          await data.save();
          deleteFileFromFolder(filePath);
          return res.status(200).json({
            documents: data.lead_documents,
            message: data.message,
          });
        } catch (error) {
          console.error(error);
          return res.status(500).json({ message: "Internal server error" });
        }
      }
    });
    if (!documentFound) {
      return res.status(404).json({ message: "Document not found" });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//DELETE INTINERARY FILE
export const deleteItineraryFile = async (req, res) => {
  try {
    const fileId = req.params.id;
    const documentId = req.params.documentId;
    const international = await internationalquotModel.findById({
      _id: fileId,
    });
    const hotel = await hotelbookingquotModel.findById({ _id: fileId });
    const domestic = await domesticquotModel.findById({ _id: fileId });

    if (international) {
      console.log("welcome");
      let documentFound = false;
      international.editorContents?.photogallery?.forEach(
        async (item, index) => {
          if (item._id == documentId) {
            documentFound = true;
            international.editorContents?.photogallery.splice(index, 1);
            try {
              await international.save();
              deleteFileFromFolder(item.path);
              return res.status(200).json({
                documents: international.editorContents.photogallery,
              });
            } catch (error) {
              console.error(error);
              return res.status(500).json({ message: "Internal server error" });
            }
          }
        }
      );
      if (!documentFound) {
        return res.status(404).json({ message: "Document not found" });
      }
    } else if (hotel) {
      let documentFound = false;
      hotel.editorContents?.photogallery?.forEach(async (item, index) => {
        if (item._id == documentId) {
          documentFound = true;
          hotel.editorContents?.photogallery.splice(index, 1);
          try {
            await hotel.save();
            deleteFileFromFolder(item.path);
            return res.status(200).json({
              documents: hotel.editorContents.photogallery,
            });
          } catch (error) {
            console.error(error);
            return res.status(500).json({ message: "Internal server error" });
          }
        }
      });
      if (!documentFound) {
        return res.status(404).json({ message: "Document not found" });
      }
    } else if (domestic) {
      let documentFound = false;
      domestic.editorContents?.photogallery?.forEach(async (item, index) => {
        if (item._id == documentId) {
          documentFound = true;
          domestic.editorContents?.photogallery.splice(index, 1);
          try {
            await domestic.save();
            deleteFileFromFolder(item.path);
            return res.status(200).json({
              documents: domestic.editorContents.photogallery,
            });
          } catch (error) {
            console.error(error);
            return res.status(500).json({ message: "Internal server error" });
          }
        }
      });
      if (!documentFound) {
        return res.status(404).json({ message: "Document not found" });
      }
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//FETCH files for download
export const getDownload = async (req, res) => {
  const { quotationid, quotationType } = req.body;
  try {
    let quotationModel;
    switch (quotationType) {
      case "International":
        quotationModel = internationalquotModel;
        break;
      case "Domestic":
        quotationModel = domesticquotModel;
        break;
      case "HotelBook":
        quotationModel = hotelbookingquotModel;
        break;
      case "Insurance":
        quotationModel = insurancequotModel;
        break;
      case "Flight":
        quotationModel = flightquotModel;
        break;
      case "Visa":
        quotationModel = visaquotationModel;
        break;
      default:
        return res.status(400).send("Invalid quotation type");
    }
    const quotation = await quotationModel.findById(quotationid);

    if (!quotation) {
      return res.status(404).send("Quotation not found");
    }

    const files = quotation.add_file;
    return res.status(200).json({
      files,
    });
  } catch (error) {
    console.error("Error fetching quotation:", error);
    res.status(500).send("Error fetching quotation");
  }
};

//FETCH files for invoice download
export const getDownloadinvoice = async (req, res) => {
  const { invoiceid, invoiceType } = req.body;
  try {
    let invoiceModel;
    // Determine the model based on quotationType
    switch (invoiceType) {
      case "International":
        invoiceModel = internationalinvoiceModel;
        break;
      case "Domestic":
        invoiceModel = domesticinvoiceModel;
        break;
      case "HotelBook":
        invoiceModel = hotelbookinginvoiceModel;
        break;
      case "Insurance":
        invoiceModel = insuranceInvoiceModel;
        break;
      case "Flight":
        invoiceModel = flightInvoiceModel;
        break;
      case "Visa":
        invoiceModel = visainvoiceModel;
        break;
      default:
        return res.status(400).send("Invalid quotation type");
    }
    // Query the database to get the quotation document
    const invoice = await invoiceModel.findById(invoiceid);
    if (!invoice) {
      return res.status(404).send("Invoice not found");
    }

    // Retrieve the file data from the quotation document's add_file field
    const files = invoice.add_file;
    // Assuming you want to return JSON response with file data
    return res.status(200).json({
      files,
    });
  } catch (error) {
    console.error("Error fetching invoice:", error);
    res.status(500).send("Error fetching invoice");
  }
};
