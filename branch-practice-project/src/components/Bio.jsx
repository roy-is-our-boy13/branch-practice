import { useState } from 'react'

function Bio() {
  const [visibleCharacter, setVisibleCharacter] = useState(null)

  const characters = [
    { name: 'Jesus of Nazareth', alt: 'Jesus', image: 'https://i.pinimg.com/736x/93/5e/10/935e1050b39a3563562a403acc1055c6.jpg' },
    { name: 'Martin Luther', alt: 'Martin', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrdHzM7IGLj4zFp7tArHaqPAkSbJtUvL15_orTCx2Drw&s=10' },
    { name: 'John Calvin', alt: 'John', image: 'https://hips.hearstapps.com/hmg-prod/images/john-calvin-gettyimages-51246861.jpg?crop=1xw:1.0xh;center,top&resize=1200:*' },
    { name: 'St. Nicholas', alt: 'Nick', image: 'https://as1.ftcdn.net/v2/jpg/00/65/21/88/1000_F_65218860_tkYa9WRlVtjPEIevVnPJlseKJVroX7eG.jpg' },
    { name: 'St Michael the Archangel', alt: 'Mike', image: 'https://i.etsystatic.com/9741580/r/il/65db01/2250318656/il_fullxfull.2250318656_o1by.jpg' },
    { name: 'Moses', alt: 'Moses', image: '' },
    { name: 'Joshua', alt: 'Joshua', image: '' },
    { name: 'Gidean', alt: 'Gidean', image: '' },
    { name: 'Samson', alt: 'Samson', image: '' },
    { name: 'Saul', alt: 'Saul', image: '' },
    { name: 'David', alt: 'David', image: '' },
    { name: 'Solomon', alt: 'Solomon', image: '' },
    { name: 'Elijah', alt: 'Elijah', image: '' },
    { name: 'Elisha', alt: 'Elisha', image: '' },
    { name: 'Jeremiah', alt: 'Jeremiah', image: '' },
    { name: 'Daniel', alt: 'Daniel', image: '' },
    { name: 'Ezekiel', alt: 'Ezekiel', image: '' },
    { name: 'Joseph Smith', alt: 'Joseph Smith', image: '' },
  ]

  return (
    <section id="bio">
      {characters.map((character) => {
        const isVisible = visibleCharacter === character.name

        return (
          <div key={character.name}>
            <button
              type="button"
              onClick={() => setVisibleCharacter(isVisible ? null : character.name)}
            >
              {isVisible ? 'Hide' : character.name}
            </button>
            {isVisible && character.image && (
              <div style={{ marginTop: '16px' }}>
                <img
                  src={character.image}
                  alt={character.alt}
                  className="pictureSize"
                />
              </div>
            )}
          </div>
        )
      })}
    </section>
  )
}

export default Bio
