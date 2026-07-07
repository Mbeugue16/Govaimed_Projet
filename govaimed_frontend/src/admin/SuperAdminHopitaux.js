import React, { useEffect, useState } from "react";
import * as api from "../api/endpoint";
import "./SuperAdminHopitaux.css";

const SuperAdminHopitaux = () => {
  const [hopitaux, setHopitaux] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHopitaux();
  }, []);

  const loadHopitaux = async () => {
    try {
      const data = await api.getData("/hopitaux/stats");
      setHopitaux(data);
    } catch (error) {
      console.error("Erreur récupération hôpitaux :", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2 className="loading">Chargement...</h2>;
  }

  return (
    <div className="superadmin-hopitaux">
      <h1> Gestion des hôpitaux</h1>

      <p className="subtitle">
        Statistiques globales par hôpital / poste de santé.
      </p>

      <table>
        <thead>
          <tr>
            <th>Hôpital</th>
            <th>Médecins</th>
            <th>Aide-soignants</th>
            <th>Patients</th>
            <th>Dossiers</th>
            <th>Rendez-vous</th>
          </tr>
        </thead>

        <tbody>
          {hopitaux.length === 0 ? (
            <tr>
              <td colSpan="6" className="empty">
                Aucune donnée disponible.
              </td>
            </tr>
          ) : (
            hopitaux.map((hopital, index) => (
              <tr key={index}>
                <td>{hopital.nomHopital}</td>
                <td>{hopital.medecins}</td>
                <td>{hopital.aideSoignants}</td>
                <td>{hopital.patients}</td>
                <td>{hopital.dossiers}</td>
                <td>{hopital.rendezvous}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default SuperAdminHopitaux;