import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as api from "../api/endpoint";
import "./SuperAdminSpecialites.css";

const SuperAdminSpecialites = () => {
  const navigate = useNavigate();

  const [specialites, setSpecialites] = useState([]);
  const [pharmacies, setPharmacies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await api.getData("/specialites/stats");

      setSpecialites(data.specialites || []);
      setPharmacies(data.pharmacies || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Chargement...</h2>;
  }

  return (
    <div className="superadmin-specialites">

      <h1> Spécialités médicales</h1>

      <p className="subtitle">
        Répartition des médecins par spécialité dans tous les hôpitaux.
      </p>

      <table>
        <thead>
          <tr>
            <th>Spécialité</th>
            <th>Nombre de médecins</th>
            <th>Nombre d'hôpitaux</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {specialites.length === 0 ? (
            <tr>
              <td colSpan="4" className="empty">
                Aucune spécialité disponible.
              </td>
            </tr>
          ) : (
            specialites.map((item, index) => (
              <tr key={index}>
                <td>{item.specialite}</td>
                <td>{item.medecins}</td>
                <td>{item.hopitaux}</td>
                <td>
                  <button
                    className="btn-view"
                    onClick={() =>
                      navigate(
                        `/superadmin/specialites/${encodeURIComponent(item.specialite)}`
                      )
                    }
                  >
                    👁 Voir
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <h1 style={{ marginTop: "50px" }}>
         Pharmacies
      </h1>

      <table>
        <thead>
          <tr>
            <th>Pharmacie</th>
            <th>Pharmacien</th>
            <th>Adresse</th>
            <th>Statut</th>
          </tr>
        </thead>

        <tbody>
          {pharmacies.length === 0 ? (
            <tr>
              <td colSpan="4" className="empty">
                Aucun pharmacien disponible.
              </td>
            </tr>
          ) : (
            pharmacies.map((item, index) => (
              <tr key={index}>
                <td>{item.pharmacie}</td>
                <td>{item.pharmacien}</td>
                <td>{item.adresse}</td>
                <td>{item.statut}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

    </div>
  );
};

export default SuperAdminSpecialites;