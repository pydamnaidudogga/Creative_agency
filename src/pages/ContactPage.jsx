import usePageTitle from '../hooks/usePageTitle';

export default function ContactPage() {
  usePageTitle('Contact');

  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <div className="container my-4">
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="firstName">First Name</label>
            <input type="text" id="firstName" className="form-control" required />
          </div>
          <div className="col-md-6 mb-3">
            <label htmlFor="lastName">Last Name</label>
            <input type="text" id="lastName" className="form-control" required />
          </div>
        </div>
        <div className="mb-3">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" className="form-control" required />
        </div>
        <div className="mb-3">
          <label htmlFor="enquiry">Enquiry Type</label>
          <select id="enquiry" className="form-select" required>
            <option value="">Select</option>
            <option>General</option>
            <option>Services</option>
            <option>Support</option>
          </select>
        </div>
        <div className="mb-3">
          <label htmlFor="summary">Summary</label>
          <textarea id="summary" className="form-control" rows="4" required></textarea>
        </div>
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
}
