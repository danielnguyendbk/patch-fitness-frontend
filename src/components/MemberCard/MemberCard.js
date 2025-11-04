import React from 'react'
import CircleIcon from '@mui/icons-material/Circle';
import { Link } from 'react-router-dom';
const MemberCard = ({item}) => {
    return (
        <Link to={`/member/${item?._id}`} className='bg-white rounded-lg p-3 hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:text-white cursor-pointer' >
            <div className='bg-white rounded-lg p-3 hover:bg-gradient-to-r from-indigo-500 to-pink-500 hover:text-white cursor-pointer'>
                <div className ="w-28 h-28 flex justify-center relative items-center border-2 p-1 mx-auto rounded-full">
                    <img className="w-full h-full rounded-full object-cover"src="https://cdn.tienphong.vn/images/260dd610671d319a041365f5d048f03a2519be5c89c1738c51e8d64f31d8c74d81dbfdc9cafa40799254b42057438703/1-2163.jpg" alt="profile pic" />
                    <CircleIcon className="absolute bottom-1 right-1 ring-2 ring-white rounded-full" sx={{ color: 'green', fontSize: 16 }} />                    
                </div>
                <div className= "mx-auto mt-5 text-center text-xl font-semibold font-mono">
                    {"Daniel"}   
                </div>
                <div className= "mx-auto mt-5 text-center text-xl font-mono">
                    {"+84" + "345 194 705"}   
                </div>  
                <div className='mx-auto mt-2 text-center text-xl  font-mono'>
                    Next Bill Date : {item?.nextBillDate.slice(0,10).split('-').reverse().join('-')}
                </div>
            </div>
        </Link >
    )
}

export default MemberCard