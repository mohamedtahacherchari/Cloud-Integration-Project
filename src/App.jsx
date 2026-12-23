import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Compass, Landmark, MapPin, MapPinned, Waves, Columns3, Navigation, LocateFixed } from 'lucide-react';
import { places, getMapUrl, getOpenMapUrl } from './places.js';

const icons = { landmark: Landmark, waves: Waves, columns: Columns3 };
const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

function Brand() {
  return (
    <a className="brand" href="#accueil" aria-label="Tunis à portée de main, accueil">
      <span className="brand-mark"><Compass size={22} strokeWidth={2.2} aria-hidden="true" /></span>
      <span>Tunis<span className="brand-accent">.</span>explore</span>
    </a>
  );
}

function DestinationCard({ place, active, onSelect }) {
  const Icon = icons[place.icon];
  return (
    <button
      type="button"
      className={`destination-card ${active ? 'destination-active' : ''}`}
      onClick={() => onSelect(place.id)}
      aria-pressed={active}
    >
      <div className="d-flex justify-content-between align-items-start gap-3">
        <span className="destination-icon"><Icon size={21} aria-hidden="true" /></span>
        <span className="selection-dot" aria-hidden="true">{active ? 'Sélectionné' : <ArrowUpRight size={18} />}</span>
      </div>
      <span className="destination-type">{place.type}</span>
      <span className="destination-name">{place.name}</span>
      <span className="destination-description">{place.description}</span>
      <span className="destination-location"><MapPin size={14} aria-hidden="true" />{place.area}</span>
    </button>
  );
}

export default function App() {
  const [activeId, setActiveId] = useState(places[0].id);
  const active = places.find((place) => place.id === activeId) ?? places[0];
  const [frameLoaded, setFrameLoaded] = useState(false);

  function selectPlace(id) {
    if (id !== activeId) {
      setFrameLoaded(false);
      setActiveId(id);
    }
  }

  return (
    <>
      <header className="site-header" id="accueil">
        <div className="container site-container d-flex align-items-center justify-content-between py-3 gap-3">
          <Brand />
          <nav aria-label="Navigation principale" className="d-flex align-items-center gap-4">
            <a className="nav-link-custom d-none d-sm-inline" href="#destinations">Destinations</a>
            <a className="header-cta" href="#carte">Explorer la carte <ArrowUpRight size={16} aria-hidden="true" /></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container site-container">
            <div className="hero-content">
              <div className="hero-eyebrow"><span className="eyebrow-dot" /> Le Grand Tunis, Tunisie</div>
              <h1>Un nouveau regard<br />sur <em>le Grand Tunis.</em></h1>
              <p className="hero-copy">Explorez les lieux emblématiques de la capitale et de ses environs. Votre prochaine découverte commence sur la carte.</p>
              <a className="hero-cta" href="#carte"><MapPinned size={19} aria-hidden="true" /> Choisir un lieu <ArrowDown size={17} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section className="container site-container map-section" id="carte" aria-labelledby="map-heading">
          <div className="map-card">
            <div className="map-toolbar">
              <div className="map-title-wrap">
                <span className="map-icon"><LocateFixed size={22} aria-hidden="true" /></span>
                <div>
                  <h2 id="map-heading">Explorer sur la carte</h2>
                  <p aria-live="polite"><MapPin size={13} /> {active.name}, Tunisie</p>
                </div>
              </div>
              <a className="map-external" href={getOpenMapUrl(active)} target="_blank" rel="noreferrer">Google Maps <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
            <div className="map-filters" aria-label="Choisir une destination">
              {places.map((place) => (
                <button key={place.id} type="button" onClick={() => selectPlace(place.id)} aria-pressed={active.id === place.id} className={`filter-button ${active.id === place.id ? 'filter-active' : ''}`}>
                  <MapPin size={15} aria-hidden="true" /> {place.name}
                </button>
              ))}
            </div>
            <div className="map-viewport">
              {!frameLoaded && <div className="map-loading"><span className="spinner-border spinner-border-sm" role="status" /><span>Chargement de Google Maps…</span></div>}
              <iframe
                key={active.id}
                title={`Google Maps : ${active.name}`}
                src={getMapUrl(active, apiKey)}
                width="100%"
                height="100%"
                loading="eager"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                onLoad={() => setFrameLoaded(true)}
              />
            </div>
            <div className="map-footer">
              <span><Navigation size={16} aria-hidden="true" /> Déplacez-vous et zoomez directement sur la carte.</span>
              <a href={getOpenMapUrl(active)} target="_blank" rel="noreferrer">Ouvrir dans Google Maps <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section className="container site-container destination-section" id="destinations" aria-labelledby="destination-heading">
          <div className="section-heading">
            <div>
              <h2 id="destination-heading">Trois lieux à découvrir</h2>
              <p>Sélectionnez une destination pour la retrouver sur la carte.</p>
            </div>
            <span className="destination-count"><Compass size={17} aria-hidden="true" /> 3 destinations</span>
          </div>
          <div className="row g-3">
            {places.map((place) => (
              <div className="col-12 col-md-4" key={place.id}>
                <DestinationCard place={place} active={place.id === activeId} onSelect={(id) => { selectPlace(id); document.getElementById('carte')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} />
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-container d-flex justify-content-between flex-column flex-sm-row align-items-sm-center gap-2">
          <Brand />
          <small>Cloud Integration Project — React & Google Maps</small>
          <small>Mohamed Taha Chercheri</small>
        </div>
      </footer>
    </>
  );
}
