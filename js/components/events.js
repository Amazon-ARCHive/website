async function loadAndRenderEvents() {
  try {
    const response = await fetch('data/events.json');
    const data = await response.json();
    renderEvents(data.eventSeries);
  } catch (error) {
    console.error('Error loading events:', error);
  }
}

function renderEvents(eventSeriesArray) {
  const eventsContainer = document.querySelector('.events-content');
  
  if (!eventsContainer) {
    console.warn('Events container not found');
    return;
  }
  
  eventsContainer.innerHTML = '';
  const allEventsHTML = eventSeriesArray.map(event => createEventHTML(event)).join('');
  eventsContainer.innerHTML = allEventsHTML;

  function applyI18nToEvents() {
    if (window.i18n && typeof window.i18n.reapply === 'function') {
      window.i18n.reapply();
    }
  }

  applyI18nToEvents();
  document.addEventListener('i18n:changed', applyI18nToEvents, { once: true });
}

function createEventHTML(event) {
  const sessionsHTML = event.sessions
    .map(session => `
      <li>
        <strong data-i18n="${session.dateKey}"></strong>: 
        <span data-i18n="${session.topicKey}"></span>
      </li>
    `)
    .join('');

  return `
    <div class="event-item" data-event-id="${event.id}">
      <h3 class="events-event-title" data-i18n="${event.titleKey}"></h3>
      <p class="events-text" data-i18n="${event.descriptionKey}"></p>

      <h4 class="events-subtitle" data-i18n="events.static.aboutTitle">About the Event:</h4>
      <p class="events-text" data-i18n="${event.aboutKey}"></p>

      <h4 class="events-subtitle" data-i18n="events.static.seriesTitle">Zoom Event Series:</h4>
      <p class="events-text" data-i18n="${event.scheduleKey}"></p>
      <ul class="events-list">
        ${sessionsHTML}
      </ul>

      <h4 class="events-subtitle" data-i18n="events.static.importanceTitle">The Importance of these Discussions:</h4>
      <p class="events-text" data-i18n="${event.importanceKey}"></p>

      <a href="#" class="events-btn" data-i18n="events.static.registerBtn">REGISTER NOW</a>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', loadAndRenderEvents);