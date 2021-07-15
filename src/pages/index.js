import * as React from "react"
import { useState } from 'react'
import Helmet from 'react-helmet';

const Badge = ({ text }) => {
  return (
    <div style={{
      display: 'inline',
      height: '20px',
      backgroundColor: '#ddbea9',
      padding: '4px',
      borderRadius: '8px',
      margin: '7px',
    }}>
      {text}
    </div>
  )
}

const Button = ({ text, onClick, selected }) => (
  <button
    style={{
      marginRight: '16px',
      marginLeft: '16px',
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      backgroundColor: 'inherit',
      padding: '4px',
      borderRadius: '8px',
    }}
    onClick={onClick}
  >{text}
    {selected && <div style={{
      borderBottom: '1px solid #ddbea9',
      width: '100%',
      marginTop: '3px'
    }} />}</button>

)

const recipeDairy = (
  <ul >
    <li>1 1/2c self-rising corn meal</li>
    <li>2 Eggs</li>
    <li>1 Cup Milk</li>
    <li>1/2 Cup Oil (olive or vegetable)</li>
    <li>1 small can Creamed Corn</li>
    <li>(optional) 1 large onion diced</li>
    <li>1 or 2 jalapeno peppers (diced)</li>
    <li>1c shredded cheese</li>
  </ul>
)

const recipeNonDairy = (
  <ul>
    <li>1 1/2c self-rising corn meal</li>
    <li>2 Eggs</li>
    <li>1 Cup unflavored oat or almond Milk</li>
    <li>1/2 Cup Oil (olive or vegetable)</li>
    <li>1 small can Creamed Corn</li>
    <li>(optional) 1 large onion diced</li>
    <li>1 or 2 jalapeno peppers (diced)</li>
  </ul>
)

const IndexPage = () => {

  const [showNonDairy, setShowNonDairy] = useState(false);

  const ActiveRecipe = () => {
    if (showNonDairy) return recipeNonDairy;
    return recipeDairy;
  }

  return (
    <>
      <Helmet>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link href="https://fonts.googleapis.com/css2?family=Amatic+SC:wght@400;700&display=swap" rel="stylesheet" />
      </Helmet>
      <div style={{
        height: '100%',
        fontSize: '30px',

      }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}>
          <h1 style={{
            marginBottom: '3px',
          }}>World best Cornbread Recipe</h1>
          <h2 style={{ margin: 0, fontWeight: 'normal', padding: 0, fontSize: '1rem' }}>from the deep south</h2>
          <div style={{
            minHeight: '500px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}>
            <h2 style={{ marginBottom: '16px' }}>Ingredients</h2>
            <div style={{
              display: 'flex',
            }
            }>
              <Button text="Dairy" selected={!showNonDairy} onClick={() => setShowNonDairy(false)} />
              <Button text="Non-Dairy" selected={showNonDairy} onClick={() => setShowNonDairy(true)} />
            </div>
            <ActiveRecipe />
          </div>
          <p style={{ textAlign: 'center' }}>Mix all Ingredients. Cook at 350° for 45min in a cast iron skillet</p>
        </div>
        <div style={{
          position: 'relative',
          bottom: 0,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          marginTop: '60px'
        }}>
          <a href="https://gage-langdon.com" style={{ textDecoration: 'none', color: 'inherit' }}>gage</a>
        </div>
      </div>
    </>


  )
}

export default IndexPage;