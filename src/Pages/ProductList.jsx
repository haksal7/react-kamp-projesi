import React, { useState, useEffect } from 'react'
import {
    TableRow,
    TableHeaderCell,
    TableHeader,
    TableFooter,
    TableCell,
    TableBody,
    MenuItem,
    Icon,
    Menu,
    Table,
    Button,
} from 'semantic-ui-react'
import ProductService from '../services/ProductService'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/actions/cartActions'
import { toast } from 'react-toastify'
export default function ProductList() {

    const dispatch = useDispatch()

    const [products, setProducts] = useState([])

    useEffect(() => {
        // 1. DÜZELTME: new ProductService() parantezleri eklendi
        let productService = new ProductService()

        // 2. DÜZELTME: Oluşturduğumuz nesne üzerinden fonksiyon çağırıldı
        productService.getProducts()
            .then(result => setProducts(result.data.data))

    }, []) // 3. DÜZELTME: Sonsuz döngüye girmemesi için [] eklendi

    const handleAddToCart = (product) => {
        dispatch(addToCart(product))
        toast.success(`${product.productName} sepete eklendi!`)
    }

    return (
        <div>
            <Table celled>
                <TableHeader>
                    <TableRow>
                        <TableHeaderCell>Ürün Adı</TableHeaderCell>
                        <TableHeaderCell>Birim Fiyatı</TableHeaderCell>
                        <TableHeaderCell>Stok Adedi</TableHeaderCell>
                        <TableHeaderCell>Açıklama</TableHeaderCell>
                        <TableHeaderCell>Kategori</TableHeaderCell>
                        <TableHeaderCell> </TableHeaderCell>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {
                        products.map(product => (
                            /* 4. DÜZELTME: Her satıra benzersiz bir 'key' verdik */
                            <TableRow key={product.id}>
                                {/* 5. DÜZELTME: "Cell" yazısı yerine gerçek verileri çektik */}
                                <TableCell><Link to={`/products/${product.productName}`}>{product.productName}</Link></TableCell>
                                <TableCell>{product.unitPrice}</TableCell>
                                <TableCell>{product.unitsInStock}</TableCell>
                                <TableCell>{product.quantityPerUnit}</TableCell>
                                <TableCell>{product.category.categoryName}</TableCell>
                                <TableCell><Button onClick={()=>handleAddToCart(product)}>Sepete Ekle </Button> </TableCell>
                            </TableRow>
                        ))
                    }
                </TableBody>

                <TableFooter>
                    <TableRow>
                        <TableHeaderCell colSpan='5'>
                            <Menu floated='right' pagination>
                                <MenuItem as='a' icon>
                                    <Icon name='chevron left' />
                                </MenuItem>
                                <MenuItem as='a'>1</MenuItem>
                                <MenuItem as='a'>2</MenuItem>
                                <MenuItem as='a'>3</MenuItem>
                                <MenuItem as='a'>4</MenuItem>
                                <MenuItem as='a' icon>
                                    <Icon name='chevron right' />
                                </MenuItem>
                            </Menu>
                        </TableHeaderCell>
                    </TableRow>
                </TableFooter>
            </Table>
        </div>
    )
}