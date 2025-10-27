
import './Cards.css'

let products = [
    { name : "laptop",
        img : "https://m.media-amazon.com/images/I/61PL9x1X8aL.jpg"
    },
    { name : "Mobile",
        img : "https://www.sony.co.in/image/2391ae5de6d0a34c41b28c03905f2ddc?fmt=png-alpha&resMode=bisharp&wid=384"
    },
    { name : "Washing Machine",
        img : "https://whirlpoolindia.vtexassets.com/arquivos/ids/164350-800-auto?v=638731268849000000&width=800&height=auto&aspect=true"
    },
    { name : "AC",
        img : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeupqMHxUU_CVw9TdQEi9TlnC-k8QY8ipqdw&s"
    },
    { name : "Fans",
        img : "https://i0.wp.com/electricbasket.in/wp-content/uploads/2023/11/albussbw.webp?fit=1200%2C1200&ssl=1"
    },
    { name : "Tablets",
        img : "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Tablets%20and%20iPads/Images/308032_eo0iwq.png"
    },
    { name : "Headsets",
        img : "https://m.media-amazon.com/images/I/71od4dD13lL.jpg"
    },
    { name : "Earbuds",
        img : "https://shopatsc.com/cdn/shop/files/1_0f14346d-e6ec-46fe-96e9-97b2adbf0d6a.jpg?v=1726814733"
    },
    { name : "Watches",
        img : "https://vsprod.vijaysales.com/media/catalog/product/2/2/227197-image1_1.jpg?optimize=medium&fit=bounds&height=500&width=500"
    },
]



export default function Cards(){

    return(
    <section>
        <h1 className='bg-primary text-center text-white'>Products</h1>
            <ul className="cards-container">  
            
                {

                products.map((product,index) => {
                    return<li className='card-container card'  key={index}>
                        <img src={product.img} alt="" />
                        <h2 className='heading text- pt-1'>{product.name}</h2>
                    </li>
                })

                    }
            </ul>

    </section>
    )
}