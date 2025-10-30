import React,{useEffect} from 'react'
import "./BannerMain.scss"

import Carousel from 'react-bootstrap/Carousel';
import image   from "../../assets/img/image.png"
import {useSelector, useDispatch} from 'react-redux'
import { getCategory } from '../../redux/Thank/thank';



function BannerMain() {
    const{category, loading, error} = useSelector((state) => state.category)
  const dispatch = useDispatch()

  useEffect(() =>{
    dispatch(getCategory())
  }, [])
  
  // Sample banners data
  const banners = [
    {
      id: 1,
      image: image,
      title: "Summer Sale",
      subtitle: "Up to 50% off on selected items",
      description: "Limited time offer. Shop now and save big on summer essentials."
    },
    {
      id: 2,
      image: "https://www.shutterstock.com/image-photo/ads-dashboard-screen-digitaldigital-marketing-260nw-2579435835.jpg",
      title: "New Arrivals",
      subtitle: "Check out our latest collection",
      description: "Discover the newest trends and styles just for you."
    },
    {
      id: 3,
      image: "https://img.freepik.com/fotos-premium/concepto-uso-tecnologia-medios-digitales_122299-440.jpg",
      title: "Tech Specials",
      subtitle: "Best deals on electronics",
      description: "Upgrade your tech with our exclusive discounts."
    }
  ];
  
  return (
    <div className='banner' style={{ display: 'flex', padding: '20px', gap: '20px' }}>
        <div className='sidebar' style={{ flex: '0 0 250px', backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '8px' }}>
            <h3 style={{ marginBottom: '15px', paddingBottom: '10px', borderBottom: '1px solid #dee2e6' }}>Categories</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                <li style={{ padding: '8px 0', cursor: 'pointer', borderBottom: '1px solid #eee' }}>Woman's Fashion</li>
                <li style={{ padding: '8px 0', cursor: 'pointer', borderBottom: '1px solid #eee' }}>Men's Fashion</li>
                {category?.map((item,index) =>(
                    <li key={index} style={{ padding: '8px 0', cursor: 'pointer', borderBottom: '1px solid #eee' }}>{item}</li>
                ))}
            </ul>
        </div>
        <div className='carousel' style={{ flex: 1 }}>
            <Carousel>
              {banners.map((banner) => (
                <Carousel.Item key={banner.id}>
                  <img 
                    style={{ width: "100%", height: "344px", objectFit: "cover", borderRadius: '8px' }} 
                    src={banner.image} 
                    alt={banner.title} 
                  />
                  <Carousel.Caption style={{ backgroundColor: 'rgba(0,0,0,0.5)', padding: '20px', borderRadius: '8px' }}>
                    <h3>{banner.title}</h3>
                    <p>{banner.subtitle}</p>
                    <p>{banner.description}</p>
                  </Carousel.Caption>
                </Carousel.Item>
              ))}
            </Carousel>
        </div>
    </div>
  )
}

export default BannerMain



