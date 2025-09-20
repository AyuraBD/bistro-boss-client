import { Parallax } from 'react-parallax'

const Cover = ({img, title, coverText}) => {
  return (
    <Parallax
        blur={{ min: -30, max: 30 }}
        bgImage={img}
        bgImageAlt="the dog"
        strength={-200}
    >
        <div className="hero h-[500px]">
          <div className="hero-content text-neutral-content text-center">
            <div className="md:max-w-md">
              <h1 className="mb-5 text-5xl font-bold uppercase">{title}</h1>
              <p className="uppercase">{coverText}</p>
            </div>
          </div>
        </div>
    </Parallax>
    
  )
}

export default Cover