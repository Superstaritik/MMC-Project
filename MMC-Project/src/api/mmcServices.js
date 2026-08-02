import API from "./client";


const ZONE_ID = "a1614dbe-4732-11ee-9702-dee6e8d77be4";
export const loginCustomer = async ({ phone, password, countryCode }) => {
  const cleanPhone = phone.replace(/\D/g, "");

  const payload = {
    email_or_phone: `${countryCode}${cleanPhone}`,
    password,
    type: "phone",
    guest_id: "550e8400-e29b-41d4-a716-446655440000",
  };

  const response = await API.post("/customer/auth/login", payload);
  return response.data;
};


export const registerCustomer = async ({firstName,lastName,email,phoneNumber,password,confirmPassword,gender,countryCode = "+91",}) => {
  const cleanPhone = String(phoneNumber).replace(/\D/g, "");

  const payload = {
    first_name: firstName.trim(),
    last_name: lastName.trim(),
    email: email.trim(),
    phone: `${countryCode}${cleanPhone}`,
    password: password.trim(),
    confirm_password: confirmPassword.trim(),
    gender: gender,
  };

  const response = await API.post("/customer/auth/registration", payload);
  return response.data;
};


export const sendOtp = async ({ phone, countryCode = "+91" }) => {
  const cleanPhone = String(phone).replace(/\D/g, "");

  const payload = {
    identity: `${countryCode}${cleanPhone}`,
    identity_type: "phone",
    check_user: "1",
  };

  const response = await API.post("/user/verification/send-otp", payload);
  return response.data;
};

export const verifyOtp = async ({ phone, otp, countryCode = "+91" }) => {
  const cleanPhone = String(phone).replace(/\D/g, "");

  const payload = {
    identity: `${countryCode}${cleanPhone}`,
    identity_type: "phone",
    otp: otp,
  };

  const response = await API.post("/user/verification/verify-otp", payload);
  return response.data;
};

export const loginProvider = async (payload) => {
  const response = await API.post("/provider/auth/login", payload); // ✅ FIX
  return response.data;
};


export const updateProfile = async ({
  firstName,
  lastName,
  email,
  phone,
  carBrand,
  carModel,
  manufactureYear,
  registrationNumber,
  profileImage,
  carImage,
}) => {
  const formData = new FormData();

  formData.append("_method", "PUT");
  formData.append("first_name", firstName || "");
  formData.append("last_name", lastName || "");
  formData.append("email", email || "");
  formData.append("phone", phone || "");
  formData.append("car_brand", carBrand || "");
  formData.append("car_model", carModel || "");
  formData.append("manufacture_year", manufactureYear || "");
  formData.append("registration_number", registrationNumber || "");

  if (profileImage) {
    formData.append("profile_image", profileImage);
  }

  if (carImage) {
    formData.append("car_image", carImage);
  }

  const response = await API.post("/customer/update/profile", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      Accept: "application/json",
    },
  });

  return response.data;
};


export const getCustomerCategories = (limit = 10, offset = 1) =>
  API.get(`/customer/category?limit=${limit}&offset=${offset}`);

export const getCategoryByService = (categoryId, limit = 10, offset = 1) =>
  API.get(`/customer/service/category/${categoryId}`, {
    params: { limit, offset },
  });


  export const getCustomerCarList = (categoryId) => {
  const token = localStorage.getItem("token");

  return API.get("/customer/car/list", {
    params: { category_id: categoryId },
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      "Content-Type": "application/json",
      zoneid: "a1614dbe-4732-11ee-9702-dee6e8d77be4",
    },
  });
};

export const getCustomerCarDetails = (carId) => {
  const token = localStorage.getItem("token");

  return API.get(`/customer/car/details/${carId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      "Content-Type": "application/json",
      zoneid: ZONE_ID,
    },
  });
};
export const bookCustomerCar = (payload) => {
  const token = localStorage.getItem("token");

  return API.post("/customer/car/book", payload, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      "Content-Type": "application/json",
      zoneid: ZONE_ID,
    },
  });
};


export const createCustomerAddress = async (payload) => {
  const res = await API.post("/customer/address", payload, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
      Accept: "application/json",
    },
  });
  return res.data;
};

// 2. get provider slots
export const getProviderSlots = async (providerId, date) => {
  const res = await API.get("/customer/booking/provider/slots", {
    params: {
      provider_id: providerId,
      date,
    },
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
      Accept: "application/json",
    },
  });

  console.log("getProviderSlots full =>", res.data);
  return res?.data?.content || [];
};
export const getProviderQuestions = async (providerId, categoryId) => {
  const token = localStorage.getItem("token");

  if (!providerId || !categoryId) {
    throw new Error("providerId or categoryId is missing");
  }

  const res = await API.get("/customer/booking/provider/questions", {
    params: {
      provider_id: providerId,
      category_id: categoryId,
    },
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });

  return res?.data?.content?.data || res?.data?.content || res?.data || [];
};

// 4. add to cart
export const addToCart = async (payload) => {
  const res = await API.post("/customer/cart/add", payload, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });
  return res.data;
};

// 5. final booking request send
export const sendBookingRequest = async (formData) => {
  const res = await API.post("/customer/booking/request/send", formData, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
      "Content-Type": "multipart/form-data",
      Accept: "application/json",
    },
  });
  return res.data;
};


export const getcarType = async(providerId,categoryId)=>{
  const res = await API.get("/customer/car/types",{
    params:{ 
      provider_id:providerId,
      category_id: categoryId,
    },
    headers:{
      Authorization:`Bearer ${localStorage.getItem("token")}`,
      Accept:"application/json",
      
    }
  })
  
  return res?.data?.content || [];
}


export const searchCar = async (car_type_id,date,limit = 1,offset = 0) => {
  const token = localStorage.getItem("token");
  const formData = new FormData();

  formData.append("car_type_id", car_type_id);
  formData.append("date", date);
  formData.append("limit", limit);
  formData.append("offset", offset);

  const res = await API.post(
    "/customer/car/chauffeur/search",
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    }
  );

  return res?.data?.content?.data || [];
};
export const chauffeurBooking = async (data) => {
  const token = localStorage.getItem("token");

  const res = await API.post("/customer/car/chauffeur/book", data, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });

  return res?.data?.content?.data || res?.data;
};


export const customerBooking = async (
  limit = 10,
  offset = 1,
  booking_status = "all",
  service_type = "all"
) => {
  const token = localStorage.getItem("token");

  const res = await API.get("/customer/booking", {
    params: {
      limit,
      offset,
      booking_status,
      service_type,
    },
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });

  return res.data;
};




export const registerProviderStep1 = async (data) => {
  const res = await API.post("/provider/auth/registration-step-1", data, {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });
  return res.data;
};

export const providerCategory = async () => {
  const token = localStorage.getItem("token");

  const res = await API.get("/provider/auth/categories", {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });

  return res.data;
};
export const categoryServiceProvider = async (categoryId) => {
  const token = localStorage.getItem("token");

  const res = await API.get(
    `/provider/auth/category/${categoryId}/services`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    }
  );

  return res.data;
};
// export const getServiceDetail = (serviceId, providerId) =>
//   API.get(`/customer/service/detail/${serviceId}?provider_id=${providerId}`);

// export const searchProviderByService = (serviceId, body = {}, limit = 10, offset = 1) =>
//   API.post(
//     `/customer/provider/search-by-service?service_id=${serviceId}&limit=${limit}&offset=${offset}`,
//     body
//   );


// export const searchRepairProviders = (formData) =>
//   API.post("/customer/provider/search-by-service", formData, {
//     headers: {
//       "Content-Type": "multipart/form-data",
//     },
//   });

// // ================= CART =================
// export const addToCart = (payload) =>
//   API.post("/customer/cart/add", payload);

// // ================= SLOT =================
// export const getProviderSlots = (providerId, date) =>
//   API.get(`/customer/booking/provider/slots?provider_id=${providerId}&date=${date}`);

// // ================= BOOKING =================
// export const sendBookingRequest = (payload) =>
//   API.post("/customer/booking/request/send", payload);