import React, { useEffect, useState } from 'react'
import { Chart } from 'react-google-charts'

const LineChart = ({historicalData}) => {
    const [data,setData] = useState ([[{ type: "date", label: "Date" }, "Prices"]])

    useEffect(()=>{
        let datacopy = [[{ type: "date", label: "Date" }, "Prices"]]
        if(historicalData?.prices){
            historicalData.prices.forEach(((item)=>{
                datacopy.push([
          new Date(item[0]),
          item[1]])
            }))
            setData(datacopy)
        }
    },[historicalData])
    if (!historicalData) {
    return <div>Loading chart...</div>;
  }
  return (
    <Chart
        chartType = 'LineChart'
        data = {data}
        // width="100%"
        height = "100%"
        legendToggle
        />
  )
}

export default LineChart