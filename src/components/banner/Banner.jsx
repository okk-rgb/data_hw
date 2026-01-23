import { DATA } from '../../data'

const Banner = () => {
  return (
    <div className='flex items-center flex-col '>
      <div>
        {
          DATA.map((item, index) => {
            return(
              <div className='flex flex-col items-center justify-center' key={index}>
                <img className='w-[300px] h-[200px]' src={item.url} alt="" />
                <h2 className='py-[10px]'>{item.title}</h2>
                <p>{item.price}</p>
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default Banner
