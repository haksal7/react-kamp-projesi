import React, { useState } from 'react'
import CartSummary from './CartSummary'
import { useNavigate } from 'react-router-dom'
import {
    MenuMenu,
    MenuItem,
    Menu,
    Container,
} from 'semantic-ui-react'
import SignedOut from './SignedOut'
import Signedln from './SignedIn'
import { useSelector } from 'react-redux'

export default function Navi() {
    const { cartItems } = useSelector(state => state.cart)
    const [isAuthenticated, setisAuthenticated] = useState(true)
     const navigate = useNavigate()
    function handleSignOut() {
        setisAuthenticated(false)
        navigate('/') // navigate'in içinde push diye bir şey yok
    }

     function handleSignIn() {
        setisAuthenticated(true)
    }
    return (
        <div>
            <Menu inverted fixed='top'  >
                <Container>
                    <MenuItem
                        name='home'

                    />
                    <MenuItem
                        name='messages'

                    />

                    <MenuMenu position='right'>
                        {cartItems.length>0&&<CartSummary />}
                        {isAuthenticated ? <Signedln signOut={handleSignOut} bisey='1'/> : <SignedOut  signIn={handleSignIn} />}

                    </MenuMenu>
                </Container>

            </Menu>

        </div>
    )
}
