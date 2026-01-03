import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import {
    CardMeta,
    CardHeader,
    CardGroup,
    CardDescription,
    CardContent,
    Button,
    Card,
    Image,
} from 'semantic-ui-react'
import ProductService from '../services/ProductService'

export default function ProductDetail() {
    let { name } = useParams()

    const [product, setProduct] = useState({})

    useEffect(() => {
        let productService = new ProductService()

        productService.getByProductName(name)
            .then(result => setProduct(result.data.data))

    }, [name]) // DÜZELTME 1: Buraya [name] yazdık ki ürün değişince sayfa güncellensin.

    return (
        <div>
            <CardGroup>
                <Card fluid>
                    <CardContent>
                        <Image
                            floated='right'
                            size='mini'
                            src='/images/avatar/large/jenny.jpg'
                        />
                        <CardHeader>{product.productName}</CardHeader>
                        
                        {/* DÜZELTME 2: Kategori ismini güvenli şekilde (soru işareti ile) çektik */}
                        <CardMeta>{product.category?.categoryName}</CardMeta>
                        
                        <CardDescription>
                            {/* DÜZELTME 3: Jenny yazılarını sildik, gerçek verileri koyduk */}
                            <strong>Fiyat:</strong> {product.unitPrice} TL <br/>
                            <strong>Stok Adedi:</strong> {product.unitsInStock} <br/>
                            <strong>Birim Açıklaması:</strong> {product.quantityPerUnit}
                        </CardDescription>
                    </CardContent>
                    <CardContent extra>
                        <div className='ui two buttons'>
                            <Button basic color='green'>
                                Sepete ekle
                            </Button>
                            <Button basic color='red'>
                                Favorilere ekle
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </CardGroup>
        </div>
    )
}