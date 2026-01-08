import 'bootstrap/dist/css/bootstrap.min.css';


function Section() {
  return (
    <section 
      className="container-fluid d-flex align-items-center justify-content-center bg-light" 
      style={{ minHeight: "100vh" }}
    >
      <div className="text-center">
        <h2 className="display-4">Welcome to Our Regional Website</h2>
        <p className="lead">Discover the beauty and culture of our region. Explore local attractions, events, and more!</p>
        <button className="btn btn-primary btn-lg mt-3">Explore More</button>
      </div>
    </section>
  );
}
export default Section;