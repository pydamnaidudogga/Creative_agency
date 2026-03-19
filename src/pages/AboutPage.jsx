import { carouselSlides } from '../data/carouselSlides';
import usePageTitle from '../hooks/usePageTitle';

export default function AboutPage() {
  usePageTitle('About');

  return (
    <div className="container my-4">
      <div id="aboutCarousel" className="carousel slide mb-4" data-bs-ride="carousel">
        <div className="carousel-inner">
          {carouselSlides.map((slide, index) => (
            <div
              className={`carousel-item${index === 0 ? ' active' : ''}`}
              key={slide.id}
            >
              <img src={slide.src} className="d-block w-100" alt={slide.alt} />
            </div>
          ))}
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#aboutCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#aboutCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

      <h2>About Our Creative Agency</h2>

      <section className="mb-4">
        <h4>Who We Are</h4>
        <p>
          We are a passionate team of designers, developers, and marketers
          committed to building creative digital experiences. Our mission is to
          help businesses stand out with cutting-edge design and innovative
          marketing strategies.
        </p>
      </section>

      <section className="mb-4">
        <h4>What We Do</h4>
        <p>
          From branding and web design to social media management and SEO, we
          offer a full range of services tailored to your business needs. We
          believe in delivering measurable results through collaboration and
          creativity.
        </p>
      </section>
    </div>
  );
}
