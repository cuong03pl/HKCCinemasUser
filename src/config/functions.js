import { avatars } from "@/assets/Avatar/Avatar";

export  function convertTime(datetime){
    if(datetime) 
    {
        const date = datetime?.slice(0, datetime?.indexOf("T")).split("-");
        return `${date[2]}-${date[1]}-${date[0]}`;
    } 
    else return datetime
}

export  function randomAvatar(){
    return avatars[Math.floor(Math.random() * (avatars.length - 1))];
}