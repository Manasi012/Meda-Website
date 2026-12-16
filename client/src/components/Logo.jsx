import { Link } from 'react-router-dom';

export default function Logo({ variant = 'white', onClick }) {
  return (
    <Link to="/" className="logo" aria-label="Meda Constructions home" onClick={onClick}>
      <img src={`/images/logo-${variant}.png`} alt="Meda – We Build Your Dreams" width="174" height="67" />
    </Link>
  );
}
