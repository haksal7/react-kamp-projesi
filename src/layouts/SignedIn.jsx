import React from 'react'
import { Dropdown, MenuItem,Image } from 'semantic-ui-react'

export default function Signedln({signOut}) {
  return (
    <div>
      <MenuItem>
        
<Image avatar spaced='right' src='https://react.semantic-ui.com/images/avatar/large/steve.jpg' />
        <Dropdown pointing='top left' text='Haksal'>
          <Dropdown.Menu>
            <Dropdown.Item text='Bilgilerim' icon='info'/>
            <Dropdown.Item onClick={signOut} text='Çıkış yap' icon='sign-out'/>
      
          </Dropdown.Menu>
        </Dropdown>
      </MenuItem>
    </div>
  )
}
