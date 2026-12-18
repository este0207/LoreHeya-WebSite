import NavBar2 from '../components/NavBar2';
import { readContent } from '@/lib/admin/content';
import FAQPage from './ui';

export default async function Page() {
  const { avis, faq } = await readContent();
  return <FAQPage faq={faq.map(({ id, question, answer }) => ({ id, question, answer }))} copy={avis[0]}><NavBar2 /></FAQPage>;
}
