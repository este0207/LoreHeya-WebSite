import { readContent } from '@/lib/admin/content';
import NavBar from './NavBar';

export default async function NavBar2({ home = false }: { home?: boolean }) {
  const { site, navigation } = await readContent();
  return <NavBar home={home} site={site[0]} navigation={navigation} />;
}
