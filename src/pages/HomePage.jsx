import { Link } from 'react-router-dom';
import { services } from '../data/services';
import usePageTitle from '../hooks/usePageTitle';

export default function HomePage() {
  usePageTitle('Home');

  return (
    <div className="container my-4">
      <div className="hero mb-4"></div>
      <h2>Welcome to Our Creative Agency</h2>
      <p>We help businesses grow with innovative marketing solutions.</p>
      <div className="row text-center">
        {services.map((service) => (
          <div className="col-md-3" key={service.id}>
            <Link to={`/services#${service.id}`}>
              <img src={service.image} className="img-fluid mb-2" alt={service.alt} />
            </Link>
            <h5>
              <Link to={`/services#${service.id}`}>{service.title}</Link>
            </h5>
            <p>{service.shortDescription}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
