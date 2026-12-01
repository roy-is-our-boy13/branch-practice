import { useState } from 'react'

function Bio() {
  const [isJesusVisible, setIsJesusVisible] = useState(false)
  const [isMartinVisible, setIsMartinVisible] = useState(false)
  const [isJohnVisible, setIsJohnVisible] = useState(false)
  const [isNicholasVisible, setIsNicholasVisible] = useState(false)
  const [isMichaelVisible, setIsMichaelVisible] = useState(false)

  return (
    <section id="bio">
      <div>
        <button type="button" onClick={() => setIsJesusVisible(!isJesusVisible)}>
          {isJesusVisible ? 'Hide' : 'Jesus of Nazareth'}
        </button>
        {isJesusVisible && (
          <div style={{ marginTop: '16px' }}>
            <img
              src="https://i.pinimg.com/736x/93/5e/10/935e1050b39a3563562a403acc1055c6.jpg"
              alt="Jesus"
              className="pictureSize"
            />
          </div>
        )}
      </div>

      <div>
        <button type="button" onClick={() => setIsMartinVisible(!isMartinVisible)}>
          {isMartinVisible ? 'Hide' : 'Martin Luther'}
        </button>
        {isMartinVisible && (
          <div style={{ marginTop: '16px' }}>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrdHzM7IGLj4zFp7tArHaqPAkSbJtUvL15_orTCx2Drw&s=10"
              alt="Martin"
              className="pictureSize"
            />
          </div>
        )}
      </div>

      <div>
        <button type="button" onClick={() => setIsJohnVisible(!isJohnVisible)}>
          {isJohnVisible ? 'Hide' : 'John Calvin'}
        </button>
        {isJohnVisible && (
          <div style={{ marginTop: '16px' }}>
            <img
              src="https://hips.hearstapps.com/hmg-prod/images/john-calvin-gettyimages-51246861.jpg?crop=1xw:1.0xh;center,top&resize=1200:*"
              alt="John"
              className="pictureSize"
            />
          </div>
        )}
      </div>

      <div>
        <button type="button" onClick={() => setIsNicholasVisible(!isNicholasVisible)}>
          {isNicholasVisible ? 'Hide' : 'St. Nicholas'}
        </button>
        {isNicholasVisible && (
          <div style={{ marginTop: '16px' }}>
            <img
              src="https://as1.ftcdn.net/v2/jpg/00/65/21/88/1000_F_65218860_tkYa9WRlVtjPEIevVnPJlseKJVroX7eG.jpg"
              alt="Nick"
              className="pictureSize"
            />
          </div>
        )}
      </div>

      <div>
        <button type="button" onClick={() => setIsMichaelVisible(!isMichaelVisible)}>
          {isMichaelVisible ? 'Hide' : 'St Michael the Archangel'}
        </button>
        {isMichaelVisible && (
          <div style={{ marginTop: '16px' }}>
            <img
              src="https://i.etsystatic.com/9741580/r/il/65db01/2250318656/il_fullxfull.2250318656_o1by.jpg"
              alt="Mike"
              className="pictureSize"
            />
          </div>
        )}
      </div>
    </section>
  )
}

export default Bio
