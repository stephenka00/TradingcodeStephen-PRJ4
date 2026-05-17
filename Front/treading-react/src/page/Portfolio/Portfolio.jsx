import React, { useEffect } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { getUserAssets } from '../../State/Asset/Action';
import { useDispatch, useSelector } from 'react-redux';

const Portfolio = () => {
  const dispatch = useDispatch();
  const { asset } = useSelector(store => store)

  useEffect(() => {
    dispatch(getUserAssets(localStorage.getItem("jwt")))
  }, [])

  return (
    <div className='p-5 lg:px-20'>
      <div className="flex items-center pb-8 gap-2">
        <h1 className="font-bold text-3xl tracking-tight">Portfolio</h1>
        <span className="bg-slate-800 text-slate-400 text-xs px-2 py-1 rounded-full">
          {asset.userAssets.length} Assets
        </span>
      </div>

      <div className="rounded-xl border border-slate-800 bg-[#0b0e11]/50 overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-900/50">
            <TableRow className="hover:bg-transparent border-slate-800">
              <TableHead className="py-4">Asset</TableHead>
              <TableHead>Symbol</TableHead>
              <TableHead>Unit</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>24h Change</TableHead>
              <TableHead className="text-right">Volume</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {asset.userAssets.map((item, index) => (
              <TableRow key={index} className="border-slate-800 hover:bg-slate-900/30 transition-colors">
                <TableCell className="py-4 font-medium flex items-center gap-3">
                  <Avatar className="h-8 w-8 border border-slate-800">
                    <AvatarImage src={item.coin.image} />
                  </Avatar>
                  <span className="text-slate-200">{item.coin.name}</span>
                </TableCell>
                
                <TableCell className="text-slate-400 font-mono">
                    {item.coin.symbol.toUpperCase()}
                </TableCell>
                
                <TableCell className="font-semibold text-slate-200">
                    {item.quantity}
                </TableCell>

                <TableCell>
                    ${item.coin.current_price?.toLocaleString()}
                </TableCell>

                <TableCell>
                  <span className={`font-medium ${
                    item.coin.price_change_percentage_24h > 0 
                    ? "text-green-500" 
                    : "text-red-500"
                  }`}>
                    {item.coin.price_change_percentage_24h > 0 ? "+" : ""}
                    {item.coin.price_change_percentage_24h?.toFixed(2)}%
                  </span>
                </TableCell>

                <TableCell className="text-right text-slate-400">
                  ${item.coin.total_volume?.toLocaleString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
};

export default Portfolio;