
import Categories from './Categories'
import ProductList from '../Pages/ProductList'
import { Grid, GridColumn } from 'semantic-ui-react'
import { Routes, Route } from 'react-router-dom' // Route'u da import ettik
import ProductDetail from '../Pages/ProductDetail'
import CartDetail from '../Pages/CartDetail'
import { ToastContainer } from 'react-toastify'
import ProductAdd from '../Pages/ProductAdd'

export default function Dashboard() {
    return (
        <div>
            <ToastContainer position='bottom-right'/>
            <Grid>
                <Grid.Row>
                    <GridColumn width={4}>
                        <Categories />
                    </GridColumn>
                    <GridColumn width={12}>
                        {/* Düzeltme burada yapıldı */}
                        <Routes>
                            <Route exact path="/" element={<ProductList />} />
                            <Route exact path="/products" element={<ProductList />} />
                            <Route exact path="/products/:name" element={<ProductDetail />} />
                            <Route exact path="/cart" element={<CartDetail />} />
                            <Route exact path="/product/add" element={<ProductAdd />} />
                        </Routes>
                    </GridColumn>
                </Grid.Row>
            </Grid>
        </div>
    )
}