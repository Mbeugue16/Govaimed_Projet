import React, { useEffect, useState } from "react";
import * as api from "../api/endpoint";
import "./medecinhopital.css";

const MedecinHopital = () => {
  const [medecins, setMedecins] = useState([]);
  const [recherche, setRecherche] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMedecins();
  }, []);

  const loadMedecins = async () => {
    try {
      const currentUser = JSON.parse(localStorage.getItem("user"));

      const users = await api.getData("/users");

      // Administrateur connecté
      const admin = users.find(
        (u) => u._id === currentUser.id
      );

      const posteSante =
        admin?.adminDetails?.permissions?.[0];

      // Médecins du même poste de santé
      const filtered = users.filter(
        (u) =>
          u.role === "Medecin" &&
          u.medecinDetails?.adresseCabinet === posteSante
      );

      setMedecins(filtered);

    } catch (err) {
      console.error("Erreur :", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmation = window.confirm(
      "Voulez-vous vraiment supprimer ce médecin ?"
    );

    if (!confirmation) return;

    try {
      await api.deleteData(`/users/${id}`);

      alert("Médecin supprimé avec succès.");

      loadMedecins();

    } catch (error) {
      alert(error.message);
    }
  };

  const medecinsFiltres = medecins.filter((m) =>
    m.fullName
      .toLowerCase()
      .includes(recherche.toLowerCase())
  );

  if (loading)
    return <h2 style={{ textAlign: "center" }}>Chargement...</h2>;

  return (
    <div className="medecin-hopital">

      <h2 className="title">
        👨‍⚕️ Médecins de votre hôpital
      </h2>

      <p className="subtitle">
        Nombre total : <strong>{medecinsFiltres.length}</strong>
      </p>

      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 Rechercher un médecin..."
          className="search-bar"
          value={recherche}
          onChange={(e) =>
            setRecherche(e.target.value)
          }
        />
      </div>

      {medecinsFiltres.length === 0 ? (

        <p className="empty">
          Aucun médecin trouvé.
        </p>

      ) : (

        <div className="cards-container">

          {medecinsFiltres.map((m) => (

            <div
              key={m._id}
              className="medecin-card"
            >

              <h3>{m.fullName}</h3>

              <p>
                <strong>Email :</strong> {m.email}
              </p>

              <p>
                <strong>Téléphone :</strong>{" "}
                {m.medecinDetails?.telephone ||
                  "Non renseigné"}
              </p>

              <p>
                <strong>Adresse :</strong>{" "}
                {m.medecinDetails?.adresseCabinet ||
                  "Non renseignée"}
              </p>

              <p>
                <strong>Spécialité :</strong>{" "}
                {m.medecinDetails?.specialite ||
                  "Non renseignée"}
              </p>

              <div className="actions">

                <button
                  className="btn-delete"
                  onClick={() => handleDelete(m._id)}
                >
                  🗑 Supprimer
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
};

export default MedecinHopital;