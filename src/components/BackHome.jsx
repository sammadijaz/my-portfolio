import { Link } from 'react-router-dom';
import Icon from './Icon';

export default function BackHome({ className }) {
  return (
    <Link to="/" className={`back group absolute z-40 top-6 left-6 flex items-center gap-2 text-sm font-light tracking-widest uppercase transition-colors duration-300 ${className}`}>
      <Icon name="left" className="size-6 transition-transform duration-300 group-hover:-translate-x-1" />
      Back Home
    </Link>
  );
}
