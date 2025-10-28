import { useState, useEffect} from 'react'
import { FaHandBackFist } from "react-icons/fa6";
import { FaRegHandBackFist } from "react-icons/fa6";
import { HiH1 } from 'react-icons/hi2';
import logo from './assets/DragonBall.png'
import React from 'react';






function App(){
    const [data,setData]= useState([])
    const [abierto, setAbierto] =useState(true)
    const [cargando, setCargando] =useState(true)
    useEffect(() => {
        const fetchData = async () => {
            try{
                const response = await fetch('https://dragonball-api.com/api/characters/');
                const jsonData = await response.json();
                setData(jsonData.items);
                setCargando(false)
            } catch (error){
                console.error("Error fatching data:", error);
            }
        };
        fetchData();
    }, []);
        const cambiar = ()=>setAbierto(!abierto)

    return (
        <>
        <div className='bg-fixed w-full h-max bg-[url(https://static.vecteezy.com/system/resources/previews/020/793/913/non_2x/dragon-ball-landscape-scene-background-free-vector.jpg)]'>
            <img className='justify-center' src={logo}></img>
          {abierto ?
            <FaHandBackFist onClick={cambiar} />
            :
            <FaRegHandBackFist onClick={cambiar}/>
           }
          {cargando && <h1>LA FUSION SE ESTA COMPLETANDO</h1>}
 
    {abierto &&
            data.map((data)=>
                
                <div key={data.id} className="flex justify-center">
                   
                    <div className='text-center'>
                         <p className="dbz-letra">{data.name}</p>
                    <div className='flex justify-center'>
                        <img className=' h-50' src={data.image} alt="" />
                    </div>
                   
                        <p>{data.ki}</p>
                        <p>{data.maxKi}</p>
                        <p>{data.gender}</p>
                        <p>{data.race}</p>
                        <p>{data.affiliation}</p>
                        <p>{data.deletedAt}</p>
                        <p>{data.description}</p>
                    </div>
                </div>
                )
                 
             }
</div>
           

                
               
        </>
    )

    }



export default App
