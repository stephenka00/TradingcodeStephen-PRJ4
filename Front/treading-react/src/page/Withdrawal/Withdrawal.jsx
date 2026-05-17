import React, { useEffect } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useDispatch, useSelector } from 'react-redux'
import { getWithdrawalHistory } from '../../State/Withdrawal/Action'

const Withdrawal = () => {
  const dispatch = useDispatch();
  const { withdrawal } = useSelector(store => store)

  useEffect(() => {
    dispatch(getWithdrawalHistory(localStorage.getItem("jwt")))
  }, [])

  // Hàm helper để xử lý ngày tháng chuyên nghiệp
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return { d: dateString, t: "" };
    return {
      d: date.toLocaleDateString('vi-VN'),
      t: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  };

  return (
    <div className='p-5 lg:px-20'>
      <div className="flex items-center justify-between pb-8">
        <h1 className="font-bold text-3xl tracking-tight text-white">Withdrawal History</h1>
        <div className="text-xs text-slate-500 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
            {withdrawal.history.length} Transactions
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#0b0e11]/50 overflow-hidden shadow-2xl">
        <Table>
          <TableHeader className="bg-slate-900/50">
            <TableRow className="border-slate-800 hover:bg-transparent">
              <TableHead className="py-5 font-bold text-slate-400">Date & Time</TableHead>
              <TableHead className="font-bold text-slate-400">Method</TableHead>
              <TableHead className="font-bold text-slate-400">Amount</TableHead>
              <TableHead className="text-right font-bold text-slate-400">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {withdrawal.history.map((item, index) => {
              const { d, t } = formatDate(item.date);
              return (
                <TableRow key={index} className="border-slate-800 hover:bg-slate-900/30 transition-all">
                  <TableCell className="py-4">
                    <p className="font-medium text-slate-200">{d}</p>
                    <p className="text-[11px] text-slate-500 font-mono uppercase">{t}</p>
                  </TableCell>
                  
                  <TableCell>
                    <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
                        <span className="font-medium text-slate-300">Bank Transfer</span>
                    </div>
                  </TableCell>
                  
                  <TableCell>
                    <span className="text-lg font-bold text-white">
                        ${item.amount?.toLocaleString()}
                    </span>
                  </TableCell>
                  
                  <TableCell className="text-right">
                    <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider border ${
                      item.status === 'SUCCESS' 
                        ? 'bg-green-500/10 text-green-500 border-green-500/20' 
                        : item.status === 'PENDING'
                        ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'
                        : 'bg-red-500/10 text-red-500 border-red-500/20'
                    }`}>
                      {item.status}
                    </span>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
        
        {withdrawal.history.length === 0 && (
          <div className="py-20 text-center text-slate-600 font-medium">
            No withdrawal records found.
          </div>
        )}
      </div>
    </div>
  );
};

export default Withdrawal;