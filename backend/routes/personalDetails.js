import express from "express";
import PersonalDetails from "../models/PersonalDetails.js";
import Registration from "../models/UserDetails.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| GET PERSONAL DETAILS
|--------------------------------------------------------------------------
| Fetch registration Name + DOB and existing personal details
|--------------------------------------------------------------------------
*/

router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required.",
      });
    }

    /*
    |--------------------------------------------------------------------------
    | FIND REGISTRATION USER
    |--------------------------------------------------------------------------
    */

    const registration = await Registration.findById(userId).select(
      "name dob"
    );

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Registration record not found.",
      });
    }

    /*
    |--------------------------------------------------------------------------
    | FIND PERSONAL DETAILS
    |--------------------------------------------------------------------------
    */

    const personalDetails = await PersonalDetails.findOne({
      userId,
    });

    /*
    |--------------------------------------------------------------------------
    | RESPONSE
    |--------------------------------------------------------------------------
    */

    return res.status(200).json({
      success: true,

      user: {
        name: registration.name || "",
        dob: registration.dob || null,
      },

      personalDetails: personalDetails || null,
    });
  } catch (error) {
    console.error("Get personal details error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching personal details.",
    });
  }
});

/*
|--------------------------------------------------------------------------
| POST / CREATE OR UPDATE PERSONAL DETAILS
|--------------------------------------------------------------------------
*/

router.post("/", async (req, res) => {
  try {
    const {
      userId,
      gender,
      fatherName,
      motherName,
      nationality,
      permanentAddress,
      sameAddress,
      correspondenceAddress,
    } = req.body;

    /*
    |--------------------------------------------------------------------------
    | USER ID VALIDATION
    |--------------------------------------------------------------------------
    */

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required.",
      });
    }

    /*
    |--------------------------------------------------------------------------
    | FIND REGISTRATION RECORD
    |--------------------------------------------------------------------------
    */

    const registration = await Registration.findById(userId).select(
      "name dob"
    );

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Registration record not found.",
      });
    }

    /*
    |--------------------------------------------------------------------------
    | ADDRESS VALIDATION
    |--------------------------------------------------------------------------
    */

    if (!permanentAddress) {
      return res.status(400).json({
        success: false,
        message: "Permanent address is required.",
      });
    }

    /*
    |--------------------------------------------------------------------------
    | CREATE / UPDATE PERSONAL DETAILS
    |--------------------------------------------------------------------------
    */

    const personalDetails = await PersonalDetails.findOneAndUpdate(
      { userId },

      {
        userId,

        /*
        |----------------------------------------------------------------------
        | NAME + DOB
        |----------------------------------------------------------------------
        | Always taken from Registration
        */

        name: registration.name,
        dob: registration.dob,

        /*
        |----------------------------------------------------------------------
        | PERSONAL INFORMATION
        |----------------------------------------------------------------------
        */

        gender,
        fatherName,
        motherName,
        nationality: nationality || "Indian",

        /*
        |----------------------------------------------------------------------
        | PERMANENT ADDRESS
        |----------------------------------------------------------------------
        */

        permanentAddress,

        /*
        |----------------------------------------------------------------------
        | SAME ADDRESS
        |----------------------------------------------------------------------
        */

        sameAddress: Boolean(sameAddress),

        /*
        |----------------------------------------------------------------------
        | CORRESPONDENCE ADDRESS
        |----------------------------------------------------------------------
        */

        correspondenceAddress: sameAddress
          ? permanentAddress
          : correspondenceAddress,
      },

      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    );

    /*
    |--------------------------------------------------------------------------
    | SUCCESS RESPONSE
    |--------------------------------------------------------------------------
    */

    return res.status(200).json({
      success: true,
      message: "Personal details saved successfully.",
      personalDetails,
    });
  } catch (error) {
    console.error("Save personal details error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while saving personal details.",
    });
  }
});

export default router;