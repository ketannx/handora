import React, { useEffect } from 'react'
import { Navbar } from '../features/navigation/components/Navbar'
import { ProductList } from '../features/products/components/ProductList'
import { resetAddressStatus, selectAddressStatus } from '../features/address/AddressSlice'
import { useDispatch, useSelector } from 'react-redux'
import {Footer} from '../features/footer/Footer'
import Marquee from '../features/homepage/components/Marquee'
import About from '../features/homepage/components/About'
import Playfull from '../features/homepage/components/Playfull'
import Slider from '../features/homepage/components/Slider'

export const HomePage = () => {

  const dispatch=useDispatch()
  const addressStatus=useSelector(selectAddressStatus)

  useEffect(()=>{
    if(addressStatus==='fulfilled'){

      dispatch(resetAddressStatus())
    }
  },[addressStatus])

  return (
    <>
    <Navbar isProductList={true}/>
    <ProductList/>
    <Marquee />
    <About />
    <Playfull />
    <Slider />
    <Footer/>
    </>
  )
}
