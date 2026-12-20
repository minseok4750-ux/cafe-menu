import { getMenus } from '@/lib/menus';
import MenuBoardNoSSR from '@/components/MenuBoardNoSSR';
import StampCard from '@/components/StampCard';

export default async function Home() {
  const menus = await getMenus();        

  return (
    <main>
      <h1>오늘의 메뉴</h1>
      <p>전체 메뉴 {menus.length}개</p>
      <StampCard />
      <MenuBoardNoSSR menus={menus} />
    </main>
  );
}