import { useState } from 'react'
import images from '../assets/images'
import ImageModal from './ImageModal'
import '../styles/gallery.css'

export default function Gallery() {
    const [selected, setSelected] = useState(null)

    return (
        <>
            <div className="masonry">
                {images.map(img => (
                    <img
                        key={img.id}
                        src={img.url}
                        alt=""
                        onClick={() => setSelected(img.url)}
                    />
                ))}
            </div>

            {selected && (
                <ImageModal image={selected} onClose={() => setSelected(null)} />
            )}
        </>
    )
}