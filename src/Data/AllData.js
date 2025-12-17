
import { createContext,useState,useEffect } from "react";
const apiValue=createContext();
function AllData({children}){
    const images = [
        {
            src: "/assest/img/featured/feature-1.jpg",
            tpe: "freshmeat",
            id: "0"
        },
        {
            src: "/assest/img/featured/feature-2.jpg",
            tpe: "oranges",
            id: "1"
        },
        {
            src: "/assest/img/featured/feature-3.jpg",
            tpe: "vegetabels",
            id: "2"
        },
        {
            src: "/assest/img/featured/feature-4.jpg",
            tpe: "oranges",
            id: "3"
        },
        {
            src: "/assest/img/featured/feature-5.jpg",
            tpe: "fastfood",
            id: "4"
        },
        {
            src: "/assest/img/featured/feature-6.jpg",
            tpe: "freshmeat",
            id: "5"
        },
        {
            src: "/assest/img/featured/feature-7.jpg",
            tpe: "vegetabels",
            id: "6"
        },
        {
            src: "/assest/img/featured/feature-8.jpg",
            tpe: "fastfood",
            id: "7"
        },
        {
            src: "/assest/img/featured/feature-1.jpg",
            tpe: "freshmeat",
            id: "8"
        },
    ]
    const[allimages,setAllImages]=useState([]);
    const [hidden, sethidden] = useState(false);
    const [menu,setMenu]=useState(false)
    useEffect(()=>{
        setAllImages(images)
    },[])
    return(
        <apiValue.Provider value={{allimages,hidden,sethidden,menu,setMenu}}>
            {children}
        </apiValue.Provider>
    )
}
export {AllData,apiValue};