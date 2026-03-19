import { services } from '../data/services';
import usePageTitle from '../hooks/usePageTitle';

export default function ServicesPage() {
  usePageTitle('Services');

  return (
    <div className="container my-4">
      <h2 className="mb-4">Our Services</h2>

      {services.map((service, index) => (
        <div
          id={service.id}
          className={`row align-items-center mb-5${
            index % 2 === 1 ? ' flex-md-row-reverse' : ''
          }`}
          key={service.id}
        >
          <div className="col-md-6">
            <img src={service.image} className="img-fluid" alt={service.alt} />
          </div>
          <div className="col-md-6">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
