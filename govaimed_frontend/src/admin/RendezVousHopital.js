import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as api from "../api/endpoint";
import "./RendezVousHopital.css";

const RendezVousHopital = () => {
  const navigate = useNavigate();

  const [rendezvous, setRendezvous] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recherche, setRecherche] = useState("");

  useEffect(() => {
    loadRendezVous();
  }, []);

  const loadRendezVous = async () => {
    try {
      const data = await api.getData("/rendezvous-hopital");
      setRendezvous(data);
    } catch (err) {
      console.error("Erreur chargement rendez-vous :", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmation = window.confirm(
      "Voulez-vous vraiment supprimer ce rendez-vous ?"
    );

    if (!confirmation) return;

    try {
      await api.deleteData(`/rendezvous/${id}`);

      setRendezvous((prev) =>
        prev.filter((rdv) => rdv._id !== id)
      );

      alert("✅ Rendez-vous supprimé avec succès.");
    } catch (error) {
      console.error(error);
      alert("❌ Erreur lors de la suppression.");
    }
  };

  const rendezVousFiltres = rendezvous.filter((rdv) => {
    const patient = rdv.patientId?.fullName?.toLowerCase() || "";
    const medecin = rdv.medecinId?.fullName?.toLowerCase() || "";

    return (
      patient.includes(recherche.toLowerCase()) ||
      medecin.includes(recherche.toLowerCase())
    );
  });

  if (loading) {
    return <h2>Chargement...</h2>;
  }

  return (
    <div className="rendezvous-hopital">

      <h2>📅 Rendez-vous de votre hôpital</h2>

      <p>
        Tous les rendez-vous confirmés de votre poste de santé.
      </p>

      <div className="search-container">
        <input
          type="text"
          className="search-bar"
          placeholder="🔍 Rechercher un patient ou un médecin..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      {rendezVousFiltres.length === 0 ? (

        <div className="empty">
          Aucun rendez-vous trouvé.
        </div>

      ) : (

        <div className="table-container">

          <table className="rendezvous-table">

            <thead>
              <tr>
                <th>Patient</th>
                <th>Médecin</th>
                <th>Date</th>
                <th>Heure</th>
                <th>Service</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {rendezVousFiltres.map((rdv) => (

                <tr key={rdv._id}>

                  <td>{rdv.patientId?.fullName}</td>

                  <td>{rdv.medecinId?.fullName}</td>

                  <td>
                    {new Date(rdv.dateRendezVous).toLocaleDateString()}
                  </td>

                  <td>
                    {new Date(rdv.dateRendezVous).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </td>

                  <td>
                    {rdv.serviceId?.nom || "Non renseigné"}
                  </td>

                  <td>{rdv.statut}</td>

                  <td>

                    <button
                      className="btn-view"
                      onClick={() =>
                        navigate(`/admin/rendezvous/${rdv._id}`)
                      }
                    >
                      👁 Voir
                    </button>

                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(rdv._id)}
                    >
                      🗑 Supprimer
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
};

export default RendezVousHopital;