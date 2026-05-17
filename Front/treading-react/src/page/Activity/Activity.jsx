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
import { useDispatch, useSelector } from 'react-redux';
import { getAllOrdersForUser } from '../../State/Order/Action';

const Activity = () => {
  
  const dispatch = useDispatch();
  const { order } = useSelector(store => store);

  useEffect(() => {
    dispatch(getAllOrdersForUser({ jwt: localStorage.getItem("jwt") }));
  }, [])

  const formatDate = (timeStr) => {
  if (!timeStr) return { d: "N/A", t: "" };

  const date = new Date(timeStr);
  if (isNaN(date.getTime())) {
    return { d: "Invalid", t: "" };
  }

  return {
    d: date.toLocaleDateString('vi-VN'), 
    t: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };
};

  return (
    <div className='p-5 lg:px-20'>
      <h1 className="font-bold text-3xl pb-8 tracking-tight">Activity</h1>
      
      <div className="rounded-xl border border-slate-800 bg-[#0b0e11]/50 overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-900/50">
            <TableRow className="border-slate-800">
              <TableHead className="py-4 w-[180px]">Date & Time</TableHead>
              <TableHead>Trading Pair</TableHead>
              <TableHead>Buy Price</TableHead>
              <TableHead>Sell Price</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Profit/Loss</TableHead>
              <TableHead className="text-right">Value</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {order.orders.map((item, index) => {
              const { d, t } = formatDate(item.time);
              const isProfit = item.orderType === "SELL" && (item.price - item.orderItem.buyPrice > 0);
              
              return (
                <TableRow key={index} className="border-slate-800 hover:bg-slate-900/30">
        <TableCell className="py-4">
          <p className="text-sm font-medium text-slate-200">{d}</p>
          <p className="text-xs text-slate-500">{t}</p>
        </TableCell>
                  
                  <TableCell className="font-medium">
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8 border border-slate-800">
              <AvatarImage src={item.orderItem.coin.image} />
            </Avatar>
            <span>{item.orderItem.coin.name}</span>
          </div>
        </TableCell>
                  <TableCell className="text-slate-300 font-mono">
                    ${item.orderItem.buyPrice?.toLocaleString()}
                  </TableCell>
                  
                  <TableCell className="text-slate-300 font-mono">
                    {item.orderItem.sellPrice > 0 ? `$${item.orderItem.sellPrice.toLocaleString()}` : "-"}
                  </TableCell>
                  
                  <TableCell>
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                      item.orderType === "BUY" 
                      ? "bg-blue-500/10 text-blue-500 border border-blue-500/20" 
                      : "bg-orange-500/10 text-orange-500 border border-orange-500/20"
                    }`}>
                      {item.orderType}
                    </span>
                  </TableCell>
                  
                  <TableCell>
                    <span className={`font-mono font-medium ${
                       item.orderType === "SELL" 
                       ? (item.price > 0 ? "text-green-500" : "text-red-500")
                       : "text-slate-500"
                    }`}>
                      {item.orderType === "SELL" ? `${item.price > 0 ? "+" : ""}${item.price}` : "-"}
                    </span>
                  </TableCell>
                  
                  <TableCell className="text-right font-bold text-slate-200">
                    ${item.price?.toLocaleString()}
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Activity;