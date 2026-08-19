import mongoose from "mongoose";

/*
|--------------------------------------------------------------------------
| ADDRESS SCHEMA
|--------------------------------------------------------------------------
*/

const addressSchema = new mongoose.Schema(
  {
    villageCityTown: {
      type: String,
      trim: true,
      default: "",
    },

    postOffice: {
      type: String,
      trim: true,
      default: "",
    },

    policeStation: {
      type: String,
      trim: true,
      default: "",
    },

    subDistrict: {
      type: String,
      trim: true,
      default: "",
    },

    district: {
      type: String,
      trim: true,
      default: "",
    },

    state: {
      type: String,
      trim: true,
      default: "",
    },

    pinCode: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    _id: false,
  }
);

/*
|--------------------------------------------------------------------------
| PERSONAL DETAILS SCHEMA
|--------------------------------------------------------------------------
*/

const personalDetailsSchema = new mongoose.Schema(
  {
    /*
    |--------------------------------------------------------------------------
    | REGISTRATION USER ID
    |--------------------------------------------------------------------------
    */

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Registration",
      required: true,
      unique: true,
      index: true,
    },

    /*
    |--------------------------------------------------------------------------
    | NAME
    |--------------------------------------------------------------------------
    | Copied from Registration.
    | Not edited from Personal Details form.
    */

    name: {
      type: String,
      required: true,
      trim: true,
    },

    /*
    |--------------------------------------------------------------------------
    | DATE OF BIRTH
    |--------------------------------------------------------------------------
    | Copied from Registration.
    | Not edited from Personal Details form.
    */

    dob: {
      type: Date,
      required: true,
    },

    /*
    |--------------------------------------------------------------------------
    | GENDER
    |--------------------------------------------------------------------------
    */

    gender: {
      type: String,
      enum: ["Male", "Female", "Transgender"],
      required: true,
    },

    /*
    |--------------------------------------------------------------------------
    | FATHER NAME
    |--------------------------------------------------------------------------
    */

    fatherName: {
      type: String,
      required: true,
      trim: true,
    },

    /*
    |--------------------------------------------------------------------------
    | MOTHER NAME
    |--------------------------------------------------------------------------
    */

    motherName: {
      type: String,
      required: true,
      trim: true,
    },

    /*
    |--------------------------------------------------------------------------
    | NATIONALITY
    |--------------------------------------------------------------------------
    */

    nationality: {
      type: String,
      default: "Indian",
      trim: true,
    },

    /*
    |--------------------------------------------------------------------------
    | PERMANENT ADDRESS
    |--------------------------------------------------------------------------
    */

    permanentAddress: {
      type: addressSchema,
      required: true,
    },

    /*
    |--------------------------------------------------------------------------
    | SAME ADDRESS
    |--------------------------------------------------------------------------
    */

    sameAddress: {
      type: Boolean,
      default: false,
    },

    /*
    |--------------------------------------------------------------------------
    | CORRESPONDENCE ADDRESS
    |--------------------------------------------------------------------------
    */

    correspondenceAddress: {
      type: addressSchema,
      required: true,
    },
  },

  /*
  |--------------------------------------------------------------------------
  | TIMESTAMPS
  |--------------------------------------------------------------------------
  */

  {
    timestamps: true,
  }
);

/*
|--------------------------------------------------------------------------
| MODEL
|--------------------------------------------------------------------------
*/

export default mongoose.model(
  "PersonalDetails",
  personalDetailsSchema
);