import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom"
import type { Api } from "../types/api";
import type { Menu } from "../types/menu";

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();

  const [menus, setMenus] = useState<Menu[]>([]);

  useEffect(() => {
    const fetchMenus = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_BASE_API_URL}/sys/menu`);
        if (!res.ok) throw new Error("Error");

        const result:Api<Menu[]> = await res.json();
        setMenus(result.data ?? []);
      } catch(err) {
        console.error(err);
      }
    }
    fetchMenus();
  }, []);

  return (
    <div className="bg-gradient-to-b from-green-100 to-green-200 p-4 shadow-md select-none">
      {/* 상단 로고 + 제목 + 마이페이지 */}
      <div className="flex flex-col sm:flex-row justify-between items-center min-h-20 h-full px-4">
        <div>
          <img
            src="/images/MyLogo.png"
            alt="Logo"
            className="w-20 h-auto rounded-full shadow-sm"
            draggable="false" // 이미지 드래그 방지
          />
        </div>
        <div className="sm:text-5xl text-xl font-extrabold text-green-800 mt-2 sm:mt-0">
          🌿 나만의 단어의 숲
        </div>
        <div className="sm:text-2xl text-sm font-semibold text-green-700 mt-2 sm:mt-0 cursor-pointer hover:text-green-900 transition-colors">
          마이페이지
        </div>
      </div>

      {/* 하단 메뉴 */}
      <div className="flex justify-center sm:flex-row flex-col items-center mt-3 gap-2">
        {menus.map((menu) => {
          const isActive = location.pathname === menu.path
          return (
            <div
              key={menu.path}
              onClick={() => navigate(menu.path)}
              className={`px-4 py-2 text-center sm:w-40 w-full rounded-lg shadow transition-colors cursor-pointer select-none ${
                isActive
                  ? "bg-green-400 text-white"
                  : "bg-green-200 text-green-900 hover:bg-green-300"
              }`}
            >
              {menu.menuName}
            </div>
          )
        })}
      </div>
    </div>
  )
}
