import React, { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from 'react-redux';
import { fetchMarketChart } from '../../State/Coin/Action';

const timeSeries = [
    { label: "1 Day", value: 1 },
    { label: "1 WEEK", value: 7 },
    { label: "1 MONTHS", value: 30 },
    { label: "1 YEARS", value: 365 },
];

const StockChart = ({ coinId }) => {
    const dispatch = useDispatch();
    const { marketChart } = useSelector(state => state.coin);
    const [activeDays, setActiveDays] = useState(timeSeries[0].value); 

    const series = [
    {
        name: "Price",
        data: marketChart?.data || []
    },
];

    const options = {
        chart: {
            id: "area-datetime",
            type: "area",
            height: 350,
            zoom: { autoScaleYaxis: true },
            animations: {
                enabled: true,
                easing: 'easeinout',
                speed: 800,
            }
        },
        dataLabels: { enabled: false },
        xaxis: {
            type: "datetime",
            tickAmount: 6,
        },
        yaxis: {
            show: true,
                labels: {
                    formatter: (val) => {
                     if(!val) return "0";
                     return val < 1 ? val.toFixed(4) : val.toLocaleString();
                     }
                },
    
    forceNiceScale: true, 
},
        colors: ['#758AA2'],
        tooltip: { theme: "dark" },
        fill: {
            type: "gradient",
            gradient: {
                shadeIntensity: 1,
                opacityFrom: 0.7,
                opacityTo: 0.2, 
            },
        },
        grid: {
            borderColor: "#47535E",
            strokeDashArray: 4,
            show: true
        }
    };

    
    useEffect(() => {
        dispatch(fetchMarketChart({ 
            coinId, 
            days: activeDays, 
            jwt: localStorage.getItem("jwt") 
        }));
    }, [dispatch, coinId, activeDays]);
    console.log("Dữ liệu truyền vào Chart:", series[0].data);
    return (
        <div>
            <div className='space-x-3 mb-5'>
                {timeSeries.map((item) => (
                    <Button 
                        variant={activeDays === item.value ? "default" : "outline"}
                        onClick={() => setActiveDays(item.value)} 
                        key={item.label}
                    >
                        {item.label}
                    </Button>
                ))}
            </div>
            <div id="chart-timelines">
            <ReactApexChart
        
        key={`${coinId}-${series[0].data.length}`} 
        options={options}
        series={series}
        height={450}
        type="area"
    />
        </div>
        </div>
    );
};

export default StockChart;