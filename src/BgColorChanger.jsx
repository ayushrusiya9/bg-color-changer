import { useState } from "react";

const BgColorChanger = () => {
    const [color,setcolor] = useState("white");

    const Red = () =>{
        setcolor("red");
    }

    const Blue = () =>{
        setcolor("blue");
    }

    const White = () =>{  
        setcolor("white");
    }
    

    const changeColor = (newColor) =>{
        setcolor(newColor);
    }
    return(
        <>
            <div className="bg-blue-500 h-screen flex flex-col justify-end items-center p-20 " style={{backgroundColor:color}} >
                <div className="w-4xl h-13 bg-white border rounded-2xl flex justify-center items-center gap-4">
                    <button className="border w-20 h-8 rounded-2xl cursor-pointer bg-red-700 text-white " onClick={Red}>Red</button>
                    <button className="border w-20 h-8 rounded-2xl cursor-pointer bg-blue-700 text-white " onClick={Blue}>Blue</button>
                    <button className="border w-20 h-8 rounded-2xl cursor-pointer  text-black " onClick={White}>White</button>
                    <button className="border w-20 h-8 rounded-2xl cursor-pointer bg-black text-white " onClick={() => changeColor('Black')}>Black</button>
                    <button className="border w-20 h-8 rounded-2xl cursor-pointer bg-gray-700 text-white" onClick={()=>changeColor('Gray')}>Gray</button>
                    <button className="border w-20 h-8 rounded-2xl cursor-pointer bg-yellow-400 text-white " onClick={()=>changeColor('Yellow')}>Yellow</button>
                    <button className="border w-20 h-8 rounded-2xl cursor-pointer bg-green-500 text-white" onClick={()=>changeColor('Green')}>Green</button>
                    <button className="border w-20 h-8 rounded-2xl cursor-pointer bg-yellow-600 text-white " onClick={()=>changeColor('Gold')}>Golden</button>
                </div>
            </div>
        </>
    )
}

export default BgColorChanger;