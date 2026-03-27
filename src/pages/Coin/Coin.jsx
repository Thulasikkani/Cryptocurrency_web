import React, { useContext, useEffect, useState } from 'react'
import './Coin.css'
import { useParams } from 'react-router-dom'
import { CoinContext } from '../../context/CoinContext'
import LineChart from '../../components/linechart/LineChart'


const Coin = () => {

  const { coinId } = useParams()
  const [coinData, setCoinData] = useState()
  const [historicalData, setHistoricalCoinData] = useState()
  const { currency } = useContext(CoinContext)


  const fetchCoinData = async () => {
    try {
      const response = await fetch(`https://api.coingecko.com/api/v3/coins/${coinId}`)

      if (!response.ok) {
        throw new Error("API request failed")
      }

      const data = await response.json()

      setCoinData(data)

    } catch (error) {
      console.error(error)
    }
  }

  const fetchHistoricalData = async () => {
    const options = { method: 'GET', headers: { 'x-cg-demo-api-key': '<api-key>' } };

    fetch(`https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=${currency.name}&days=10&interval=daily`)
      .then(res => res.json()) 
      .then(data => setHistoricalCoinData(data))
      .catch(err => console.error(err));
  }

  useEffect(() => {
    fetchCoinData()
    fetchHistoricalData()
  }, [currency])

  if (coinData && historicalData) {
    return (
      <div className='coin'>
        <div className="coin-name">
          <img src={coinData.image.large} alt="" />
          <p><b>{coinData.name} ({coinData.symbol.toUpperCase()}) </b></p>
        </div>
        <div className="coin-chart">
          <LineChart historicalData = {historicalData} />
        </div>

        <div className="coin-info">
          <ul>
            <li>Crypto Market Rank</li>
            <li>{coinData.market_cap_rank}</li>
          </ul>
          <ul>
            <li>Current price</li>
            <li>{currency.symbol}{coinData.market_data.current_price[currency.name].toLocaleString()}</li>
          </ul>
          <ul>
            <li>Market CAP</li>
            <li>{currency.symbol}{coinData.market_data.market_cap[currency.name].toLocaleString()}</li>
          </ul>
          <ul>
            <li>24 Hour high</li>
            <li>{currency.symbol}
              {coinData?.market_data?.high_24h?.[currency.name].toLocaleString()}</li>
          </ul>
           <ul>
            <li>24 Hour low</li>
            <li>{currency.symbol}
              {coinData?.market_data?.low_24h?.[currency.name].toLocaleString()}</li>
          </ul>
        </div>
      </div>
    )
  }
  else {
    return (
      <div className='spinner'>
        <div className="spin">

        </div>
      </div>
    )
  }
}



export default Coin