import {Image, Divider} from "@heroui/react";

export default function AboutMe(){
  return(
    <>
      <div className="p-4">
        <h2 className="text-4xl">Education</h2>
        <hr />
        <p>I am a computer engineering undergraduate at FACENS Sorocaba.</p>  
      </div>
      <Image alt="Facens" src="https://facens.br/wp-content/uploads/2022/07/MG_0425.jpg"/>
    </>
  )
}