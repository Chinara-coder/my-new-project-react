import React from 'react'
import Steak from '../assets/images/steak.jpg'
import Wine from '../assets/images/wine.jpg'
import Cherries from '../assets/images/cherries.jpg'
import Popsicle from '../assets/images/popsicle.jpg'
import Salmon from '../assets/images/salmon.jpg'
import Sandwich from '../assets/images/sandwich.jpg'
import Croissant from '../assets/images/croissant.jpg'
import Wine2 from '../assets/images/wine2.jpg'




function page() {
  return (
<div
  className="w3-main w3-content w3-padding"
  style={{ maxWidth: 1200, marginTop: 100 }}
>
  {/* First Photo Grid*/}
  <div className="w3-row-padding w3-padding-16 w3-center" id="food">
    <div className="w3-quarter">
      <img
        src={Steak}
        alt="Steak"
        style={{ width: "100%" }}
      />
      <h3>The Perfect Sandwich, A Real NYC Classic</h3>
      <p>
        Just some random text, lorem ipsum text praesent tincidunt ipsum lipsum.
      </p>
    </div>
    <div className="w3-quarter">
      <img src={Wine} alt="wine" style={{ width: "100%" }} />
      <h3>Let Me Tell You About This Steak</h3>
      <p>
        Once again, some random text to lorem lorem lorem lorem ipsum text
        praesent tincidunt ipsum lipsum.
      </p>
    </div>
    <div className="w3-quarter">
      <img
        src={Cherries}
        alt="Cherries"
        style={{ width: "100%" }}
      />
      <h3>Cherries, interrupted</h3>
      <p>Lorem ipsum text praesent tincidunt ipsum lipsum.</p>
      <p>What else?</p>
    </div>
    <div className="w3-quarter">
      <img
        src={Popsicle}
        alt="Popsicle"
        style={{ width: "100%" }}
      />
      <h3>Once Again, Robust Wine and Vegetable Pasta</h3>
      <p>Lorem ipsum text praesent tincidunt ipsum lipsum.</p>
    </div>
  </div>
  <div className="w3-row-padding w3-padding-16 w3-center">
  <div className="w3-quarter">
    <img
      src={Salmon}
      alt="Salmon"
      style={{ width: "100%" }}
    />
    <h3>All I Need Is a Popsicle</h3>
    <p>Lorem ipsum text praesent tincidunt ipsum lipsum.</p>
  </div>
  <div className="w3-quarter">
    <img src={Sandwich} alt="Sandwich" style={{ width: "100%" }} />
    <h3>Salmon For Your Skin</h3>
    <p>
      Once again, some random text to lorem lorem lorem lorem ipsum text
      praesent tincidunt ipsum lipsum.
    </p>
  </div>
  <div className="w3-quarter">
    <img
      src={Croissant}
      alt="Croissant"
      style={{ width: "100%" }}
    />
    <h3>The Perfect Sandwich, A Real Classic</h3>
    <p>
      Just some random text, lorem ipsum text praesent tincidunt ipsum lipsum.
    </p>
  </div>
  <div className="w3-quarter">
    <img
      src={Wine2}
      alt="wine2"
      style={{ width: "100%" }}
    />
    <h3>Le French</h3>
    <p>Lorem lorem lorem lorem ipsum text praesent tincidunt ipsum lipsum.</p>
  </div>
</div>

</div>

  )
}

export default page
