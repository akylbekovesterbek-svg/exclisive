import React, { useState } from 'react'
import axios from 'axios'


const API = "https://69018a3bb208b24affe2c574.mockapi.io/service"

function Create() {
    const [title, setTitle] = useState("")
    const [image, setImage] = useState("")
    const [price, setPrice] = useState(0)



    async function createProduct() {
        const payload = {
            title: title,
            image: image,
            price: price,
        }

        try {
            const res = await axios.post(API, payload)
            console.log(res);
            if (res.status == 201) {
                alert("Ok")
            }

        } catch (error) {
            console.log(error);


        }
    }
    return (
        <div>
            <h2>Create Product</h2>
            <form onSubmit={(e) => {
                e.preventDefault();
                createProduct();
            }}>
                <div>
                    <label>Title:</label>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
                </div>
                <div>
                    <label>Image URL:</label>
                    <input type="url" value={image} onChange={(e) => setImage(e.target.value)} required />
                </div>
                <div>
                    <label>Price:</label>
                    <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} required />
                </div>
                <button type="submit">Send</button>
            </form>
        </div>
    )
}

export default Create
