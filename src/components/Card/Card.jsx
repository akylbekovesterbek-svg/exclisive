import React, { useEffect, useState } from 'react'
import "./Card.scss"


function Card() {

    const [time, setTime] = useState({
        days: "00",
        hours: "00",
        minutes: "00",
        seconds: "00",
    });

    useEffect(() => {
        const endDate = new Date();
        endDate.setDate(endDate.getDate() + 1);

        const interval = setInterval(() => {
            const now = new Date().getTime();
            const distance = endDate - now;

            if (distance < 0) {
                clearInterval(interval);
                setTime({
                    days: "00",
                    hours: "00",
                    minutes: "00",
                    seconds: "00",
                });
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            setTime({
                days: String(days).padStart(2, "0"),
                hours: String(hours).padStart(2, "0"),
                minutes: String(minutes).padStart(2, "0"),
                seconds: String(seconds).padStart(2, "0")
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="productList" style={{ padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px', margin: '20px 0' }}>
            <div className='wrapper'>
                <div className='product'>
                    <p className='title-small' style={{ color: '#DB4444', fontWeight: 'bold' }}>Today’s</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h1 className='title-big' style={{ fontSize: '28px', margin: '10px 0' }}>Flash Sales</h1>
                        <button style={{ backgroundColor: '#DB4444', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer' }}>
                            View All
                        </button>
                    </div>
                    <div className="timer" style={{ display: 'flex', alignItems: 'center', gap: '15px', marginTop: '20px' }}>
                        <div className="time-box" style={{ textAlign: 'center' }}>
                            <p style={{ margin: 0, fontSize: '14px' }}>Days</p>
                            <span className="time-value" style={{ display: 'block', fontSize: '24px', fontWeight: 'bold' }}>{time.days}</span>
                        </div>
                        <span className="dots" style={{ fontSize: '24px' }}>:</span>
                        <div className="time-box" style={{ textAlign: 'center' }}>
                            <p style={{ margin: 0, fontSize: '14px' }}>Hours</p>
                            <span className="time-value" style={{ display: 'block', fontSize: '24px', fontWeight: 'bold' }}>{time.hours}</span>
                        </div>
                        <span className="dots" style={{ fontSize: '24px' }}>:</span>
                        <div className="time-box" style={{ textAlign: 'center' }}>
                            <p style={{ margin: 0, fontSize: '14px' }}>Minutes</p>
                            <span className="time-value" style={{ display: 'block', fontSize: '24px', fontWeight: 'bold' }}>{time.minutes}</span>
                        </div>
                        <span className="dots" style={{ fontSize: '24px' }}>:</span>
                        <div className="time-box" style={{ textAlign: 'center' }}>
                            <p style={{ margin: 0, fontSize: '14px' }}>Seconds</p>
                            <span className="time-value" style={{ display: 'block', fontSize: '24px', fontWeight: 'bold' }}>{time.seconds}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Card