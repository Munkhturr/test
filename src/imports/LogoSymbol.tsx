import image_8e0272bc750294ea28cee910b51e5aa445a4cca2 from '../assets/320962d4fac784cfdb871c6a09a49e8bc2e06fb0.png';
import image_ba341bb6f2f4278c946669c0214a0ae762213fb3 from '../assets/a8113a6a7713ca0607f95b1879f21df9fcab979c.png';
import enkhFinanceLogo from '../assets/320962d4fac784cfdb871c6a09a49e8bc2e06fb0.png';

interface LogoSymbolProps {
  variant?: 'full' | 'symbol';
}

export default function LogoSymbol({ variant = 'full' }: LogoSymbolProps) {
  // Full logo with text for header (not scrolled) and footer
  // Symbol-only for scrolled header
  return (
    <img 
      src={variant === 'symbol' ? image_ba341bb6f2f4278c946669c0214a0ae762213fb3 : image_8e0272bc750294ea28cee910b51e5aa445a4cca2} 
      alt="Enkh Finance - Банк бус санхүүгийн байгууллага" 
      className="w-full h-full object-contain object-left" 
    />
  );
}