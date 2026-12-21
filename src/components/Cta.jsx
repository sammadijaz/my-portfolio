import { Link } from 'react-router-dom';
import Icon from './Icon';

/** The one button style: a flat block that turns gold. `dark` sits on black. */
export default function Cta({ to, icon, dark = false, move = 'group-hover:translate-x-2', children }) {
  return (
    <Link to={to} className={`group inline-flex items-center gap-4 px-10 py-5 text-lg font-light tracking-widest uppercase transition-colors duration-300 hover:bg-gold hover:text-black ${dark ? 'bg-white text-black' : 'bg-black text-white'}`}>
      {children}
      <Icon name={icon} className={`size-5 transition-transform duration-300 ${move}`} />
    </Link>
  );
}
