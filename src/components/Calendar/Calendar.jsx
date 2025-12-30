import React, { useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import EventModal from '../Modal/EventModal';
import './Calendar.styles.css';

const Calendar = () => {
  const [events, setEvents] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newEventData, setNewEventData] = useState(null);
  const [eventTitle, setEventTitle] = useState('');

  // Abre o modal ao selecionar um horário
  const handleSelect = (info) => {
    setNewEventData(info);
    setIsModalOpen(true);
  };

  // Salva o evento vindo do modal
  const handleSave = () => {
    if (eventTitle) {
      const newEvent = {
        id: String(Date.now()),
        title: eventTitle,
        start: newEventData.startStr,
        end: newEventData.endStr,
      };
      setEvents([...events, newEvent]);
    }
    closeModal();
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEventTitle('');
  };

  return (
    <div style={{ height: '100%' }}>
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="timeGridWeek"
        locale="pt-br"
        height="100%"
        events={events}
        selectable={true}
        select={handleSelect}
        editable={true}
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'timeGridDay,timeGridWeek,dayGridMonth'
        }}
      />

      <EventModal 
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={handleSave}
        eventTitle={eventTitle}
        setEventTitle={setEventTitle}
      />
    </div>
  );
};

export default Calendar;