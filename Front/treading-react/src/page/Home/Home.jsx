import React, { useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import AssetTable from './AssetTable'
import StockChart from './StockChart'
import {Avatar,AvatarImage} from "@/components/ui/avatar"
import { MessageCircle } from 'lucide-react';
import { Cross2Icon,DotFilledIcon } from '@radix-ui/react-icons';
import { useDispatch, useSelector } from 'react-redux'
import { getCoinList, getTop50CoinList } from '../../State/Coin/Action'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
const Home = () => {
    const [category, setCategory] = React.useState("all");
    const [inputValue, setInputValue] = React.useState("");
    const [isBotRelease, setIsBotRelease] = React.useState(false);
    
    const [selectedCoinId, setSelectedCoinId] = React.useState("bitcoin");
    const [currentPage, setCurrentPage] = React.useState(1);

    const { coin } = useSelector(store => store)
    const dispatch = useDispatch()

    useEffect(() => {
        if (category === "all") {
            dispatch(getCoinList(currentPage))
        }
    }, [category, currentPage, dispatch])

    useEffect(() => {
        dispatch(getTop50CoinList())
    }, [category, dispatch])

    const currentSelectedCoin = (category === "all" ? coin.coinList : coin.top50)?.find(c => c.id === selectedCoinId);

    return (
        <div className='relative'>
            <div className="lg:flex">
                <div className="lg:w-[50%] lg:border-r">
                    <div className="p-3 flex items-center gap-4">
                    </div>

                    <AssetTable 
                        coin={category === "all" ? coin.coinList : coin.top50} 
                        category={category} 
                        setCoinId={setSelectedCoinId} 
                    />

                    <div className="p-5">
                        <Pagination>
                            <PaginationContent>
                                <PaginationItem>
                                    <PaginationPrevious 
                                        className="cursor-pointer"
                                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))} 
                                    />
                                </PaginationItem>
                                <PaginationItem>
                                    <PaginationLink className="bg-slate-800">{currentPage}</PaginationLink>
                                </PaginationItem>
                                <PaginationItem>
                                    <PaginationNext 
                                        className="cursor-pointer"
                                        onClick={() => setCurrentPage(prev => prev + 1)} 
                                    />
                                </PaginationItem>
                            </PaginationContent>
                        </Pagination>
                    </div>
                </div>

                <div className="hidden lg:block lg:w-[50%] p-5">
                    <StockChart coinId={selectedCoinId}/>
                    
                    {currentSelectedCoin && (
                        <div className='flex gap-5 items-center mt-5'>
                            <Avatar>
                                <AvatarImage src={currentSelectedCoin.image} />
                            </Avatar>
                            <div>
                                <div className="flex items-center gap-2">
                                    <p className="font-bold">{currentSelectedCoin.symbol.toUpperCase()}</p>
                                    <DotFilledIcon className="text-gray-400" />
                                    <p className="text-gray-400">{currentSelectedCoin.name}</p>
                                </div>
                                <div className="flex items-end gap-2">
                                    <p className="text-xl font-bold">${currentSelectedCoin.current_price}</p>
                                    <p className={currentSelectedCoin.price_change_24h > 0 ? "text-green-600" : "text-red-600"}>
                                        <span>{currentSelectedCoin.price_change_24h?.toFixed(4)}</span>
                                        <span>({currentSelectedCoin.price_change_percentage_24h?.toFixed(2)}%)</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
export default Home;