import React, { useEffect } from 'react'
import { Avatar, AvatarImage } from '../../components/ui/avatar'
import { BookmarkIcon, DotIcon } from 'lucide-react'
import { Button } from '../../components/ui/button';
import { BookmarkFilledIcon } from '@radix-ui/react-icons';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import TreadingForm from './TreadingForm';
import StockChart from '../Home/StockChart';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCoinDetails } from '../../State/Coin/Action';
import { store } from '../../State/Store';
import { addItemToWatchlist, getUserWatchlist } from '../../State/Watchlist/Action';
import { existInWatchList } from '../../utils/existInWatchList';
import Watchlist from '../Watchlist/WatchList';
const StockDetails = () => {
  const {coin,watchlist} = useSelector(store=>store);
  const dispatch= useDispatch();
  const {id}=useParams();

  console.log("id", id);

  useEffect(() => {

    dispatch(
      fetchCoinDetails({
        coinId: id,
        jwt: localStorage.getItem("jwt")
      })
    );
    dispatch(getUserWatchlist(localStorage.getItem("jwt")))
  }, [id]);

  const handleAddToWatchlist=()=>{
    dispatch(addItemToWatchlist({coinId:coin.coinDetails?.id,jwt:localStorage.getItem("jwt")}))
  }

  return (
    <div className='p-5 mt-5'>
      <div className="flex justify-between">
        <div className="flex gap-5 items-center">
          <div>
            <Avatar>
              <AvatarImage 
              src={
                coin.coinDetails?.image.large
              }
              />
            </Avatar>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p>{coin.coinDetails?.symbol.toUpperCase()}</p>
              <DotIcon className='text-gray-400'/>
              <p className="text-gray-400">{coin.coinDetails?.name}</p>
            </div>
            <div className="flex items-end gap-2">
              <p className="text-xl font-bold">{coin.coinDetails?.market_data.current_price.usd}</p>
                <span className="text-red-600">
                  <span>-{coin.coinDetails?.market_data.market_cap_change_24h}</span>
                  <span>(-{coin.coinDetails?.market_data.market_cap_change_percentage_24h}%)</span>
                </span>
            </div>
          </div>
        </div>
        <div className='flex items-center gap-4'>
          <Button onClick={handleAddToWatchlist}>
            {existInWatchList(watchlist.items,coin.coinDetails) ? (
            <BookmarkFilledIcon className='h-6 w-6'/>
            ):(
            <BookmarkIcon className='h-6 w-6'/>
            )}
          </Button>
          <Dialog>
  <DialogTrigger asChild>
    <Button size="lg">Tread</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>How much you want to spend?</DialogTitle>
      
    </DialogHeader>
    <TreadingForm/>
  </DialogContent>
</Dialog>
        </div>
      </div>
      <div className='mt-14'>
          <StockChart coinId={id}/>
      </div>
    </div>
  );
};

export default StockDetails;