
import Image from '../assets/image.jpg'

export default function Images(){
      return(
            <section className=" w-full h-[93vh] bg-cover bg-center bg-no-repeat" style={{backgroundImage: `url(${Image})`}}></section>
      )
}