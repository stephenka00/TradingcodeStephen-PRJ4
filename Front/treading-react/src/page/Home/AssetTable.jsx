import React from 'react'
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ScrollArea } from '../../components/ui/scroll-area'
import { useNavigate } from 'react-router-dom' // 1. Đảm bảo đã import cái này
const AssetTable = ({ coin, category, setCoinId }) => {
  const navigate = useNavigate();
  return (
    <Table>
      <ScrollArea className={`${category === "all" ? "h-[77vh]" : "h-[82vh]"}`}>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Coin</TableHead>
            <TableHead>SYMBOL</TableHead>
            <TableHead>VOLUME</TableHead>
            <TableHead>MARKETCAP</TableHead>
            <TableHead>24h</TableHead>
            <TableHead className="text-right">PRICE</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
  {Array.isArray(coin) &&
    coin.map((item) => (
      <TableRow 
        key={item.id} 
        className="cursor-pointer hover:bg-slate-900/50"
        onClick={() => setCoinId(item.id)} 
      >
        <TableCell className="font-medium flex items-center gap-2">
          <div 
            className="flex items-center gap-2 cursor-pointer hover:text-blue-400"
            onClick={(e) => {
              e.stopPropagation(); 
              navigate(`/market/${item.id}`); 
            }}
          >
            <Avatar className="-z-10">
              <AvatarImage src={item.image} />
            </Avatar>
            <span>{item.name}</span>
          </div>
        </TableCell>

        <TableCell>{item.symbol.toUpperCase()}</TableCell>
        <TableCell>{item.total_volume.toLocaleString()}</TableCell>
        <TableCell>{item.market_cap.toLocaleString()}</TableCell>
        <TableCell className={item.price_change_percentage_24h > 0 ? "text-green-500" : "text-red-500"}>
            {item.price_change_percentage_24h?.toFixed(2)}%
        </TableCell>
        <TableCell className="text-right font-bold">
          ${item.current_price.toLocaleString()}
        </TableCell>
      </TableRow>
    ))}
</TableBody>
      </ScrollArea>
    </Table>
  )
}

export default AssetTable;