function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <div className="container text-center">
        <h5 className="text-warning fw-bold mb-1">TableHouse</h5>
        <p className="mb-1 small text-secondary">
          Open Daily: 12:00 – 22:00 | Königstraße 45, Duisburg
        </p>
        <p className="mb-0 small text-secondary">
          &copy; {new Date().getFullYear()} TableHouse Restaurant. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
