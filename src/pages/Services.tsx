const services = [
  ['Visa applications', 'We fill in, check and submit your application to the embassy or e-visa portal.'],
  ['Appointment booking', 'We book your biometrics appointment at VFS, TLS or BLS centres in London and Manchester.'],
  ['Document review', 'A caseworker checks every document before submission to avoid refusals.'],
  ['Travel insurance and bookings', 'Schengen-compliant insurance plus flight and hotel reservations for your file.'],
];
export default function Services() {
  return (
    <section className="container page">
      <h1>Services</h1>
      <div className="service-grid">
        {services.map(([t, d]) => <div className="panel" key={t}><h3>{t}</h3><p className="muted">{d}</p></div>)}
      </div>
    </section>
  );
}
