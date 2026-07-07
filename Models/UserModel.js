const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

// =========================
// Sous-schémas
// =========================

// Admin
const adminSchema = new mongoose.Schema(
  {
    hospitalName: {
      type: String,
      required: true,
      trim: true,
    },

    adminCode: {
      type: String,
      required: true,
    },

    permissions: {
      type: [String],
      default: [],
    },
  },
  { _id: false }
);

// Modérateur
const moderatorSchema = new mongoose.Schema(
  {
    moderatedSections: {
      type: [String],
      default: [],
    },
  },
  { _id: false }
);

// Patient
const patientSchema = new mongoose.Schema(
  {
    dateNaissance: Date,

    sexe: {
      type: String,
      enum: ["M", "F"],
    },

    contact: String,
  },
  { _id: false }
);

// Pharmacien
const pharmacienSchema = new mongoose.Schema(
  {
    nomPharmacie: String,
    adressePharmacie: String,
  },
  { _id: false }
);

// Assistant
const assistantSchema = new mongoose.Schema(
  {
    poste: String,

    posteSante: {
      type: String,
      trim: true,
    },

    serviceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
    },
  },
  { _id: false }
);

// Médecin
const medecinSchema = new mongoose.Schema(
  {
    specialite: {
      type: String,
      required: true,
      trim: true,
    },

    telephone: {
      type: String,
      required: true,
      trim: true,
    },

    adresseCabinet: {
      type: String,
      required: true,
      trim: true,
    },

    posteSante: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

// =========================
// Schéma principal
// =========================

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 50,
    },

    date_of_birth: Date,

    sexe: {
      type: String,
      enum: ["M", "F"],
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: [
        "Patient",
        "Medecin",
        "Pharmacien",
        "Assistant",
        "AideSoignant",
        "Stagiaire",
        "MediateurNumerique",
        "Admin",
        "SuperAdmin",
        "Moderateur",
      ],
      default: "Patient",
    },

    statut: {
      type: String,
      enum: ["ACTIF", "INACTIF"],
      default: "ACTIF",
    },

    // ✅ Dernière connexion
    lastLogin: {
      type: Date,
      default: null,
    },

    ref: {
      type: String,
    },

    resetPasswordToken: String,

    resetPasswordExpire: Date,

    // Profils spécifiques
    patientDetails: {
      type: patientSchema,
    },

    medecinDetails: {
      type: medecinSchema,
      required() {
        return this.role === "Medecin";
      },
    },

    pharmacienDetails: {
      type: pharmacienSchema,
      required() {
        return this.role === "Pharmacien";
      },
    },

    assistantDetails: {
      type: assistantSchema,
      required() {
        return this.role === "Assistant";
      },
    },

    adminDetails: {
      type: adminSchema,
      required() {
        return this.role === "Admin" || this.role === "SuperAdmin";
      },
    },

    moderatorDetails: {
      type: moderatorSchema,
      required() {
        return this.role === "Moderateur";
      },
    },
  },
  {
    timestamps: true,
  }
);

// =========================
// Méthodes
// =========================

userSchema.methods.comparePassword = async function (candidatePassword) {
  if (!this.password || !candidatePassword) return false;

  if (this.password.startsWith("$2")) {
    return bcrypt.compare(candidatePassword, this.password);
  }

  return candidatePassword === this.password;
};

// =========================
// Hash du mot de passe
// =========================

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// =========================
// Export
// =========================

module.exports = mongoose.model("User", userSchema);