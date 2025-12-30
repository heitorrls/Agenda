import React from 'react';
import './EventModal.styles.css';

const EventModal = ({ isOpen, onClose, onSave, eventTitle, setEventTitle }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Nova Reunião</h2>
        <input 
          type="text" 
          placeholder="Adicione um título" 
          value={eventTitle}
          onChange={(e) => setEventTitle(e.target.value)}
          autoFocus
        />
        <div className="modal-actions">
          <button className="btn-secondary" onClick={onClose}>Cancelar</button>
          <button className="btn-primary" onClick={onSave}>Salvar</button>
        </div>
      </div>
    </div>
  );
};

export default EventModal;