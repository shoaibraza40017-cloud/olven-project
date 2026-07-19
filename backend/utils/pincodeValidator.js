import axios from "axios";

export const verifyMaharashtraPincode = async (pincode) => {
  try {
    const { data } = await axios.get(
      `https://api.postalpincode.in/pincode/${pincode}`
    );

    if (
      data[0].Status !== "Success" ||
      !data[0].PostOffice ||
      data[0].PostOffice.length === 0
    ) {
      return {
        success: false,
        message: "Invalid pincode",
      };
    }

    const office = data[0].PostOffice[0];

    if (office.State.toLowerCase() !== "maharashtra") {
      return {
        success: false,
        message: "Delivery is not available at this address.",
      };
    }

    return {
      success: true,
      city: office.District,
      state: office.State,
    };
  } catch (err) {
    return {
      success: false,
      message: "Unable to verify pincode",
    };
  }
};