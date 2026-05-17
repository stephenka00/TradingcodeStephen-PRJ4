import React, { useEffect } from 'react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {Avatar,AvatarImage} from "@/components/ui/avatar"
import { BookmarkFilledIcon } from '@radix-ui/react-icons'
import { Button } from "@/components/ui/button"
import { useDispatch } from 'react-redux'
import { addItemToWatchlist, getUserWatchlist } from '../../State/Watchlist/Action'
import { useSelector } from 'react-redux';
import { DeleteIcon } from 'lucide-react'

const Watchlist = () => {
  const {watchlist} = useSelector(store=>store)
  const dispatch = useDispatch();
  const handleRemoveToWatchList =(value)=>{
    dispatch(addItemToWatchlist({coinId:value,jwt:localStorage.getItem("jwt")}))
    console.log(value)
  };

  useEffect(()=>{
    dispatch(
      getUserWatchlist
      (localStorage.getItem("jwt"))
    );
  },[])


  return (
    <div className='p-5 lg:px-20'>
          <h1 className="font-bold text-3xl pb-5">Watchlist</h1>
          <Table className="border">
            <TableHeader>
              <TableRow>
                <TableHead className="py-5">Coin</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>VOLUME</TableHead>
                <TableHead>MARKET CAP</TableHead>
                <TableHead>24h</TableHead>
                <TableHead className="">PRICE</TableHead>
                <TableHead className="text-right text-red-600">REMOVE</TableHead>

                
              </TableRow>
            </TableHeader>
            <TableBody>
  {watchlist.items?.map((item,index) => (

    <TableRow key={index}>

      <TableCell className="font-medium flex items-center gap-2">
        <Avatar className="-z-50">
          <AvatarImage src={item.image}/>
        </Avatar>

        <span>{item.name}</span>
      </TableCell>

      <TableCell>
        {item.symbol?.toUpperCase()}
      </TableCell>

      <TableCell>
        {item.total_volume?.toLocaleString()}
      </TableCell>

      <TableCell>
        ${item.market_cap?.toLocaleString()}
      </TableCell>

      <TableCell>
        {item.price_change_percentage_24h?.toFixed(2)}%
      </TableCell>

      <TableCell>
        ${item.current_price?.toLocaleString()}
      </TableCell>

      <TableCell className="text-right">

        <Button
          variant="ghost"
          onClick={() =>
            handleRemoveToWatchList(item.id)
          }
          size="icon"
          className="h-10 w-10"
        >
          <DeleteIcon className='w-6 h-6'/>
        </Button>

      </TableCell>

    </TableRow>

  ))}
</TableBody>
          </Table>
        </div>
  )
};

export default Watchlist;