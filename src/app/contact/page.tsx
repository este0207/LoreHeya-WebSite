import NavBar2 from '../components/NavBar2';
import { readContent } from '@/lib/admin/content';
import ContactPage from './ui';

export default async function Page() {
  const { contact } = await readContent();
  return <ContactPage copy={contact[0]}><NavBar2 /></ContactPage>;
}
