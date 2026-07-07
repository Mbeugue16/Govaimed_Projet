const mongoose = require("mongoose");

/*
  ============================
        Schéma Rendez-Vous
  ============================
*/

const rendezVousSchema = new mongoose.Schema(
  {
    // Patient
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Médecin
    medecinId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Service
    serviceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      default: null,
    },

    // Date du rendez-vous
    dateRendezVous: {
      type: Date,
      required: true,
      validate: {
        validator: function (value) {
          if (!this.isModified("dateRendezVous")) return true;

          if (!value || isNaN(new Date(value).getTime())) return false;

          return new Date(value).getTime() >= Date.now() - 60000;
        },
        message: "La date du rendez-vous ne peut pas être passée",
      },
    },

    // Rang
    rang: {
      type: Number,
      required: true,
      min: 1,
    },

    // ==========================
    // Statut
    // ==========================

    statut: {
      type: String,
      enum: [
        "EN_ATTENTE",
        "CONFIRME",
        "EN_COURS",
        "TERMINE",
        "ANNULE",
      ],
      default: "EN_ATTENTE",
    },

    // Ticket payé

    ticketPaye: {
      type: Boolean,
      default: false,
    },

    // Heure réelle

    heureDebut: {
      type: Date,
      default: null,
    },

    heureFin: {
      type: Date,
      default: null,
    },

    // Commentaire

    commentaire: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Empêche deux rendez-vous avec le même rang

rendezVousSchema.index(
  {
    medecinId: 1,
    dateRendezVous: 1,
    rang: 1,
  },
  {
    unique: true,
  }
);

module.exports = mongoose.model("RendezVous", rendezVousSchema);