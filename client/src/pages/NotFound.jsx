import { Btn } from '../components/ui.jsx';

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="container">
        <span className="notfound__code">404</span>
        <h1 className="display">This page could not be found.</h1>
        <Btn to="/">Back to home</Btn>
      </div>
    </section>
  );
}
