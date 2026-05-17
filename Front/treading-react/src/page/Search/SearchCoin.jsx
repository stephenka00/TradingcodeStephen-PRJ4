import React, { useState, useEffect } from "react";
import { MagnifyingGlassIcon } from "@radix-ui/react-icons";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { searchCoin } from "../../State/Coin/Action";

const SearchCoin = () => {
  const [keyword, setKeyword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { searchCoinList, loading } = useSelector((state) => state.coin);

  // Debounce search: Đợi người dùng dừng gõ 500ms mới gọi API để tránh spam
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (keyword.trim()) {
        dispatch(searchCoin(keyword));
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [keyword, dispatch]);

  return (
    <div className="relative w-full max-w-md">
      {/* Ô Input Search */}
      <div className="flex items-center border border-slate-700 rounded-md px-3 py-1.5 bg-[#1e2329] focus-within:border-orange-500 transition-all">
        <MagnifyingGlassIcon className="mr-2 h-4 w-4 text-slate-400" />
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Search coin..."
          className="bg-transparent outline-none text-sm w-full text-white placeholder:text-slate-500"
        />
      </div>

      {/* Danh sách kết quả (Dropdown) */}
      {keyword && (
        <div className="absolute top-full left-0 w-full mt-2 bg-[#1e2329] border border-slate-700 rounded-md shadow-xl z-50 max-h-60 overflow-y-auto">
          {loading ? (
            <p className="p-3 text-sm text-slate-400">Searching...</p>
          ) : searchCoinList?.length > 0 ? (
            searchCoinList.map((coin) => (
              <div
                key={coin.id}
                onClick={() => {
                  navigate(`/market/${coin.id}`);
                  setKeyword(""); // Xóa keyword sau khi chọn
                }}
                className="flex items-center gap-3 p-3 hover:bg-slate-800 cursor-pointer transition-colors border-b border-slate-800 last:border-0"
              >
                <img src={coin.thumb} alt={coin.name} className="w-6 h-6 rounded-full" />
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-white">{coin.name}</span>
                  <span className="text-xs text-slate-400">{coin.symbol.toUpperCase()}</span>
                </div>
                <span className="ml-auto text-xs text-slate-500">#{coin.market_cap_rank}</span>
              </div>
            ))
          ) : (
            <p className="p-3 text-sm text-slate-400">No coin found.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchCoin;