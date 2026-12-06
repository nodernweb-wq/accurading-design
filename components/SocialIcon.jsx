import { FaInstagram, FaFacebookF, FaTiktok, FaYoutube, FaXTwitter, FaLinkedinIn, FaPinterestP, FaSnapchat, FaBehance, FaWhatsapp, FaTelegram } from 'react-icons/fa6';

const icons = {
  instagram: FaInstagram, facebook: FaFacebookF, tiktok: FaTiktok, youtube: FaYoutube, x: FaXTwitter, linkedin: FaLinkedinIn,
  pinterest: FaPinterestP, snapchat: FaSnapchat, behance: FaBehance, whatsapp: FaWhatsapp, telegram: FaTelegram,
};

export default function SocialIcon({ platform, size = 16 }) {
  const Icon = icons[platform];
  return Icon ? <Icon size={size} aria-hidden="true" /> : null;
}
