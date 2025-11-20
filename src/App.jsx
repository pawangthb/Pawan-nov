import { useState } from 'react' 
import './App.css' 
function App() { 
  return (
    <>
      <div className="App">
      <header>
        <h1>
Rolex        </h1>
        <nav>
          <ul>
            {["PROJECT", "ABOUT", "CONTACT", "RESUME"].map((item) => (
              <li key={item} onClick={() => handleNavClick(item)}>
                {item}
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <div className="line"></div>

      <section className="intro">
        <h2>Digital Crafting.</h2>
        <p>
          I build websites that are not only functional but also a delight to
          the user. Every section, every page is custom designed to create the
          best experience possible.
        </p>

        <div className="buttons">
          <div className="btn btn-primary">
            <span>💬</span> Let’s talk
          </div>
          <div className="btn btn-secondary">My portfolio ↓</div>
        </div>
      </section>

      <section className="images">
        {[
          { src: "https://imgs.search.brave.com/LgIFMo3uxWCUV8Rn1685NEZsUjUwKjARni1ULuKmjWY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjE2/ODY5MzU3MS92ZWN0/b3Ivcm9ib3QtdGhy/b3dpbmctdHdvLWRp/Y2UuanBnP3M9NjEy/eDYxMiZ3PTAmaz0y/MCZjPUprZmQxUFl2/N2pWQmNTcmUwLVg3/N2U3TkJIZFFBM1lq/SkFadWM5LV9RMmc9", alt: "Work 1" },
          { src: "https://imgs.search.brave.com/9-JGj1b5kManUsTsS_a26drmpTalcF9tGnPqjPNcMM4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvOTU0/NDIyNjUvcGhvdG8v/bG90dGVyeS5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9b2Zs/S000TUNwQTBReFZl/Zkd4Uml5UUxhUkpT/YWhNT2NmYmxJZ2dR/ZTlDbz0", alt: "Work 2" },
          { src: "https://imgs.search.brave.com/PxxAEatmdOuAEGeLxDQSExsZgqfhaVkYgKVcUNlz6oA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/YmFzZWRsYWJzLmFp/LzFlMzI2MDgwLTky/ZDYtMTFmMC04Njkw/LTRmY2IzMTRiZDVh/NC5qcGc", alt: "Work 3" },
          { src: "https://imgs.search.brave.com/Y0i77Di71V4Is3Md2OegoKSfd0QNzpsrVpvGE19hdAA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Z2VuZXJhdG9yc2xp/c3QuY29tL3B1Ymxp/Yy9pbWcvcmFuZG9t/L3JhbmRvbS1qb2It/Z2VuZXJhdG9yLmpw/Zw", alt: "Work 4" },
          { src: "https://imgs.search.brave.com/ZsLHwwe2ZzSUEaxWcO6DPHFzywJp8QbQ_Q1oPX03TWM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/YmFzZWRsYWJzLmFp/LzE1MGMyNzIwLTky/ZDYtMTFmMC04Njkw/LTRmY2IzMTRiZDVh/NC5qcGc", alt: "Work 5" },
          { src: "https://imgs.search.brave.com/XUzxslbRAA-9x81vACXo4fHiB4DXqBCXDVqod0wCajY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdHls/ZXMucmVkZGl0bWVk/aWEuY29tL3Q1XzJz/ODRhL3N0eWxlcy9i/YW5uZXJCYWNrZ3Jv/dW5kSW1hZ2VfNGQx/M250NHhxeXdmMS5w/bmc", alt: "Work 6" },
        ].map((img) => (
          <div className="image-placeholder" key={img.alt}>
            <img src={img.src} alt={img.alt} />
          </div>
        ))}
      </section>

      <footer>ALL RIGHTS RESERVED © 2024</footer>
    </div>
    </>
  )
} 
export default App
