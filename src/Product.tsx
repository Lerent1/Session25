import React, { useState } from 'react'

const products = [
    {
        id: 1,
        name: "iphone 17",
        price: 50000000,
    },
    {
        id: 2,
        name: "iphone 16",
        price: 30000000,
    }
]

export default function Product() {
    const [product, setProduct] = useState<any>(products);

  return (
    <div>
      Trang quan ly san pham
      <h2>Danh sach san pham</h2>
      <table border={1}>
        <thead>
            <tr>
                <th>STT</th>
                <th>Ten san pham</th>
                <th>Gia</th>
                <th>Hanh dong</th>
            </tr>
        </thead>
        <tbody>
            {product.map((item: any, index: number) => {
                return (
                    <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{item.name}</td>
                        <td>{item.price}</td>
                        <td>Xem chi tiet</td>
                    </tr>
                )
            })}
        </tbody>
      </table>
    </div>
  )
}
